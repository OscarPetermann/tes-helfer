
/* Abenteurer & Kampagnenblatt (pro Kampagne gespeichert) */
const VOLK={Argonier:[5,3,2,1,2],Waldelf:[5,3,1,2,2],Ork:[5,2,2,1,3],Kaiserlicher:[5,2,2,2,2],Nord:[4,2,2,3,2],Rothwardone:[4,3,2,3,1],Khajiit:[4,3,2,2,2],Bretone:[5,2,3,1,2],Dunkelelf:[4,2,3,2,2],Hochelf:[4,2,4,1,2]};
const FORMEN=["Fernkampf","Magie","Leichte Waffe","Schwere Waffe"],LINIEN=["Bogen","Zerstörungsstab","Waffe mit Schild","Zweihänder"];
let ADV={camp:{partie:1,gep:0,q:[{g:"",p:""},{g:"",p:""},{g:"",p:""}],stich:"",eff:""},list:[],sel:null,n:0};
try{const x=JSON.parse(localStorage.getItem("tes-adv")||"null");if(x&&x.list){ADV=Object.assign(ADV,x);ADV.camp=Object.assign({partie:1,gep:0,q:[{g:"",p:""},{g:"",p:""},{g:"",p:""}],stich:"",eff:""},x.camp||{})}}catch(e){}
const asave=()=>{try{localStorage.setItem("tes-adv",JSON.stringify(ADV))}catch(e){}};
const aesc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const advFromChar=(ch,id)=>({id,cid:ch.id,bild:ch.bild||"",aktiv:true,spieler:ch.spieler,name:ch.name,volk:ch.volk,klasse:ch.klasse,meister:false,lp:ch.lp,aus:ch.aus,mag:ch.mag,kmp:ch.kmp,erh:ch.erh,gesp:0,form:ch.form,lines:JSON.parse(JSON.stringify(ch.lines)),ausr:ch.ausr.slice(),ruck:ch.ruck.slice(),notiz:ch.notiz,brett:ch.brett?JSON.parse(JSON.stringify(ch.brett)):null,akt:ch.akt?ch.akt.slice():null,erl:ch.erl?ch.erl.slice():null,fok:0,log:[]});
function writeBack(a,fin){let ch=LIB.list.find(c=>c.id===a.cid);if(!ch){ch=libNew({bild:a.bild,name:a.name,spieler:a.spieler,volk:a.volk,klasse:a.klasse,form:a.form,lp:a.lp,aus:a.aus,mag:a.mag,kmp:a.kmp,erh:a.erh,lines:JSON.parse(JSON.stringify(a.lines)),ausr:a.ausr.slice(),ruck:a.ruck.slice(),notiz:a.notiz,brett:a.brett?JSON.parse(JSON.stringify(a.brett)):null,akt:a.akt?a.akt.slice():null,erl:a.erl?a.erl.slice():null,fok:+a.fok||0});a.cid=ch.id}
const c=ADV.camp,k=CAMP.cur+"-"+c.partie,e={k,cid:CAMP.cur,camp:cCur().name,partie:c.partie,tag:DAY.d,t:new Date().toISOString(),klasse:a.klasse,meister:!!a.meister,volk:a.volk,lp:a.lp,aus:a.aus,mag:a.mag,kmp:a.kmp,erh:a.erh,gesp:a.gesp,ep:spent(a),nlog:a.log.length,log:a.log.map(l=>({w:l.w,t:l.t,ep:l.ep})),lines:a.lines.filter(l=>l.n).map(l=>l.n+(l.w?" ("+l.w+")":"")),fin:!!fin},i=ch.hist.findIndex(h=>h.k===k);
if(i>=0){e.fin=e.fin||ch.hist[i].fin;ch.hist[i]=e}else ch.hist.push(e);a.wb=e.t;if(a.brett)ch.brett=JSON.parse(JSON.stringify(a.brett));if(a.akt)ch.akt=a.akt.slice();if(a.erl)ch.erl=a.erl.slice();ch.fok=+a.fok||0;lsave();return ch}
const klNorm=v=>(v||"").trim().toLowerCase();
const klTaken=(k,exceptId)=>!!klNorm(k)&&ADV.list.some(x=>x.id!==exceptId&&klNorm(x.klasse)===klNorm(k));
const klOpts=(sel,exceptId,leer)=>{const names=KLASSEN.map(k=>k.n);if(sel&&!names.includes(sel))names.push(sel);names.sort((x,y)=>x.localeCompare(y,"de"));return `<option value="">${leer}</option>`+names.map(n=>{const t=klTaken(n,exceptId)&&n!==sel;return `<option${n===sel?" selected":""}${t?" disabled":""} value="${aesc(n)}">${aesc(n)}${t?" (schon vergeben)":""}</option>`}).join("")};
function addDlg(){const volk=sortDe(Object.keys(VOLK));uiModal({title:"Abenteurer hinzufügen",ok:"Hinzufügen",html:`<label>Charakter aus der Bibliothek<select data-f="from"><option value="">– neuen Charakter anlegen –</option>${(()=>{const sm=chStatMap();return LIB.list.map(c=>{const sx=chStat(c,sm),lk=sx.k!=="neu",t=!lk&&klTaken(c.klasse,0);return `<option value="${c.id}"${lk||t?" disabled":""}>${uesc(c.name)}${c.volk?" ("+uesc(c.volk)+")":""}${c.klasse?", "+uesc(c.klasse):""}${lk?" – "+chLock(sx):t?" – Klasse schon vergeben":""}</option>`}).join("")})()}</select></label><div class="urow"><div class="unew" style="display:contents"><label>Name<input data-f="n"></label><label>Volk<select data-f="v"><option value="">– später –</option>${volk.map(v=>`<option>${v}</option>`).join("")}</select></label><label>Klasse<select data-f="k">${klOpts("",0,"– später –")}</select></label></div><div class="uprev" hidden></div></div>`,
setup:f=>{f.addEventListener("change",e=>{if(e.target.dataset.f==="from")uSync(f)});uSync(f)},
collect:f=>{const g=k=>f.querySelector(`[data-f="${k}"]`).value;return{from:g("from"),n:g("n").trim(),v:g("v"),k:g("k").trim()}}}).then(r=>{if(!r)return;let ch=r.from?LIB.list.find(c=>c.id===+r.from):libNew({name:r.n||undefined,volk:r.v,klasse:r.k});if(!ch)return;
if(ADV.list.some(x=>x.cid===ch.id)){uiModal({title:"Schon dabei",msg:`„${uesc(ch.name)}“ ist in dieser Kampagne bereits angelegt.`,cancel:null});return}
const x=advFromChar(ch,++ADV.n);ADV.list.push(x);ADV.sel=x.id;asave();arender()})}
const ADVX=`<div class="bar"><button data-ab="pic">Illustration wählen</button></div>`;
const advChips=()=>ADV.list.map(x=>`<button class="chip${x.id===ADV.sel?" p":""}" data-asel="${x.id}">${avatar(x)}<span>${aesc(x.name||"?")}${x.aktiv?"":" (pausiert)"}</span></button>`).join("")+`<button class="catb" data-ab="add">+ Abenteurer aus Bibliothek</button>`;
function advRefresh(){const a=cur(),R=document.getElementById("advroot"),h=R.querySelector(".hero"),b=R.querySelector('[role="tablist"]');if(b)b.innerHTML=advChips();if(h&&a){const t=document.createElement("div");t.innerHTML=hero(a,ADVX);h.replaceWith(t.firstElementChild)}}
const newAdv=()=>({id:++ADV.n,aktiv:true,spieler:"",name:"Abenteurer "+(ADV.list.length+1),volk:"",klasse:"",meister:false,lp:0,aus:0,mag:0,kmp:0,erh:0,gesp:0,form:"",lines:[{n:"",w:0}],ausr:["","","",""],ruck:["","","",""],notiz:"",log:[]});
const cur=()=>ADV.list.find(a=>a.id===ADV.sel)||null;
const spent=a=>a.log.reduce((s,l)=>s+(+l.ep||0),0);
function arender(){const R=document.getElementById("advroot");if(!R)return;const c=ADV.camp,a=cur();
const inp=(f,v,t="text",x="")=>`<input type="${t}" data-af="${f}" value="${aesc(v)}" ${x}>`;
const num=(f,v,mn,mx)=>`<input type="number" data-af="${f}" value="${aesc(v)}" min="${mn}" max="${mx}" style="width:5.2em">`;
let kb=`<div class="dcard"><h2>Kampagnenblatt</h2><div class="afrm">
<label>Aktuelle Partie <select data-cf="partie">${[1,2,3].map(n=>`<option${c.partie===n?" selected":""}>${n}</option>`).join("")}</select></label>
<label>Gruppen-EP <input type="number" data-cf="gep" value="${aesc(c.gep)}" min="0" style="width:5.5em"></label>
<button data-ab="epin" title="Setzt Gruppen-EP auf den EP-Zähler des Tagesablaufs">EP aus Tagesablauf (${DAY.ep})</button><button data-ab="epout" title="Setzt den EP-Zähler im Tagesablauf auf die Gruppen-EP">EP in den Tagesablauf</button></div>
<table class="atab"><tr><th>Partie</th><th>Gilde (Gildenquest)</th><th>Provinz</th></tr>${c.q.map((q,i)=>`<tr><td>${i+1}</td><td><input data-cq="${i}.g" value="${aesc(q.g)}"></td><td><input data-cq="${i}.p" value="${aesc(q.p)}"></td></tr>`).join("")}</table>
<label class="alb">Nebenstichworte<textarea data-cf="stich" rows="2">${aesc(c.stich)}</textarea></label>
<div class="bar"><button data-ab="fin">Partie abschließen und nächste vorbereiten</button>${c.done?`<span class="cstat s-done">Kampagne abgeschlossen</span><button data-ab="reopen">Kampagne wieder öffnen</button>`:`<button data-ab="close">Kampagne abschließen</button>`}</div><p class="mute">Übernimmt die Gruppen-EP aus dem Tagesablauf, setzt den Tagesablauf auf Tag 1 zurück (EP-Zähler = Gruppen-EP) und erhöht die Partie um 1. Nach den Regeln noch von Hand: alle LP und Bonus-LP zurück in den Vorrat, alle Fertigkeitswürfel erholen, Erschöpfung und Zustände entfernen, Fokus auf 0, anhaltende Effekte und offene Nebenquests streichen.</p><label class="alb">Anhaltende Effekte<textarea data-cf="eff" rows="2">${aesc(c.eff)}</textarea></label></div>`;let h="";
h+=`<div class="bar" role="tablist" aria-label="Abenteurer">${ADV.list.map(x=>`<button class="chip${x.id===ADV.sel?" p":""}" data-asel="${x.id}">${avatar(x)}<span>${aesc(x.name||"?")}${x.aktiv?"":" (pausiert)"}</span></button>`).join("")}<button class="catb" data-ab="add">+ Abenteurer aus Bibliothek</button></div>
<div class="bar"><button data-ab="tosim"${ADV.list.some(x=>x.aktiv)?"":" disabled"}>Aktive in den Simulator setzen</button><button data-ab="wball"${ADV.list.some(x=>x.aktiv)?"":" disabled"}>Alle aktiven in Charakterbögen zurückschreiben</button><button data-ab="cnt"${ADV.list.some(x=>x.aktiv)?"":" disabled"}>Spielerzahl im Tagesablauf = ${ADV.list.filter(x=>x.aktiv).length||"–"} aktive</button></div>`;
if(!a)h+=`<p class="mute">Noch kein Abenteurer angelegt. Mit „+ Abenteurer“ legst du den ersten an.</p>`;
else{h+=`<div class="dcard">${hero(a,`<div class="bar"><button data-ab="pic">Illustration wählen</button></div>`)}<div class="afrm">
<label>Name ${inp("name",a.name)}</label><label>Spieler ${inp("spieler",a.spieler)}</label>
<label>Volk <select data-af="volk"><option value="">–</option>${sortDe(Object.keys(VOLK)).map(v=>`<option${a.volk===v?" selected":""}>${v}</option>`).join("")}</select></label>
<label>Klasse <select data-af="klasse">${klOpts(a.klasse,a.id,"– noch offen –")}</select></label>
<label class="achk"><input type="checkbox" data-af="meister"${a.meister?" checked":""}> Klasse gemeistert</label>
<label class="achk"><input type="checkbox" data-af="aktiv"${a.aktiv?" checked":""}> spielt in dieser Partie mit</label></div>
<h3>Werte (aktueller Stand)</h3><div class="afrm"><label>Leben ${num("lp",a.lp,0,99)}</label><label>Ausdauer ${num("aus",a.aus,0,6)}</label><label>Magicka ${num("mag",a.mag,0,6)}</label><label>Kampf ${num("kmp",a.kmp,0,6)}</label><label>Erholung ${num("erh",a.erh,0,9)}</label><label>Gesparte EP (max. 3) ${num("gesp",a.gesp,0,3)}</label>
<label>Kampfform <select data-af="form"><option value="">–</option>${FORMEN.map(v=>`<option${a.form===v?" selected":""}>${v}</option>`).join("")}</select></label></div>
<p class="mute">Beim Wählen eines Volks werden die Startwerte als Vorschlag eingetragen (nur solange noch keine Verbesserung protokolliert ist). Bitte mit deinem Volk-Bogen abgleichen.</p>
${typeof brd==="function"?brd(a):""}
<h3>Ausrüstungsplätze (4)</h3><div class="afrm">${a.ausr.map((v,i)=>`<input data-ar="ausr.${i}" value="${aesc(v)}" placeholder="Platz ${i+1}">`).join("")}</div>
<h3>Rucksack</h3><div class="afrm">${a.ruck.map((v,i)=>`<input data-ar="ruck.${i}" value="${aesc(v)}" placeholder="Rucksack ${i+1}">`).join("")}</div>
<p class="mute">Insgesamt höchstens 8 Gegenstände (ausgerüstete mitgezählt). Aktuell eingetragen: ${[...a.ausr,...a.ruck].filter(x=>x.trim()).length}.</p>
<label class="alb">Notizen<textarea data-af="notiz" rows="2">${aesc(a.notiz)}</textarea></label></div>
<div class="dcard"><h2>Fortschritt</h2><p class="mute">Verbesserungen (Attribut erhöhen, Fertigkeit lernen, Klasse meistern) protokollieren. Ausgegebene EP insgesamt: <b>${spent(a)}</b></p>
<div class="afrm"><label>Verbesserung <input id="alogt" placeholder="z. B. Ausdauer +1"></label><label>EP <input id="aloge" type="number" min="0" value="0" style="width:4.5em"></label><button data-ab="log">Eintragen (Partie ${c.partie}, Tag ${DAY.d})</button></div>
${a.log.length?`<table class="atab"><tr><th>Wann</th><th>Verbesserung</th><th>EP</th><th></th></tr>${a.log.map((l,i)=>`<tr><td>${aesc(l.w)}</td><td>${aesc(l.t)}</td><td>${aesc(l.ep)}</td><td><button data-ab="dlog" data-i="${i}" aria-label="Eintrag löschen">✕</button></td></tr>`).join("")}</table>`:`<p class="mute">Noch keine Einträge.</p>`}
<div class="bar"><button data-ab="wb">Stand in den Charakterbogen zurückschreiben</button></div><p class="mute">${a.wb?`Zuletzt zurückgeschrieben: ${fdt(a.wb)}.`:"Noch nicht zurückgeschrieben."} „Partie abschließen“ schreibt alle aktiven Abenteurer automatisch zurück. Der Stand fließt in die Statistik im Tab „Charaktere“ ein.</p><div class="bar"><button data-ab="rm">Abenteurer aus der Kampagne entfernen</button></div></div>`}
R.innerHTML=h+kb}
document.addEventListener("input",e=>{const d=e.target.dataset;if(!e.target.closest("#advroot"))return;const a=cur(),c=ADV.camp;
if(d.cf!==undefined){c[d.cf]=d.cf==="gep"||d.cf==="partie"?(+e.target.value||0):e.target.value}
else if(d.cq!==undefined){const[i,k]=d.cq.split(".");c.q[+i][k]=e.target.value}
else if(a&&d.af==="klasse"&&klTaken(e.target.value,a.id)){toast("Die Klasse „"+e.target.value+"“ ist in dieser Kampagne schon vergeben.");e.target.value=a.klasse||"";return}
else if(a&&d.af!==undefined){const f=d.af,t=e.target;a[f]=t.type==="checkbox"?t.checked:(["lp","aus","mag","kmp","erh","gesp"].includes(f)?(+t.value||0):t.value);if(f==="gesp")a.gesp=Math.min(3,Math.max(0,a.gesp));
if(f==="volk"&&t.value&&!a.log.length){const v=VOLK[t.value];[a.lp,a.aus,a.mag,a.kmp,a.erh]=v;a.lp=v[0]}}
else if(a&&d.al!==undefined){const[i,k]=d.al.split(".");a.lines[+i][k]=e.target.value}
else if(a&&d.ar!==undefined){const[k,i]=d.ar.split(".");a[k][+i]=e.target.value}
asave();if(d.cf==="partie"||d.af==="volk"||d.af==="aktiv"||d.af==="meister"||d.af==="klasse")arender();else if(d.af!==undefined)advRefresh()});

