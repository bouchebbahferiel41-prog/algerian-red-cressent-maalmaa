const $=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const D={
app:["الهلال الأحمر الجزائري","Croissant-Rouge Algérien"],sub:["اللجنة المحلية معالمة","Comité local de Maâlma"],
slogan:["معاً من أجل العمل الإنساني","Ensemble pour l’action humanitaire"],load:["جارٍ التحميل…","Chargement…"],
out:["سجّل الدخول بحسابك للمتابعة، أو اطلب الوصول من مسؤول اللجنة.","Connectez-vous avec votre compte pour continuer, ou demandez l’accès à l’administrateur du comité."],
pend:["طلبك قيد المراجعة. سيقبله مسؤول اللجنة قريباً.","Votre demande est en cours d’examen. L’administrateur du comité la validera bientôt."],
jn:["أهلاً بك! أنشئ ملفك كعضو في اللجنة، ثم ينتظر قبول المسؤول.","Bienvenue ! Créez votre fiche de membre, puis l’administrateur la validera."],
join:["إنشاء ملفي","Créer ma fiche"],home:["الرئيسية","Accueil"],tasks:["المهام","Missions"],acts:["النشاطات","Activités"],trains:["التكوينات","Formations"],
notices:["الإشعارات","Notifications"],members:["الأعضاء","Membres"],me:["ملفي","Mon profil"],hello:["مرحباً","Bonjour"],
fn:["الاسم الكامل","Nom complet"],name:["العنوان","Titre"],type:["النوع","Type"],date:["التاريخ","Date"],place:["المكان","Lieu"],desc:["الوصف","Description"],
role:["الدور","Rôle"],status:["الحالة","Statut"],hours:["الساعات","Heures"],partners:["الشركاء","Partenaires"],field:["المجال","Domaine"],trainer:["المؤطر","Formateur"],
dur:["المدة","Durée"],who:["الأعضاء المشاركون","Membres participants"],todo:["لم تبدأ","Non commencée"],doing:["قيد الإنجاز","En cours"],done:["مكتملة","Terminée"],
num:["رقم العضوية","N° de membre"],title:["الصفة","Fonction"],skills:["المهارات","Compétences"],joined:["تاريخ الانضمام","Adhésion"],
phone:["الهاتف","Téléphone"],email:["البريد الإلكتروني","Courriel"],add:["إضافة","Ajouter"],edit:["تعديل","Modifier"],save:["حفظ","Enregistrer"],
cancel:["إلغاء","Annuler"],del:["حذف","Supprimer"],sure:["تأكيد الحذف","Confirmer"],empty:["لا شيء هنا بعد.","Rien ici pour le moment."],search:["بحث…","Rechercher…"],
nA:["النشاطات","Activités"],nT:["مهام منجزة","Missions réalisées"],nR:["التكوينات","Formations"],nH:["ساعات التطوع","Heures de bénévolat"],
chart:["مشاركاتك خلال الأشهر الأخيرة","Votre participation ces derniers mois"],upT:["مهامك القادمة","Vos prochaines missions"],upR:["التكوينات القادمة","Prochaines formations"],
news:["آخر الإعلانات","Dernières annonces"],exp:["تصدير تقرير اللجنة (CSV)","Exporter le rapport (CSV)"],expMe:["تصدير سجلي","Exporter mon dossier"],
appr:["قبول","Approuver"],revk:["سحب القبول","Retirer"],pendN:["طلبات بانتظار القبول","Demandes en attente"],req:["الاسم مطلوب.","Le nom est obligatoire."],
err:["تعذّر الحفظ. تأكد من صلاحياتك.","Échec de l’enregistrement. Vérifiez vos droits."],nodl:["التنزيل غير متاح هنا.","Téléchargement indisponible ici."],
hist:["سجل المشاركات","Historique de participation"],tk:["مهمة","Mission"],ak:["نشاط","Activité"],rk:["تكوين","Formation"],h:["ساعة","h"]};
const E={
tasks:[["name","text"],["type","text"],["date","date"],["place","text"],["role","text"],["status","sel",["todo","doing","done"]],["hours","number"],["desc","area"],["who","who"]],
acts:[["name","text"],["type","text"],["date","date"],["place","text"],["hours","number"],["partners","text"],["desc","area"],["who","who"]],
trains:[["name","text"],["field","text"],["trainer","text"],["date","date"],["place","text"],["dur","text"],["who","who"]],
notices:[["name","text"],["date","date"],["desc","area"]],
members:[["name","text"],["username","text"],["password","password"],["role","sel",["member","admin"]],["num","text"],["title","text"],["skills","text"],["phone","text"],["email","text"],["joined","date"]],
me:[["name","text"],["title","text"],["skills","text"],["phone","text"],["email","text"]]};
let L="ar",uid=null,admin=false,booted=0,gs="",view="home",tm;
const S={members:[],tasks:[],acts:[],trains:[],notices:[],must:false};
try{L=localStorage.getItem("l")||"ar"}catch{}
Object.assign(D,{
username:["اسم المستخدم","Nom d’utilisateur"],password:["كلمة المرور","Mot de passe"],login:["تسجيل الدخول","Se connecter"],logout:["خروج","Quitter"],
pw:["تغيير كلمة المرور","Changer le mot de passe"],pw0:["كلمة المرور الحالية","Mot de passe actuel"],pw1:["كلمة المرور الجديدة (8 أحرف على الأقل)","Nouveau mot de passe (8 caractères min.)"],
pwset:["كلمة مرور مؤقتة (اتركها فارغة دون تغيير)","Mot de passe temporaire (vide = inchangé)"],
forgot:["نسيت كلمة المرور؟ اطلب من مسؤول اللجنة إعادة تعيينها.","Mot de passe oublié ? Demandez sa réinitialisation à l’administrateur."],
show:["إظهار/إخفاء","Afficher/masquer"],bad:["بيانات الدخول غير صحيحة.","Identifiants incorrects."],locked:["محاولات كثيرة. أعد المحاولة بعد 15 دقيقة.","Trop de tentatives. Réessayez dans 15 minutes."],
mustch:["لأمانك، اختر كلمة مرور جديدة قبل المتابعة.","Pour votre sécurité, choisissez un nouveau mot de passe avant de continuer."],
short:["كلمة المرور قصيرة (8 أحرف على الأقل).","Mot de passe trop court (8 caractères min.)."],pwOk:["تم تغيير كلمة المرور.","Mot de passe modifié."],
member:["عضو","Membre"],admin:["مسؤول","Admin"],print:["طباعة / PDF","Imprimer / PDF"],dup:["اسم المستخدم مستعمل.","Nom d’utilisateur déjà utilisé."],
baduser:["اسم المستخدم: 3 إلى 32 حرفاً لاتينياً أو أرقاماً.","Nom d’utilisateur : 3 à 32 caractères (a-z, 0-9, . _ -)."],self:["لا يمكنك تغيير صلاحيات حسابك أو حذفه.","Vous ne pouvez pas modifier ou supprimer votre propre compte."]});
const t=k=>D[k]?D[k][L==="ar"?0:1]:k;
const today=()=>new Date().toLocaleDateString("sv-SE");
const loc=()=>L==="ar"?"ar-DZ":"fr-FR";
const fmt=d=>d?new Date(d+"T00:00").toLocaleDateString(loc()):"";
const logo=s=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#fff"/><circle cx="50" cy="50" r="34" fill="#c8102e"/><circle cx="60" cy="50" r="28" fill="#fff"/></svg>`;
const WM=`<svg width="240" height="240" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="#fff"/><circle cx="62" cy="50" r="34" fill="#c8102e"/></svg>`;
const mine=(x,id)=>(x.who||[]).includes(id);
const nm=id=>S.members.find(m=>m.id===id)?.name||"—";
function stats(id){const T=S.tasks.filter(x=>mine(x,id)&&x.status==="done"),A=S.acts.filter(x=>mine(x,id)),R=S.trains.filter(x=>mine(x,id));
return{t:T.length,a:A.length,r:R.length,h:[...T,...A].reduce((s,x)=>s+(+x.hours||0),0),T,A,R}}
const cards=s=>[["📋",s.a,"nA"],["✅",s.t,"nT"],["🎓",s.r,"nR"],["⏱",s.h,"nH"]].map(([i,n,l])=>`<div class="sc"><span>${i}</span><b>${n}</b><small>${t(l)}</small></div>`).join("");
const toast=m=>{$("#toast").innerHTML=`<span>${esc(m)}</span>`;clearTimeout(tm);tm=setTimeout(()=>$("#toast").innerHTML="",2800)};
const closeM=()=>$("#modal").innerHTML="";
const feed=()=>[...S.notices.map(n=>({ts:n.ts||0,a:n.name,b:n.desc,d:n.date,id:n.id})),...[["tasks","tk"],["acts","ak"],["trains","rk"]].flatMap(([k,p])=>S[k].filter(x=>mine(x,uid)).map(x=>({ts:x.ts||0,a:t(p)+": "+x.name,b:x.place,d:x.date})))].sort((a,b)=>b.ts-a.ts);

