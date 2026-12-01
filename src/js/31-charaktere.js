
/* Charakter-Bibliothek (global) und Statistik */
let LIB={n:0,list:[],sel:null};
try{const x=JSON.parse(localStorage.getItem("tes-chars")||"null");if(x&&x.list)LIB=Object.assign(LIB,x)}catch(e){}
const lsave=()=>{try{localStorage.setItem("tes-chars",JSON.stringify(LIB))}catch(e){}};
function libNew(o){o=o||{};const st=(o.volk&&VOLK[o.volk])||[0,0,0,0,0];const ch={id:++LIB.n,bild:o.bild||"",name:o.name||"Charakter "+(LIB.list.length+1),spieler:o.spieler||"",volk:o.volk||"",klasse:o.klasse||"",form:o.form||"",lp:o.lp!=null?o.lp:st[0],aus:o.aus!=null?o.aus:st[1],mag:o.mag!=null?o.mag:st[2],kmp:o.kmp!=null?o.kmp:st[3],erh:o.erh!=null?o.erh:st[4],lines:o.lines||[{n:"",w:""}],ausr:o.ausr||["","","",""],ruck:o.ruck||["","","",""],notiz:o.notiz||"",brett:o.brett||null,akt:o.akt||null,erl:o.erl||null,fok:+o.fok||0,hist:[]};LIB.list.push(ch);if(LIB.sel==null)LIB.sel=ch.id;lsave();return ch}
const chCur=()=>LIB.list.find(c=>c.id===LIB.sel)||null;
function chStatMap(){const m={};try{CAMP.list.forEach(cp=>{let adv=null;if(cp.id===CAMP.cur)adv=ADV;else{const o=JSON.parse(lsg(cKey(cp.id))||"{}")||{};adv=o["tes-adv"]?JSON.parse(o["tes-adv"]):null}
if(!adv||!adv.list)return;const done=!!(adv.camp&&adv.camp.done);adv.list.forEach(x=>{if(x.cid==null)return;const e=m[x.cid]=m[x.cid]||{camp:[],done:[]};(done?e.done:e.camp).push(cp.name)})})}catch(e){}return m}
const CHST={neu:"Noch nicht gespielt",camp:"In Kampagne",done:"Abgeschlossen"};
function chStat(ch,m){m=m||chStatMap();const e=m[ch.id]||{camp:[],done:[]};if(e.camp.length)return{k:"camp",t:CHST.camp,d:e.camp.join(", ")};if(e.done.length||(ch.hist&&ch.hist.length))return{k:"done",t:CHST.done,d:e.done.join(", ")};return{k:"neu",t:CHST.neu,d:""}}
const chLock=x=>x.k==="camp"?"schon in Kampagne":"abgeschlossen";
const chChip=st=>`<span class="cstat s-${st.k}"${st.d?` title="${aesc(st.d)}"`:""}>${st.t}</span>`;
function chStats(ch){const by={};ch.hist.forEach(h=>{(by[h.cid]=by[h.cid]||[]).push(h)});let ep=0,nl=0;Object.values(by).forEach(g=>{g.sort((x,y)=>x.partie-y.partie||x.tag-y.tag);const l=g[g.length-1];ep+=l.ep||0;nl+=l.nlog||0});const last=ch.hist.slice().sort((a,b)=>a.t<b.t?1:-1)[0];return{camps:Object.keys(by).length,parts:ch.hist.length,ep,nl,last}}
const fdt=t=>{try{return new Date(t).toLocaleString("de-DE",{dateStyle:"short",timeStyle:"short"})}catch(e){return""}};
const CHX=`<div class="bar"><button data-cb="pic">Illustration wählen</button></div>`;
function chRefresh(){const a=chCur(),R=document.getElementById("chrroot"),g=R.querySelector(".cgrid"),h=R.querySelector(".hero");if(g)g.innerHTML=(()=>{const sm=chStatMap();return LIB.list.map(c=>ccard(c,c.id===LIB.sel,`data-csel="${c.id}"`,chChip(chStat(c,sm)))).join("")})()+`<button class="ccard add" data-cb="add"><span style="font-size:34px;line-height:1">+</span>Charakter</button><button class="ccard add" data-cb="rand"><span style="font-size:30px;line-height:1">🎲</span>Zufall</button>`;if(h&&a){const t=document.createElement("div");t.innerHTML=hero(a,CHX);h.replaceWith(t.firstElementChild)}}
function picDlg(o){const cur=(portOf(o)||{}).id,list=o.volk?PORT.filter(p=>p.v===o.volk):PORT;return uiModal({title:"Illustration wählen",ok:"Übernehmen",html:`<p class="mute">${o.volk?"Die vier Abbildungen der Volk-Bögen für "+aesc(o.volk)+".":"Wähle zuerst ein Volk, dann siehst du dessen Bögen. Hier alle Abbildungen."}</p><div class="pgrid">${list.map(p=>`<label class="pick"><input type="radio" name="pic" value="${p.id}"${p.id===cur?" checked":""}><img src="${p.s}" alt="${aesc(p.t)}">${aesc(p.t)}</label>`).join("")}</div>`,collect:f=>{const r=f.querySelector('input[name="pic"]:checked');return r?r.value:null}})}
function srender(){const R=document.getElementById("statroot");if(!R)return;
let h=`<div class="dcard"><h2>Statistik</h2><p class="mute">Die Statistik entsteht aus den Ständen, die du aus Kampagnen in die Charakterbögen zurückschreibst.</p></div>`;
if(!LIB.list.length){R.innerHTML=h+`<p class="mute">Noch keine Charaktere vorhanden.</p>`;return}
const a=chCur()||LIB.list[0];
const SM=chStatMap(),rows=LIB.list.map(c=>({c,s:chStats(c)}));
h+=`<div class="dcard"><h2>Statistik</h2><div class="bar"><button data-cb="csv"${LIB.list.some(c=>c.hist.length)?"":" disabled"}>Statistik als CSV</button></div><div class="tw"><table class="atab"><tr><th>Charakter</th><th>Volk / Klasse</th><th>Kampagnen</th><th>Rückschreibungen</th><th>EP ausgegeben</th><th>Verbesserungen</th><th>Status</th><th>Letzter Stand</th></tr>${rows.map(({c,s})=>`<tr><td>${aesc(c.name)}</td><td>${aesc(c.volk||"–")} / ${aesc(c.klasse||"–")}</td><td>${s.camps}</td><td>${s.parts}</td><td>${s.ep}</td><td>${s.nl}</td><td>${chStat(c,SM).t}</td><td>${s.last?`${aesc(s.last.camp)}, Partie ${s.last.partie} (${fdt(s.last.t)})`:"–"}</td></tr>`).join("")}
<tr><th>Gesamt</th><th></th><th>${new Set(LIB.list.flatMap(c=>c.hist.map(x=>x.cid))).size}</th><th>${rows.reduce((t,r)=>t+r.s.parts,0)}</th><th>${rows.reduce((t,r)=>t+r.s.ep,0)}</th><th>${rows.reduce((t,r)=>t+r.s.nl,0)}</th><th></th><th></th></tr></table></div>`;
const hist=a.hist.slice().sort((x,y)=>x.t<y.t?-1:1),mx=Math.max(1,...hist.map(x=>x.ep||0));
h+=`<h3>Verlauf: ${aesc(a.name)}</h3>`+(hist.length?`<div class="tw"><table class="atab"><tr><th>Kampagne</th><th>Partie</th><th>Tag</th><th>Klasse</th><th>LP</th><th>Aus</th><th>Mag</th><th>Kmp</th><th>Erh</th><th>EP</th><th>Verb.</th><th>Stand</th></tr>${hist.map(x=>`<tr><td>${aesc(x.camp)}</td><td>${x.partie}</td><td>${x.tag}</td><td>${aesc(x.klasse||"–")}${x.meister?" (Meister)":""}</td><td>${x.lp}</td><td>${x.aus}</td><td>${x.mag}</td><td>${x.kmp}</td><td>${x.erh}</td><td><span class="ebar" style="width:${Math.round(60*(x.ep||0)/mx)}px"></span> ${x.ep||0}</td><td>${x.nlog}</td><td>${x.fin?"abgeschlossen":"laufend"}<br><span class="mute">${fdt(x.t)}</span></td></tr>`).join("")}</table></div>`:`<p class="mute">Für diesen Charakter wurde noch kein Kampagnenstand zurückgeschrieben. Das geht im Tab „Abenteurer“ oder automatisch beim Abschließen einer Partie.</p>`)+`</div>`
h=h.replace(/(<h3>Verlauf:)/,`<label class="alb">Charakter für den Verlauf <select data-ssel>${LIB.list.map(c=>`<option value="${c.id}"${c.id===a.id?" selected":""}>${aesc(c.name)}</option>`).join("")}</select></label>$1`);
R.innerHTML=h}
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.ssel!==undefined){LIB.sel=+e.target.value;lsave();srender()}});
function crender(){const R=document.getElementById("chrroot");if(!R)return;const a=chCur();
const inp=(f,v)=>`<input data-lf="${f}" value="${aesc(v)}">`,num=(f,v,mx)=>`<input type="number" data-lf="${f}" value="${aesc(v)}" min="0" max="${mx}" style="width:5.2em">`;
let h=`<div class="dcard"><h2>Charakter-Bibliothek</h2><p class="mute">Bereite hier Charaktere unabhängig von Kampagnen vor. Beim Start einer Kampagne wählst du sie aus; den Kampagnenstand schreibst du später zurück, daraus entsteht die Statistik.</p>
<div class="cgrid">${(()=>{const sm=chStatMap();return LIB.list.map(c=>ccard(c,c.id===LIB.sel,`data-csel="${c.id}"`,chChip(chStat(c,sm)))).join("")})()}<button class="ccard add" data-cb="add"><span style="font-size:34px;line-height:1">+</span>Charakter</button><button class="ccard add" data-cb="rand"><span style="font-size:30px;line-height:1">🎲</span>Zufall</button></div>
<div class="bar"><button data-cb="exp"${LIB.list.length?"":" disabled"}>Bibliothek exportieren</button><button data-cb="imp">Bibliothek importieren</button><input type="file" id="chfile" accept=".json,application/json" hidden></div></div>`;
if(!a)h+=`<p class="mute">Noch kein Charakter angelegt. Mit „+ Charakter“ legst du den ersten an.</p>`;
else{h+=`<div class="dcard">${hero(a,`<div class="bar">${chChip(chStat(a))}<button data-cb="pic">Illustration wählen</button></div>`)}<div class="afrm"><label>Name ${inp("name",a.name)}</label><label>Spieler ${inp("spieler",a.spieler)}</label>
<label>Volk <select data-lf="volk"><option value="">–</option>${sortDe(Object.keys(VOLK)).map(v=>`<option${a.volk===v?" selected":""}>${v}</option>`).join("")}</select></label><label>Klasse <select data-lf="klasse"><option value="">–</option>${sortDe(KLASSEN.some(k=>k.n===a.klasse)||!a.klasse?KLASSEN.map(k=>k.n):KLASSEN.map(k=>k.n).concat(a.klasse)).map(n=>`<option${a.klasse===n?" selected":""}>${aesc(n)}</option>`).join("")}</select></label>
<label>Kampfform <select data-lf="form"><option value="">–</option>${FORMEN.map(v=>`<option${a.form===v?" selected":""}>${v}</option>`).join("")}</select></label></div>
<h3>Startwerte</h3><div class="afrm"><label>Leben ${num("lp",a.lp,99)}</label><label>Ausdauer ${num("aus",a.aus,6)}</label><label>Magicka ${num("mag",a.mag,6)}</label><label>Kampf ${num("kmp",a.kmp,6)}</label><label>Erholung ${num("erh",a.erh,9)}</label></div>
<p class="mute">Beim Wählen eines Volks werden dessen Startwerte vom Volk-Bogen übernommen (nur solange noch kein Kampagnenstand zurückgeschrieben wurde).</p>
${typeof brd==="function"?brd(a):""}
<h3>Startausrüstung</h3><div class="afrm">${a.ausr.map((v,i)=>`<input data-lr="ausr.${i}" value="${aesc(v)}" placeholder="Platz ${i+1}">`).join("")}</div><div class="afrm">${a.ruck.map((v,i)=>`<input data-lr="ruck.${i}" value="${aesc(v)}" placeholder="Rucksack ${i+1}">`).join("")}</div>
<label class="alb">Notizen<textarea data-lf="notiz" rows="2">${aesc(a.notiz)}</textarea></label>
<div class="bar"><button data-cb="rm">Charakter löschen</button></div></div>`}
R.innerHTML=h}
document.addEventListener("input",e=>{if(!e.target.closest("#chrroot"))return;const d=e.target.dataset,a=chCur();if(!a)return;
if(d.lf!==undefined){const f=d.lf,t=e.target;a[f]=["lp","aus","mag","kmp","erh"].includes(f)?(+t.value||0):t.value;if(f==="volk"){const pp=PORT.find(p=>p.id===a.bild);if(!pp||pp.v!==t.value)a.bild="";if(t.value&&!a.hist.length){const v=VOLK[t.value];[a.lp,a.aus,a.mag,a.kmp,a.erh]=v;if(window.brdReset)brdReset(a)}}}
else if(d.ll!==undefined){const[i,k]=d.ll.split(".");a.lines[+i][k]=e.target.value}
else if(d.lr!==undefined){const[k,i]=d.lr.split(".");a[k][+i]=e.target.value}
lsave();if(d.lf==="volk")crender();else chRefresh()});
document.addEventListener("click",e=>{if(!e.target.closest("#chrroot,#statroot"))return;const s=e.target.closest("[data-csel]");if(s){LIB.sel=+s.dataset.csel;lsave();return crender()}
const b=e.target.closest("[data-cb]");if(!b)return;const k=b.dataset.cb,a=chCur(),i=+b.dataset.i;
if(k==="rand"){randChar();return}
else if(k==="add"){const c=libNew();LIB.sel=c.id}
else if(k==="addl"&&a)a.lines.push({n:"",w:""});
else if(k==="pic"&&a){picDlg(a).then(id=>{if(id){a.bild=id;lsave();crender()}});return}
else if(k==="dl"&&a)a.lines.splice(i,1);
else if(k==="rm"&&a){uiModal({title:"Charakter löschen",msg:`„${uesc(a.name)}“ mit allen zurückgeschriebenen Ständen endgültig löschen? Abenteurer in Kampagnen bleiben dort erhalten.`,ok:"Endgültig löschen"}).then(r=>{if(!r)return;LIB.list=LIB.list.filter(x=>x!==a);LIB.sel=LIB.list[0]?LIB.list[0].id:null;lsave();crender()});return}
else if(k==="exp"){const o={format:"tes-charaktere",version:1,exportiert:new Date().toISOString(),list:LIB.list},u=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="charaktere.json";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);return}
else if(k==="imp"){document.getElementById("chfile").click();return}
else if(k==="csv"){const H=["Charakter","Volk","Klasse","Kampagne","Partie","Tag","Leben","Ausdauer","Magicka","Kampf","Erholung","EP_ausgegeben","Verbesserungen","Status","Datum"],q=v=>`"${String(v==null?"":v).replace(/"/g,'""')}"`,L=[H.join(";")];LIB.list.forEach(c=>c.hist.slice().sort((x,y)=>x.t<y.t?-1:1).forEach(x=>L.push([c.name,x.volk||c.volk,x.klasse,x.camp,x.partie,x.tag,x.lp,x.aus,x.mag,x.kmp,x.erh,x.ep,x.nlog,x.fin?"abgeschlossen":"laufend",x.t].map(q).join(";"))));
const u=URL.createObjectURL(new Blob(["﻿"+L.join("\n")],{type:"text/csv;charset=utf-8"})),l=document.createElement("a");l.href=u;l.download="charakter-statistik.csv";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);return}
lsave();crender()});
document.addEventListener("change",e=>{if(e.target.id!=="chfile")return;const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(o.format!=="tes-charaktere"||!Array.isArray(o.list))throw 0;o.list.forEach(c=>{const n=Object.assign({},c,{id:++LIB.n,hist:c.hist||[]});LIB.list.push(n);if(LIB.sel==null)LIB.sel=n.id});lsave();crender();uiModal({title:"Import",msg:`${o.list.length} Charakter(e) importiert.`,cancel:null})}catch(x){uiModal({title:"Import nicht möglich",msg:"Diese Datei ist keine gültige Charakter-Datei.",cancel:null})}};r.readAsText(f);e.target.value=""});
if(!document.getElementById("view-chr").hidden)crender();
if(!document.getElementById("view-stat").hidden)srender();
