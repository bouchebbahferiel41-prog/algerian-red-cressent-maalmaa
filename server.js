"use strict";
const express = require("express"), Database = require("better-sqlite3"), bcrypt = require("bcryptjs"), crypto = require("crypto"), path = require("path");
const db = new Database(process.env.DB || path.join(__dirname, "data.db"));
db.pragma("journal_mode = WAL"); db.pragma("foreign_keys = ON");
db.exec(`
create table if not exists users(id integer primary key, username text unique not null, hash text not null, role text not null default 'member',
  name text not null, num text, title text, skills text, phone text, email text, joined text, must_change integer default 0);
create table if not exists sessions(token text primary key, uid integer not null references users(id) on delete cascade, exp integer not null);
create table if not exists items(id integer primary key, kind text not null, name text not null, type text, date text, place text, role text, status text,
  hours real, partners text, field text, trainer text, dur text, descr text, ts integer);
create table if not exists links(item integer not null references items(id) on delete cascade, uid integer not null references users(id) on delete cascade, primary key(item, uid));`);

const today = () => new Date().toISOString().slice(0, 10);
const s = v => (v == null ? null : String(v).trim().slice(0, 2000));
const bad = (res, code, status = 400) => res.status(status).json({ error: code });

// First run: create the initial admin (must change the password at first login).
if (!db.prepare("select 1 from users").get()) {
  const un = (process.env.ADMIN_USER || "admin").toLowerCase(), pw = process.env.ADMIN_PASS || crypto.randomBytes(6).toString("base64url");
  db.prepare("insert into users(username,hash,role,name,joined,must_change) values(?,?,?,?,?,1)").run(un, bcrypt.hashSync(pw, 10), "admin", "Admin", today());
  console.log(`\n>>> First admin created. Username: ${un}  Password: ${pw}\n`);
}
const DUMMY = bcrypt.hashSync("dummy-password", 10);
setInterval(() => db.prepare("delete from sessions where exp<?").run(Date.now()), 36e5);

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "100kb" }));
app.use((req, res, next) => {
  res.set({ "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "same-origin",
    "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'" });
  next();
});
// Mutations must be JSON (with SameSite=Strict cookies this blocks cross-site form posts).
app.use("/api", (req, res, next) => (req.method === "GET" || req.is("json") ? next() : bad(res, "type", 415)));

const cookie = (req, n) => (req.headers.cookie || "").split(/;\s*/).map(c => c.split("=")).find(c => c[0] === n)?.[1];
function auth(req, res, next) {
  const tok = cookie(req, "sid");
  const u = tok && db.prepare("select u.* from sessions s join users u on u.id=s.uid where s.token=? and s.exp>?").get(tok, Date.now());
  if (!u) return bad(res, "auth", 401);
  req.user = u; next();
}
const admin = (req, res, next) => (req.user.role === "admin" ? next() : bad(res, "forbidden", 403));

const pub = u => ({ id: String(u.id), name: u.name, title: u.title, num: u.num });
const full = u => ({ ...pub(u), username: u.username, role: u.role, skills: u.skills, phone: u.phone, email: u.email, joined: u.joined, must_change: !!u.must_change });

// ---- auth ----
const fails = new Map();
app.post("/api/login", (req, res) => {
  const un = String(req.body.username || "").trim().toLowerCase(), pw = String(req.body.password || ""), k = req.ip + "|" + un;
  const f = fails.get(k) || { n: 0, t: 0 };
  if (f.n >= 5 && Date.now() - f.t < 9e5) return bad(res, "locked", 429);
  const u = db.prepare("select * from users where username=?").get(un);
  const ok = bcrypt.compareSync(pw, u ? u.hash : DUMMY);
  if (!u || !ok) { fails.set(k, { n: f.n + 1, t: Date.now() }); return bad(res, "bad", 401); }
  fails.delete(k);
  const tok = crypto.randomBytes(32).toString("hex");
  db.prepare("insert into sessions values(?,?,?)").run(tok, u.id, Date.now() + 12096e5);
  res.cookie("sid", tok, { httpOnly: true, sameSite: "strict", secure: req.secure, maxAge: 12096e5 });
  res.json({ ok: 1 });
});
app.post("/api/logout", auth, (req, res) => { db.prepare("delete from sessions where token=?").run(cookie(req, "sid")); res.clearCookie("sid"); res.json({ ok: 1 }); });
app.post("/api/password", auth, (req, res) => {
  const { old, new: nw } = req.body;
  if (String(nw || "").length < 8) return bad(res, "short");
  if (!bcrypt.compareSync(String(old || ""), req.user.hash)) return bad(res, "bad", 403);
  db.prepare("update users set hash=?, must_change=0 where id=?").run(bcrypt.hashSync(nw, 10), req.user.id);
  db.prepare("delete from sessions where uid=? and token<>?").run(req.user.id, cookie(req, "sid"));
  res.json({ ok: 1 });
});

// ---- users ----
app.get("/api/me", auth, (req, res) => res.json(full(req.user)));
app.put("/api/me", auth, (req, res) => {
  const b = req.body; if (!s(b.name)) return bad(res, "req");
  db.prepare("update users set name=?,title=?,skills=?,phone=?,email=? where id=?").run(s(b.name), s(b.title), s(b.skills), s(b.phone), s(b.email), req.user.id);
  res.json({ ok: 1 });
});
app.get("/api/users", auth, (req, res) => res.json(db.prepare("select * from users order by name").all()
  .map(u => (req.user.role === "admin" || u.id === req.user.id ? full(u) : pub(u)))));