function shell(){
const nav=[["home","🏠"],["tasks","✅"],["acts","🤝"],["trains","🎓"],["notices","🔔"],...(admin?[["members","👥"]]:[]),["me","👤"]];
$("#app").innerHTML=`<div class="shell"><aside><div class="brand">${logo(40)}<span>${t("app")}<br><small>${t("sub")}</small></span></div><nav>${nav.map(([k,i])=>`<button class="nv" data-k="${k}" data-a="nav|${k}"><i>${i}</i>${t(k)}<em class="cnt" id="c-${k}" hidden></em></button>`).join("")}</nav></aside><section><header class="top"><input id="q" type="search" placeholder="${t("search")}" aria-label="${t("search")}"><button class="ib" data-a="lang">${L==="ar"?"FR":"ع"}</button><button class="ib" style="margin-inline-start:0" data-a="logout">${t("logout")}</button></header><main id="main"></main></section></div>`;
$("#q").oninput=renderMain}

function chart(id){const s=stats(id),n=new Date(),ms=[...Array(6)].map((_,i)=>{const d=new Date(n.getFullYear(),n.getMonth()-5+i,1);return{k:d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"),l:d.toLocaleDateString(loc(),{month:"short"}),c:0}});
[...s.T,...s.A,...s.R].forEach(x=>{const o=ms.find(m=>m.k===(x.date||"").slice(0,7));if(o)o.c++});
const mx=Math.max(1,...ms.map(m=>m.c));
return `<svg viewBox="0 0 300 130" width="100%" style="direction:ltr" role="img" aria-label="${t("chart")}">${ms.map((m,i)=>{const h=m.c/mx*80;return `<rect class="bar" x="${i*50+10}" y="${95-h}" width="30" height="${h}" rx="4"/><text x="${i*50+25}" y="${90-h}">${m.c||""}</text><text x="${i*50+25}" y="115">${esc(m.l)}</text>`}).join("")}</svg>`}

function home(){
const m=S.members.find(x=>x.id===uid),s=stats(uid),td=today();
const open=S.tasks.filter(x=>mine(x,uid)&&x.status!=="done").sort((a,b)=>(a.date||"9").localeCompare(b.date||"9")).slice(0,5);
const upR=S.trains.filter(x=>(x.date||"")>=td).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
const news=S.notices.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0,3);
const ul=(a,f)=>a.length?`<ul class="ls">${a.map(f).join("")}</ul>`:`<p class="mut">${t("empty")}</p>`;
const li=x=>`<li><span>${mine(x,uid)&&x.who?"✓ ":""}${esc(x.name)}</span><small>${fmt(x.date)}</small></li>`;
return `<div class="hero">${WM}<h1>${t("hello")}، ${esc(m.name)}</h1><p>${esc(m.title||"")}${m.title&&m.joined?" – ":""}${m.joined?t("joined")+": "+fmt(m.joined):""}</p></div>`
+(admin?`<div class="stats">${[["👥",S.members.length,"members"],["📋",S.acts.length,"acts"],["🎓",S.trains.length,"trains"],["⏱",[...S.acts,...S.tasks.filter(x=>x.status==="done")].reduce((s,x)=>s+(+x.hours||0)*(x.who||[]).length,0),"nH"]].map(([i,n,l])=>`<div class="sc"><span>${i}</span><b>${n}</b><small>${t(l)}</small></div>`).join("")}</div>`:"")
+`<div class="stats">${cards(s)}</div><div class="grid"><div class="card"><h3>${t("chart")}</h3>${chart(uid)}</div><div class="card"><h3>${t("upT")}</h3>${ul(open,li)}</div><div class="card"><h3>${t("upR")}</h3>${ul(upR,li)}</div><div class="card"><h3>${t("news")}</h3>${ul(news,li)}</div></div>`}

function card(k,x){
const meta=["date","place","type","field","trainer","dur","hours","role","partners"].filter(c=>x[c]!==undefined&&x[c]!=="").map(c=>`<span><b>${t(c)}</b> ${esc(c==="date"?fmt(x[c]):x[c])}</span>`).join("");
const w=x.who||[];
return `<article class="item ${k}"><div class="ih"><h3>${esc(x.name)}</h3>${x.status?`<em class="st ${esc(x.status)}">${t(x.status)}</em>`:mine(x,uid)?`<em class="st done">✓</em>`:""}</div>${meta?`<div class="meta">${meta}</div>`:""}${x.desc?`<p>${esc(x.desc)}</p>`:""}${w.length?`<small>${t("who")} (${w.length}): ${w.map(i=>esc(nm(i))).join(", ")}</small>`:""}${admin?`<div class="row"><button class="ghost" data-a="edit|${k}|${esc(x.id)}">${t("edit")}</button></div>`:""}</article>`}

function ent(k){
const q=($("#q")?.value||"").toLowerCase();
let a=S[k].slice().sort((x,y)=>(y.date||"").localeCompare(x.date||""));
if(k==="tasks"&&!admin)a=a.filter(x=>mine(x,uid));
a=a.filter(x=>JSON.stringify([x.name,x.type,x.place,x.desc,x.field,x.trainer,x.partners]).toLowerCase().includes(q));
return `<div class="top2"><h2>${t(k)}</h2>${admin?`<button class="btn" data-a="add|${k}">+ ${t("add")}</button>`:""}</div>`+(a.length?`<div class="cards">${a.map(x=>card(k,x)).join("")}</div>`:`<p class="mut">${t("empty")}</p>`)}

function noticesV(){
try{localStorage.setItem("s",Date.now())}catch{}
const f=feed();
return `<div class="top2"><h2>${t("notices")}</h2>${admin?`<button class="btn" data-a="add|notices">+ ${t("add")}</button>`:""}</div>`+(f.length?`<div class="cards">${f.map(x=>`<article class="item notices"><h3>${esc(x.a)}</h3>${x.b?`<p>${esc(x.b)}</p>`:""}<small>${fmt(x.d)}</small>${admin&&x.id?`<div class="row"><button class="ghost" data-a="edit|notices|${esc(x.id)}">${t("edit")}</button></div>`:""}</article>`).join("")}</div>`:`<p class="mut">${t("empty")}</p>`)}

function membersV(){
const rows=S.members.slice().sort((a,b)=>(a.name||"").localeCompare(b.name||"")).map(m=>{const s=stats(m.id);
return `<tr><td>${esc(m.num)}</td><td>${esc(m.name)}</td><td>${esc(m.username)}</td><td>${t(m.role||"member")}</td><td>${esc(m.phone)}</td><td>${s.a}</td><td>${s.t}</td><td>${s.r}</td><td>${s.h}</td><td><button class="ghost" data-a="edit|members|${esc(m.id)}">${t("edit")}</button></td></tr>`}).join("");
return `<div class="top2"><h2>${t("members")}</h2><div class="row"><button class="ghost" data-a="print">${t("print")}</button><button class="ghost" data-a="exp">${t("exp")}</button><button class="btn" data-a="add|members">+ ${t("add")}</button></div></div><div class="card tw"><table><thead><tr>${["num","fn","username","role","phone","nA","nT","nR","nH"].map(k=>`<th>${t(k)}</th>`).join("")}<th></th></tr></thead><tbody>${rows}</tbody></table></div>`}

function profile(){
const m=S.members.find(x=>x.id===uid),c=m,s=stats(uid);
const hist=[["tk",s.T],["ak",s.A],["rk",s.R]].flatMap(([k,a])=>a.map(x=>({d:x.date,k,n:x.name,h:x.hours}))).sort((a,b)=>(b.d||"").localeCompare(a.d||""));
return `<div class="card"><div class="top2"><div style="display:flex;gap:14px;align-items:center"><div class="av">${esc([...(m.name||"?")][0])}</div><div><h2>${esc(m.name)}</h2><p class="mut">${esc(m.title||"")}</p></div></div><div class="row"><button class="ghost" data-a="pw">${t("pw")}</button><button class="ghost" data-a="expme">${t("expMe")}</button><button class="btn" data-a="edit|me">${t("edit")}</button></div></div><div class="meta">${[["num",m.num],["joined",fmt(m.joined)],["phone",c.phone],["email",c.email],["skills",m.skills]].filter(r=>r[1]).map(([k,v])=>`<span><b>${t(k)}</b> ${esc(v)}</span>`).join("")}</div></div><div class="stats" style="margin-top:14px">${cards(s)}</div><div class="card tw"><h3>${t("hist")}</h3>${hist.length?`<table><tbody>${hist.map(r=>`<tr><td>${fmt(r.d)}</td><td>${t(r.k)}</td><td>${esc(r.n)}</td><td>${r.h?esc(r.h)+" "+t("h"):""}</td></tr>`).join("")}</tbody></table>`:`<p class="mut">${t("empty")}</p>`}</div>`}

function renderMain(){
const v={home,tasks:()=>ent("tasks"),acts:()=>ent("acts"),trains:()=>ent("trains"),notices:noticesV,members:membersV,me:profile};
if(view==="members"&&!admin)view="home";
$("#main").innerHTML=(v[view]||home)();
$("#q").style.visibility=/^(tasks|acts|trains)$/.test(view)?"visible":"hidden";
qa(".nv").forEach(b=>b.classList.toggle("on",b.dataset.k===view));
let seen=0;try{seen=+localStorage.getItem("s")||0}catch{}
const c=(k,n)=>{const e=$("#c-"+k);if(e){e.textContent=n;e.hidden=!n}};
c("notices",view==="notices"?0:feed().filter(f=>f.ts>seen).length);c("members",0)}

function form(k,id){
const x=k==="me"?S.members.find(m=>m.id===uid)||{}:id?S[k].find(o=>o.id===id)||{}:{};
const lb=c=>c==="name"&&(k==="me"||k==="members")?t("fn"):c==="password"?t("pwset"):t(c);
const fld=(c,ty,o)=>{const v=x[c]??"";
if(ty==="who")return `<div class="f">${lb(c)}<span class="chk">${S.members.map(m=>`<label><input type="checkbox" name="who" value="${esc(m.id)}"${mine(x,m.id)?" checked":""}>${esc(m.name)}</label>`).join("")}</span></div>`;
return `<label class="f">${lb(c)}`+(ty==="area"?`<textarea name="${c}" rows="3">${esc(v)}</textarea>`:ty==="sel"?`<select name="${c}">${o.map(s=>`<option value="${s}"${v===s?" selected":""}>${t(s)}</option>`).join("")}</select>`:`<input name="${c}" type="${ty}" value="${esc(v)}">`)+`</label>`};
$("#modal").innerHTML=`<div class="md"><div class="mb"><h2>${t(k)}</h2>${E[k].map(a=>fld(...a)).join("")}<div class="row">${id&&k!=="me"?`<button class="ghost" data-a="del|${k}|${esc(id)}">${t("del")}</button>`:""}<button class="ghost" data-a="close">${t("cancel")}</button><button class="btn" data-a="save|${k}|${esc(id||"")}">${t("save")}</button></div></div></div>`}


const api=async(m,u,b)=>{const r=await fetch("/api/"+u,{method:m,headers:{"Content-Type":"application/json"},body:m==="GET"?undefined:JSON.stringify(b||{}),credentials:"same-origin"});
let j={};try{j=await r.json()}catch{}
if(!r.ok)throw Object.assign(new Error(j.error||"err"),{status:r.status,code:j.error});return j};
async function load(){const[me,us,it]=await Promise.all([api("GET","me"),api("GET","users"),api("GET","items")]);
uid=me.id;admin=me.role==="admin";S.members=us;Object.assign(S,it);S.must=me.must_change}
async function refresh(){try{await load();render()}catch(e){if(e.status===401){uid=null;gs="";render()}}}
const err=k=>{const e=$("#le");const m=t(D[k]?k:"err");e?e.textContent=m:toast(m)};
const pwf=(id,l)=>`<label class="f">${t(l)}<span class="pw"><input id="${id}" type="password" autocomplete="${id==="pa"||id==="lp"?"current-password":"new-password"}"><button type="button" class="ghost" data-a="eye|${id}" aria-label="${t("show")}">👁</button></span></label>`;
const gate=g=>`<div class="gate"><div class="gcard"><div class="gh">${logo(76)}<h1>${t("app")}</h1><p>${t("sub")}</p><p class="sl">${t("slogan")}</p></div><div class="gb">${
g==="load"?`<p class="mut">${t("load")}</p>`:
g==="login"?`<label class="f">${t("username")}<input id="lu" autocomplete="username" autocapitalize="none" spellcheck="false"></label>${pwf("lp","password")}<p id="le" class="err" role="alert"></p><button class="btn" data-a="login">${t("login")}</button><small class="mut">${t("forgot")}</small>`:
`<p>${t("mustch")}</p>${pwf("pa","pw0")}${pwf("pb","pw1")}<p id="le" class="err" role="alert"></p><button class="btn" data-a="chpw">${t("save")}</button>`
}<button class="ghost" data-a="lang">${L==="ar"?"Français":"العربية"}</button></div></div></div>`;
function render(){
const h=document.documentElement;h.lang=L;h.dir=L==="ar"?"rtl":"ltr";
const g=!booted?"load":!uid?"login":S.must?"must":"app";
if(g!=="app"){if(gs!==g){gs=g;$("#app").innerHTML=gate(g)}return}
if(gs!=="app"){gs="app";shell()}
renderMain()}

async function save(k,id){const d={};
for(const[c,ty]of E[k]){const e=$("#modal [name="+c+"]");
if(ty==="who")d.who=qa("#modal [name=who]:checked").map(e=>e.value);
else if(e){const v=e.value.trim();d[c]=ty==="number"?(+v||0):v}}
if(E[k][0][0]==="name"&&!d.name)return toast(t("req"));
try{await api(k==="me"||id?"PUT":"POST",k==="me"?"me":k==="members"?"users"+(id?"/"+id:""):"items/"+k+(id?"/"+id:""),d);closeM();await refresh()}
catch(e){toast(t(D[e.code]?e.code:"err"))}}
async function del(k,id){try{await api("DELETE",k==="members"?"users/"+id:"items/"+k+"/"+id);closeM();await refresh()}catch(e){toast(t(D[e.code]?e.code:"err"))}}
async function login(){try{await api("POST","login",{username:$("#lu").value,password:$("#lp").value});await load();gs="";render()}catch(e){err(e.status===429?"locked":"bad")}}
async function chpw(){const n=$("#pb").value;if(n.length<8)return err("short");
try{await api("POST","password",{old:$("#pa").value,new:n});closeM();S.must=false;gs="";toast(t("pwOk"));await refresh()}catch{err("bad")}}
const dl=(n,r)=>{const b=new Blob(["\ufeff"+r.map(l=>l.map(v=>{v=String(v??"");if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'}).join(",")).join("\r\n")],{type:"text/csv"});
const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};

const expAll=()=>dl("maalma-report-"+today()+".csv",[["num","fn","title","joined","nA","nT","nR","nH"].map(t),...S.members.map(m=>{const s=stats(m.id);return[m.num,m.name,m.title,m.joined,s.a,s.t,s.r,s.h]})]);
const expMe=()=>{const s=stats(uid);dl("my-record-"+today()+".csv",[["date","type","name","hours"].map(t),...[["tk",s.T],["ak",s.A],["rk",s.R]].flatMap(([k,a])=>a.map(x=>[x.date,t(k),x.name,x.hours||""]))])};

const A={nav:k=>{view=k;render()},lang:()=>{L=L==="ar"?"fr":"ar";try{localStorage.setItem("l",L)}catch{}gs="";render()},
add:k=>form(k),edit:(k,id)=>form(k,id),close:closeM,save,del,login,chpw,exp:expAll,expme:expMe,print:()=>window.print(),
pw:()=>{$("#modal").innerHTML=`<div class="md"><div class="mb"><h2>${t("pw")}</h2>${pwf("pa","pw0")}${pwf("pb","pw1")}<div class="row"><button class="ghost" data-a="close">${t("cancel")}</button><button class="btn" data-a="chpw">${t("save")}</button></div></div></div>`},
eye:id=>{const e=$("#"+id);e.type=e.type==="password"?"text":"password"},
logout:async()=>{try{await api("POST","logout")}catch{}uid=null;S.must=false;gs="";view="home";render()}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;
const[a,...p]=b.dataset.a.split("|");
if(a==="del"&&!b.dataset.x){b.dataset.x=1;b.textContent=t("sure");return}
A[a]?.(...p)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.target.id==="lu"||e.target.id==="lp"))login()});
(async()=>{render();try{await load()}catch{}booted=1;render();setInterval(()=>{if(uid&&!$("#modal").innerHTML)refresh()},30000)})();
