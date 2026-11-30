const PHN=["Morgenphase","Provinzphase","Begegnungsphase","Belohnungsphase","Abendphase"];
let DAY={d:1,ph:0,st:{m1:true},prov:"",wet:"Sonne",dif:"Adept",n:2,ep:0,enc:"",res:"",rew:2,skipRest:false};
try{const x=JSON.parse(localStorage.getItem("tes-day")||"null");if(x&&x.d)DAY=Object.assign(DAY,x)}catch(e){}
const dsave=()=>{try{localStorage.setItem("tes-day",JSON.stringify(DAY))}catch(e){}};
const ENC=[["","– noch offen –"],["gilde","I. Gildenquest-Begegnung"],["neben","II. Nebenquest-Begegnung"],["stadt","III. Stadtbegegnung"],["friedlich","IV. Provinzbegegnung: friedlicher Ort"],["konflikt","IV. Provinzbegegnung: konfliktreicher Ort"],["riskant","IV. Provinzbegegnung: riskanter Ort"],["keine","V. Keine Begegnung (Feld ohne Symbol)"]];
const ENCI={gilde:"Voraussetzung und Begegnung stehen in der Gildenquest der Gazette (meist ein bestimmter Ort).",neben:"Voraussetzung und Begegnung stehen auf der Nebenquest-Karte.",stadt:"Stadtbegegnung laut Gazette. Ihr dürft dort je 2 Aktionen durchführen.",friedlich:"Zieht 1 Karte vom friedlichen Begegnungsstapel und ignoriert die Riskant-Effekte. Nach erfolgreichem Abschluss legt ihr die Karte beiseite, sie löst in der Abendphase einen Provinzeffekt aus.",konflikt:"Zieht 1 Karte vom konfliktreichen Begegnungsstapel und ignoriert die Riskant-Effekte.",riskant:"Werft den Begegnungswürfel: friedlicher Ort (x2) oder konfliktreicher Ort (x3) = passende Karte ziehen, riskante Optionen müssen gewählt werden. Stadt-Symbol (x1) = Stadtbegegnung mit den Fahrenden Händlern der Provinz. Nach der Begegnung erhält jeder Abenteurer in der Belohnungsphase 2 Fokus.",keine:"Keine Begegnung: Die Begegnungsphase entfällt. Das hilft beim Ausruhen, verschenkt aber eine Chance auf EP."};
const opt=(arr,val)=>arr.map(([v,l])=>`<option value="${v}"${v===val?" selected":""}>${l}</option>`).join("");
const dsel=(k,arr,val)=>`<select data-dsel="${k}" aria-label="${k}">${opt(arr,val)}</select>`;
const risk=()=>DAY.enc==="riskant";
function dsteps(p){const D=DAY;
if(p===0)return[{k:"m1",t:"Tageszähler um 1 erhöhen",d:(D.d===1&&!D.started)?"Tag 1: Dieser Schritt entfällt in der ersten Morgenphase der Partie, der Zähler steht schon auf 1.":`Haken setzen erhöht den Zähler um 1 (aktuell Tag ${D.d}). Ist die Gildenquest am Ende von Tag 12 nicht abgeschlossen, ist sie gescheitert.`}];
if(p===1)return[{k:"p1",t:"Beginn der Phase: Effekte auslösen",d:"Effekte, die „zu Beginn der Provinzphase“ auslösen, führt ihr jetzt in einer Reihenfolge eurer Wahl durch."},
{k:"p2",t:"Gruppe bewegen",d:(D.d===1&&!D.started)?"Tag 1: Die Gruppe bewegt sich nicht und verbringt den Tag in der Stadt, die in der Gazette als Startort der Quest steht.":mvText(D)},
{k:"p3",t:"Begegnung starten",d:"Pro Tag höchstens 1 Begegnung. Startet nur die erste Stufe der Hierarchie, die zutrifft.",x:dsel("enc",ENC,D.enc)+(D.enc?`<div class="dd">${ENCI[D.enc]}</div>`:"")}];
if(p===2){if(D.enc==="keine")return[];return[{k:"b1",t:"Begegnung durchführen",d:"Habt ihr mehrere Optionen, wählt die Gruppe genau 1. Optionen, die ihr nicht durchführen könnt (zum Beispiel Gegenstände abwerfen ohne Gegenstände), dürft ihr nicht wählen."},
{k:"b2",t:"Schlacht, falls die Option eine hat",d:"Der Ausgang ist friedlich oder eine Schlacht (Scharmützel, Gewölbe, Verlies).",x:'<button class="dbtn p" data-dact="bat">Kampfablauf öffnen</button> <button class="dbtn" data-dact="sim">Schlacht-Simulator öffnen</button>'},
{k:"b3",t:"Ergebnis festhalten",d:"Nur bei Erfolg erhaltet ihr EP und andere Belohnungen.",x:dsel("res",[["","– offen –"],["ok","erfolgreich"],["fail","gescheitert"]],D.res)}]}
if(p===3)return[{k:"r1",t:"Belohnungen erhalten",d:"Nur bei Erfolg. Der Gruppenanführer erhöht den EP-Zähler, jeder Abenteurer erhält die volle Menge EP (nicht aufteilen)."+(risk()?" Riskanter Ort: Jeder Abenteurer erhält zusätzlich 2 Fokus, egal ob erfolgreich oder nicht.":""),x:`<span class="cnt">EP der Begegnung: <input type="number" min="0" max="20" value="${D.rew}" data-dnum="rew" style="width:64px"><button class="dbtn" data-dact="epadd">EP-Zähler erhöhen</button></span>${advGo()}`},
{k:"r2",t:"Verlernen (optional)",d:"Fertigkeitslinien, -Würfel oder Wert-Plättchen verlernen, um Platz zu schaffen. Das kostet keine EP und gibt keine zurück."},
{k:"r3",t:"Abenteurer verbessern",d:"EP ausgeben, auch gesparte. Nach dieser Phase dürfen nur bis zu 3 EP für später gespart werden, der Rest verfällt. Verfallende EP wandelst du 1:1 in Fokus um, sofern möglich.",x:`${advGo()}`},
{k:"r4",t:"Quests nachhalten",d:"Trägt der Ausgang zur Gildenquest bei? Dann jetzt auf dem Kampagnenblatt notieren."}];
const L={Lehrling:["2 LP","2 Würfel"],Adept:["1 LP","1 Würfel"],Experte:["1 LP","1 Würfel"]}[D.dif];
return[{k:"a1",t:"Provinzregeln anwenden",d:"Habt ihr heute in der Provinzphase eine friedliche Begegnungskarte gezogen? Ja: Provinzsymbol auf ihrer Rückseite beachten, den Effekt aus den Provinzregeln der Gazette anwenden, Karte abwerfen. Nein: 1 friedliche Karte ziehen, Effekt anwenden, Karte hinter den Stapel legen. Mehrere Symbole werden von links nach rechts angewendet.",x:`${DAY.prov&&REG[DAY.prov]?`<details style="margin-top:6px" open><summary><b>Provinzsymbole: ${esc(PROV[DAY.prov])}</b></summary>${regSym(DAY.prov)}</details>`:`<span class="mute">Provinz wählen, dann erscheinen hier die Wirkungen der Symbole.</span>`}`},
{k:"a2",t:D.skipRest?"Rasten entfällt heute":"Rasten",d:D.skipRest?"Die Begegnung verlangt, das Rasten zu überspringen. Damit entfällt auch das Tauschen von Gegenständen.":`Jeder Abenteurer heilt um ${L[0]} und entfernt ${L[1]} deiner Wahl aus der Erschöpfungsleiste (frei wählbar, zählt nicht als Erholen). Gegenstände dürfen umorganisiert werden. ${D.dif==="Experte"?"Experte: Du musst zuerst 1 Gegenstand abwerfen, um rasten zu dürfen, und nur wer rastet, darf Gegenstände umorganisieren. ":""}Ein besiegter Abenteurer, der über 0 LP geheilt wird, ist wieder dabei.`,x:`<label><input type="checkbox" data-dchk="skipRest"${D.skipRest?" checked":""}> Rasten entfällt heute (durch die Begegnung)</label>`},
{k:"a3",t:"Effekte auslösen",d:"Effekte, die in der Abendphase auslösen (zum Beispiel Gildenunterstützung), in einer Reihenfolge eurer Wahl anwenden."}]}
const ksRez=ks=>{const Lv=[20,10,5,1],o={};let r=ks;while(r>0){const l=Lv.find(x=>x<=r);o[l]=(o[l]||0)+1;r-=l}return Object.keys(o).sort((a,b)=>b-a).map(k=>`${o[k]}× Stufe ${k}`).join(", ")||"–"};
const phDone=p=>{const s=dsteps(p);return s.length===0?(p===2&&DAY.enc==="keine"):s.every(x=>DAY.st[x.k])};
function rday(){const D=DAY,st=dsteps(D.ph),pills=PHN.map((n,i)=>`<button class="dbtn" data-dph="${i}" aria-pressed="${D.ph===i}">${phDone(i)?"✓ ":""}${i+1}. ${n}</button>`).join("");
const sk=D.ph===2&&D.enc==="keine";
const steps=st.map(s=>`<div class="step${D.st[s.k]?" done":""}"><input type="checkbox" data-dchk="${s.k}"${D.st[s.k]?" checked":""} aria-label="${esc(s.t)}"><div><b>${esc(s.t)}</b><div class="dd">${esc(s.d)}</div>${s.x?`<div class="dx">${s.x}</div>`:""}</div></div>`).join("");
const last=D.ph===4,ks=Math.max(0,D.ep)*Math.max(1,D.n),pr=Object.entries(PROV).map(([k,v])=>[k,`${k} ${v}`]);
const ov=PHN.map((n,i)=>{const ss=dsteps(i),dn=ss.filter(x=>D.st[x.k]).length,skp=i===2&&D.enc==="keine";return`<div class="ovp${D.ph===i?" cur":""}"><button type="button" class="ovh" data-dph="${i}" aria-pressed="${D.ph===i}"><span>${phDone(i)?"✓ ":""}${n.replace("phase","phase").toUpperCase()}</span><small>${skp?"entfällt":ss.length?dn+"/"+ss.length:""}</small></button>${skp?'<div class="ovs mute">Keine Begegnung: entfällt</div>':ss.map(x=>`<label class="ovs${D.st[x.k]?" done":""}"><input type="checkbox" data-dchk="${x.k}"${D.st[x.k]?" checked":""}><span>${esc(x.t)}</span></label>`).join("")}</div>`}).join("");
$("#dayroot").innerHTML=`<div class="dgrid"><div class="dmain"><div class="pills" role="group" aria-label="Phasen">${pills}</div><div class="ovw dcard" role="group" aria-label="Phasenübersicht"><h2>Phasentracker</h2>${ov}</div>
<div class="dcard"><h2>Tag ${D.d}: ${PHN[D.ph]}</h2>${D.d>=12?`<div class="warn">${D.d>12?"Tag 12 ist vorbei: Wurde die Gildenquest nicht abgeschlossen, ist sie gescheitert.":"Letzter Tag: Die Gildenquest muss heute abgeschlossen werden."}</div>`:""}${sk?'<p class="mute">Keine Begegnung gestartet: Diese Phase wird übersprungen.</p>':""}${steps}
<div class="bar" style="margin-top:12px">${D.ph>0?'<button class="dbtn" data-dact="prev">← Zurück</button>':""}${last?'<button class="dbtn p" data-dact="nextday">Tag abschließen: Nächster Tag</button>':'<button class="dbtn p" data-dact="next">Weiter zu '+PHN[D.ph+1]+' →</button>'}</div></div>${mapCard()}</div>
<aside class="dside"><div class="dcard"><h2>Spielstand</h2><div class="kv">
<label>Tag</label><span class="cnt"><button class="dbtn" data-dact="d-">−</button><b>${D.d}</b><button class="dbtn" data-dact="d+">+</button></span>
<label for="dp">Provinz</label>${dsel("prov",[["","– keine –"],...pr],D.prov)}
<label>Wetter</label>${dsel("wet",[["Sonne","Sonne"],["Regen","Regen"],["Hochwasser","Hochwasser"]],D.wet)}
<label>Schwierigkeit</label>${dsel("dif",[["Lehrling","Lehrling"],["Adept","Adept"],["Experte","Experte"]],D.dif)}
<label>Spieler</label><input type="number" min="1" max="4" value="${D.n}" data-dnum="n" style="width:70px">
<label>EP-Zähler</label><span class="cnt"><button class="dbtn" data-dact="ep-">−</button><b>${D.ep}</b><button class="dbtn" data-dact="ep+">+</button></span></div>
<p class="mute" style="margin:10px 0 0">Die Provinz stellt zugleich den Provinzfilter für neue Gegner im Simulator ein.</p></div>
${regCard()}<div class="dcard"><h2>Gegnerstapel</h2><p style="margin:0 0 4px">Gesamtstufe (KS) = EP-Zähler × Spieler = <b>${ks}</b></p><p class="mute" style="margin:0">Zusammensetzung: ${ksRez(ks)}. Du ziehst immer den Gegner mit der größten Stufe, die höchstens der übrigen KS entspricht (Anleitung S. 54f).</p></div>
<div class="dcard pconly"><button class="dbtn" data-dact="sim">Zum Schlacht-Simulator →</button> <button class="dbtn" data-dact="reset">Neue Kampagne</button></div></aside></div>`}
function showView(v){["day","bat","sim","adv","chr"].forEach(x=>{$("#view-"+x).hidden=v!==x;$("#tb-"+x).setAttribute("aria-pressed",v===x)});try{localStorage.setItem("tes-view",v)}catch(e){}if(v==="sim")render();else if(v==="bat")brender();else if(v==="adv"){if(typeof arender==="function")arender()}else if(v==="chr"){if(typeof crender==="function")crender()}else rday()}
const nextDay=()=>{DAY.started=true;DAY.ph=0;DAY.st={};DAY.enc="";DAY.res="";DAY.skipRest=false;DAY.rew=2};
document.addEventListener("click",e=>{
const tb=e.target.closest(".tabb");if(tb){showView({"tb-day":"day","tb-bat":"bat","tb-sim":"sim","tb-adv":"adv","tb-chr":"chr"}[tb.id]);return}
const ph=e.target.closest("[data-dph]");if(ph){DAY.ph=+ph.dataset.dph;dsave();rday();return}
const a=e.target.closest("[data-dact]");if(!a)return;const k=a.dataset.dact;
if(k==="sim"){showView("sim");return}
if(k==="bat"){showView("bat");return}
if(k==="adv"){const id=+a.dataset.id;if(id&&typeof ADV!=="undefined"&&ADV.list.some(x=>x.id===id)){ADV.sel=id;asave()}showView("adv");window.scrollTo(0,0);return}
if(k==="next"){DAY.ph=Math.min(4,DAY.ph+1);if(DAY.ph===2&&DAY.enc==="keine")DAY.ph=3}
else if(k==="prev"){DAY.ph=Math.max(0,DAY.ph-1);if(DAY.ph===2&&DAY.enc==="keine")DAY.ph=1}
else if(k==="nextday")nextDay();
else if(k==="d-"){DAY.d=Math.max(1,DAY.d-1)}else if(k==="d+"){DAY.d=Math.min(13,DAY.d+1)}
else if(k==="ep+")DAY.ep++;else if(k==="ep-")DAY.ep=Math.max(0,DAY.ep-1);
else if(k==="epadd"){DAY.ep+=Math.max(0,DAY.rew|0)}
else if(k==="reset"){uiModal({title:"Tagesablauf zurücksetzen",msg:"Tagesablauf auf Tag 1 zurücksetzen? Der Schlacht-Simulator bleibt unverändert.",ok:"Zurücksetzen"}).then(r=>{if(!r)return;const pv=DAY.prov,dif=DAY.dif,n=DAY.n;DAY={d:1,started:false,ph:0,st:{m1:true},prov:pv,wet:"Sonne",dif,n,ep:0,enc:"",res:"",rew:2,skipRest:false};dsave();rday()});return}
dsave();rday()});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset;if(!d)return;
if(d.dchk!==undefined){if(d.dchk==="skipRest")DAY.skipRest=t.checked;else{if(d.dchk==="m1"&&DAY.started&&!!DAY.st.m1!==t.checked)DAY.d=Math.max(1,Math.min(13,DAY.d+(t.checked?1:-1)));DAY.st[d.dchk]=t.checked}dsave();rday()}
else if(d.dsel!==undefined){DAY[d.dsel]=t.value;if(d.dsel==="prov"){S.pfs=t.value?[t.value]:[];S.pf="";save();render()}dsave();rday()}
else if(d.dnum!==undefined){DAY[d.dnum]=Math.max(0,parseInt(t.value)||0);if(d.dnum==="n")DAY.n=Math.min(4,Math.max(1,DAY.n));dsave();rday()}});