const U = /^[a-z0-9._-]{3,32}$/;
const uf = b => [s(b.name), s(b.title), s(b.skills), s(b.phone), s(b.email), s(b.num)];
app.post("/api/users", auth, admin, (req, res) => {
  const b = req.body, un = String(b.username || "").trim().toLowerCase();
  if (!s(b.name)) return bad(res, "req");
  if (!U.test(un)) return bad(res, "baduser");
  if (String(b.password || "").length < 8) return bad(res, "short");
  try {
    const r = db.prepare("insert into users(username,hash,role,name,title,skills,phone,email,num,joined,must_change) values(?,?,?,?,?,?,?,?,?,?,1)")
      .run(un, bcrypt.hashSync(b.password, 10), b.role === "admin" ? "admin" : "member", ...uf(b), s(b.joined) || today());
    res.json({ id: String(r.lastInsertRowid) });
  } catch { bad(res, "dup", 409); }
});
// Admin can edit a member; sending a password resets it (member must change it at next login) = "forgot password via admin".
app.put("/api/users/:id", auth, admin, (req, res) => {
  const id = +req.params.id, b = req.body, un = String(b.username || "").trim().toLowerCase(), role = b.role === "admin" ? "admin" : "member";
  if (!s(b.name)) return bad(res, "req");
  if (!U.test(un)) return bad(res, "baduser");
  if (b.password && String(b.password).length < 8) return bad(res, "short");
  if (id === req.user.id && role !== "admin") return bad(res, "self");
  try {
    db.prepare("update users set username=?,role=?,name=?,title=?,skills=?,phone=?,email=?,num=?,joined=coalesce(?,joined) where id=?")
      .run(un, role, ...uf(b), s(b.joined) || null, id);
  } catch { return bad(res, "dup", 409); }
  if (b.password) {
    db.prepare("update users set hash=?, must_change=1 where id=?").run(bcrypt.hashSync(b.password, 10), id);
    db.prepare("delete from sessions where uid=?").run(id);
  }
  res.json({ ok: 1 });
});
app.delete("/api/users/:id", auth, admin, (req, res) => {
  if (+req.params.id === req.user.id) return bad(res, "self");
  db.prepare("delete from users where id=?").run(+req.params.id); res.json({ ok: 1 });
});

// ---- tasks / activities / trainings / notices ----
const KINDS = ["tasks", "acts", "trains", "notices"];
const chk = (req, res, next) => (KINDS.includes(req.params.kind) ? next() : bad(res, "kind", 404));
const item = (r, who) => ({ id: String(r.id), name: r.name, type: r.type, date: r.date, place: r.place, role: r.role, status: r.status, hours: r.hours,
  partners: r.partners, field: r.field, trainer: r.trainer, dur: r.dur, desc: r.descr, ts: r.ts, who });
app.get("/api/items", auth, (req, res) => {
  const L = {}; for (const l of db.prepare("select * from links").all()) (L[l.item] ??= []).push(String(l.uid));
  const out = { tasks: [], acts: [], trains: [], notices: [] };
  for (const r of db.prepare("select * from items order by id").all()) {
    const it = item(r, L[r.id] || []);
    if (r.kind === "tasks" && req.user.role !== "admin" && !it.who.includes(String(req.user.id))) continue; // members only see their own tasks
    out[r.kind].push(it);
  }
  res.json(out);
});
const writeItem = db.transaction((kind, id, b) => {
  const v = [s(b.name), s(b.type), s(b.date), s(b.place), s(b.role), s(b.status), Number.isFinite(+b.hours) ? +b.hours : 0, s(b.partners), s(b.field), s(b.trainer), s(b.dur), s(b.desc)];
  if (id) db.prepare("update items set name=?,type=?,date=?,place=?,role=?,status=?,hours=?,partners=?,field=?,trainer=?,dur=?,descr=? where id=? and kind=?").run(...v, id, kind);
  else id = db.prepare("insert into items(name,type,date,place,role,status,hours,partners,field,trainer,dur,descr,kind,ts) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?)").run(...v, kind, Date.now()).lastInsertRowid;
  if (Array.isArray(b.who)) {
    db.prepare("delete from links where item=?").run(id);
    for (const u of b.who) if (db.prepare("select 1 from users where id=?").get(+u)) db.prepare("insert or ignore into links values(?,?)").run(id, +u);
  }
  return id;
});
app.post("/api/items/:kind", auth, admin, chk, (req, res) => (s(req.body.name) ? res.json({ id: String(writeItem(req.params.kind, 0, req.body)) }) : bad(res, "req")));
app.put("/api/items/:kind/:id", auth, admin, chk, (req, res) => (s(req.body.name) ? res.json({ id: String(writeItem(req.params.kind, +req.params.id, req.body)) }) : bad(res, "req")));
app.delete("/api/items/:kind/:id", auth, admin, chk, (req, res) => { db.prepare("delete from items where id=? and kind=?").run(+req.params.id, req.params.kind); res.json({ ok: 1 }); });

app.use(express.static(path.join(__dirname, "public")));
app.use("/api", (req, res) => bad(res, "notfound", 404));
app.use((e, req, res, next) => bad(res, "bad"));
app.listen(process.env.PORT || 3000, () => console.log("Maâlma platform on http://localhost:" + (process.env.PORT || 3000)));