document.addEventListener("click",e=>{const R=e.target.closest("#advroot");if(!R)return;const s=e.target.closest("[data-asel]");if(s){ADV.sel=+s.dataset.asel;asave();return arender()}
const b=e.target.closest("[data-ab]");if(!b)return;const k=b.dataset.ab,a=cur(),c=ADV.camp,i=+b.dataset.i;
if(false){}
else if(k==="add"){addDlg();return}
else if(k==="wb"&&a){writeBack(a,false);asave();arender();uiModal({title:"Zurückgeschrieben",msg:`Der Stand von „${uesc(a.name)}“ (Partie ${c.partie}, Tag ${DAY.d}) steht jetzt im Charakterbogen und in der Statistik.`,cancel:null});return}
else if(k==="wball"){const l=ADV.list.filter(x=>x.aktiv);l.forEach(x=>writeBack(x,false));asave();arender();uiModal({title:"Zurückgeschrieben",msg:`${l.length} Abenteurer in die Charakterbögen zurückgeschrieben.`,cancel:null});return}
else if(k==="epin")c.gep=+DAY.ep||0;
else if(k==="epout"){DAY.ep=+c.gep||0;dsave()}
else if(k==="pic"&&a){picDlg(a).then(id=>{if(id){a.bild=id;asave();arender()}});return}
else if(k==="addl"&&a)a.lines.push({n:"",w:""});
else if(k==="dl"&&a)a.lines.splice(i,1);
else if(k==="log"&&a){const t=document.getElementById("alogt").value.trim(),ep=+document.getElementById("aloge").value||0;if(!t)return;a.log.push({w:`P${c.partie} · Tag ${DAY.d}`,t,ep})}
else if(k==="dlog"&&a)a.log.splice(i,1);
else if(k==="rm"&&a){uiModal({title:"Abenteurer löschen",msg:`„${uesc(a.name)}“ endgültig löschen?`,ok:"Löschen"}).then(r=>{if(!r)return;ADV.list=ADV.list.filter(x=>x!==a);ADV.sel=ADV.list[0]?ADV.list[0].id:null;asave();arender()});return}
else if(k==="close"){uiModal({title:"Kampagne abschließen",msg:"Der Stand aller aktiven Abenteurer wird in die Charakterbögen zurückgeschrieben. Die Charaktere gelten danach als „Abgeschlossen“ und können in keiner neuen Kampagne mehr ausgewählt werden.",ok:"Kampagne abschließen"}).then(r=>{if(!r)return;ADV.list.filter(x=>x.aktiv).forEach(x=>writeBack(x,true));c.done=true;asave();arender()});return}
else if(k==="reopen"){c.done=false;asave();arender();return}
else if(k==="fin"){uiModal({title:"Partie abschließen",msg:"Die Gruppen-EP werden aus dem Tagesablauf übernommen, der Tagesablauf beginnt wieder bei Tag 1 und die Partie wird um 1 erhöht (höchstens 3). Abenteurer, Werte und Verbesserungen bleiben erhalten. Der Stand aller aktiven Abenteurer wird in die Charakterbögen zurückgeschrieben.",ok:"Partie abschließen"}).then(r=>{if(!r)return;ADV.list.filter(x=>x.aktiv).forEach(x=>writeBack(x,true));c.gep=+DAY.ep||0;c.partie=Math.min(3,c.partie+1);DAY=Object.assign({},DAY,{d:1,started:false,ph:0,st:{m1:true},ep:c.gep,enc:"",res:""});dsave();asave();arender()});return}
else if(k==="cnt"){DAY.n=Math.min(4,Math.max(1,ADV.list.filter(x=>x.aktiv).length));dsave()}
else if(k==="tosim"){let add=0;const have=new Set(S.u.filter(u=>u.t==="a").map(u=>u.name));for(const x of ADV.list.filter(x=>x.aktiv)){const nm=(x.name||"A").slice(0,12);if(have.has(nm))continue;const f=S.hex.find(h=>free(h));if(!f)break;const[q,r]=kq(f);S.u.push({id:++S.n,t:"a",q,r,name:nm,lp:x.lp||4});add++}
edited();save();render();asave();arender();uiModal({title:"Simulator",msg:add?`${add} Abenteurer im Simulator platziert (auf den ersten freien Feldern, bitte dort verschieben).`:"Alle aktiven Abenteurer stehen schon im Simulator.",cancel:null});return}
asave();arender()});
if(!document.getElementById("view-adv").hidden)arender();
