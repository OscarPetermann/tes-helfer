const SZ=26,X=(q,r)=>SZ*1.5*q,Y=(q,r)=>SZ*Math.sqrt(3)*(r+q/2);
function vbox(){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;(S.hex.length?S.hex:["0,0"]).forEach(k=>{const[q,r]=kq(k);x0=Math.min(x0,X(q,r));x1=Math.max(x1,X(q,r));y0=Math.min(y0,Y(q,r));y1=Math.max(y1,Y(q,r))});const m=SZ*3;return`${x0-m} ${y0-m} ${x1-x0+2*m} ${y1-y0+2*m}`}
function at(e){const sv=$("#map"),pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const c=pt.matrixTransform(sv.getScreenCTM().inverse()),q0=(2/3)*c.x/SZ,r0=(-c.x/3+Math.sqrt(3)/3*c.y)/SZ,x=q0,z=r0,y=-x-z;let rx=Math.round(x),ry=Math.round(y),rz=Math.round(z);const dx=Math.abs(rx-x),dy=Math.abs(ry-y),dz=Math.abs(rz-z);if(dx>dy&&dx>dz)rx=-ry-rz;else if(dy>dz)ry=-rx-rz;else rz=-rx-ry;return{q:rx,r:rz}}
const lvlColor=l=>l>20?"var(--lq)":l>=20?"var(--l20)":l>=10?"var(--l10)":l>=5?"var(--l5)":"var(--l1)";
const stOf=id=>{const m=marks.find(x=>x.e===id);return m?(m.stay?"stay":"moved"):(sim&&sim.q.includes(id)?"wait":"")};
const sring=(u,cx,cy)=>{if(u.t!=="e")return"";const s=stOf(u.id);if(!s)return"";const c=s==="stay"?"var(--ok)":s==="moved"?"var(--mv)":"var(--mute)";return`<circle cx="${cx}" cy="${cy}" r="${SZ*.88}" fill="none" style="stroke:${c}" stroke-width="5"${s==="wait"?' stroke-dasharray="4 4"':""} pointer-events="none"/>`};
function render(){
btn();{const u=$("#ustep");u.disabled=!hist.length;u.textContent="Letzten Gegner zurück"+(hist.length?" ("+hist.length+")":"")}
const pts=(q,r)=>[0,1,2,3,4,5].map(i=>{const a=Math.PI/180*(60*i);return(X(q,r)+SZ*Math.cos(a)).toFixed(1)+","+(Y(q,r)+SZ*Math.sin(a)).toFixed(1)}).join(" ");
$("#map").setAttribute("viewBox",drag?drag.vb:vbox());
const cs=sim&&sim.pend?sim.pend.fin:[];
let h=S.mats.map((m,i)=>cells(m).map(k=>{const[q,r]=kq(k);return`<polygon data-k="${k}" points="${pts(q,r)}" class="h ${cs.includes(k)?"c":S.obs.includes(k)?"o":"m"+i%3}${S.selMat===m.id&&!cs.includes(k)?" ms":""}"/>`}).join("")).join("");
const U=id=>S.u.find(x=>x.id===id),cx=u=>X(u.q,u.r),cy=u=>Y(u.q,u.r),pill=(x,y,s,c)=>{const w=s.length*7.2+14;return`<g><rect x="${x-w/2}" y="${y-9}" width="${w}" height="18" rx="9" style="fill:${c}"/><text x="${x}" y="${y+4.5}">${s}</text></g>`};
let ov="",lb="";const tg=new Set(),am=new Set(),ce=new Set(sim&&sim.pickE||[]);
marks.forEach(m=>{const e=U(m.e);if(!e)return;
if(m.from&&m.from!==K(e.q,e.r)){const[fq,fr]=kq(m.from);ov+=`<line x1="${X(fq,fr)}" y1="${Y(fq,fr)}" x2="${cx(e)}" y2="${cy(e)}" style="stroke:var(--en)" stroke-width="3" stroke-dasharray="6 5" opacity=".6"/><circle cx="${X(fq,fr)}" cy="${Y(fq,fr)}" r="${SZ*.35}" fill="none" style="stroke:var(--en)" stroke-width="2" opacity=".6"/>`}
[...m.t,...m.amb].forEach(id=>{const a=U(id);if(!a)return;const f=m.amb.includes(id);(f?am:tg).add(id);const dx=cx(a)-cx(e),dy=cy(a)-cy(e),L=Math.hypot(dx,dy)||1;ov+=`<line x1="${cx(e)+dx/L*SZ*.7}" y1="${cy(e)+dy/L*SZ*.7}" x2="${cx(a)-dx/L*SZ*1.05}" y2="${cy(a)-dy/L*SZ*1.05}" style="stroke:var(--en)" stroke-width="4"${f?' stroke-dasharray="3 5"':""} marker-end="url(#ar)"/>`});
lb+=m.stay?pill(cx(e),cy(e)+SZ*1.1,"bleibt stehen","#2a7a3b"):pill(cx(e),cy(e)+SZ*1.1,"bewegt","#c2410c")});
let pv="",pvi="";const se=S.u.find(x=>x.id===S.sel&&x.t==="e");
if(se&&!(sim&&sim.pend)){const pl=plan(se),poly=(k,c)=>{const[q,r]=kq(k);return`<polygon points="${pts(q,r)}" class="${c}"/>`};
if(pl.k==="lnone")pvi=`Vorschau ${se.name}: Beutefeld-Modus, aber kein Beutefeld gesetzt. Er bleibt stehen.`;
else if(pl.k==="lstay")pvi=`Vorschau ${se.name}: Beutefeld-Modus. Er bleibt stehen: `+(pl.why==="on"?"er steht schon auf einem Beutefeld.":"kein freies Beutefeld erreichbar oder kein Feld bringt ihn näher.");
else if(pl.k==="stay"){const g=tgt(se);g.cut.forEach(a=>tg.add(a.id));g.amb.forEach(a=>am.add(a.id));pvi=`Vorschau ${se.name}: Er muss sich nicht bewegen, ein Abenteurer ist schon in Reichweite. Ziel: ${(g.cut.length?g.cut:g.amb).map(a=>a.name).join(", ")}${g.cut.length?"":" (Gruppe wählt)"}.`}
else if(pl.k==="none")pvi=`Vorschau ${se.name}: Keine Abenteurer auf der Karte.`;
else{const ends=pl.ends,rg=[...bfs(se).d].filter(([k,n])=>n>=1&&n<=2).map(x=>x[0]);
pv=rg.map(k=>poly(k,"pr")).join("");
ends.forEach(en=>{const ph=pathKeys(en,pl.p);ph.forEach((k,i)=>pv+=poly(k,i===ph.length-1?"pv pve":"pv"))});
pl.fin.forEach(tk=>{if(!ends.includes(tk))pv+=poly(tk,"pvt")});
const n=ends.length?pathKeys(ends[0],pl.p).length:0;
pvi=`Vorschau ${se.name} (bei aktueller Stellung; Gegner mit höherer Stufe ziehen vorher, bei gleicher Stufe wählst du die Reihenfolge): `+(n?`Er zieht ${n} Feld${n===1?"":"er"} auf ${ends.length>1?"eines von "+ends.length+" gleichwertigen Feldern ("+ends.join(" / ")+"), die Gruppe wählt":ends[0]}.`:"Er kann sich nicht bewegen.")+(pl.k==="go"?(pl.loot?` Beutefeld-Modus: Ziel ist das nächste Beutefeld ${pl.fin.join(" bzw. ")}.`:` Zielfeld zum Anzielen: ${pl.fin.join(" bzw. ")}.`):` Kein Zielfeld erreichbar, er geht auf ${pl.t.name} zu.`)+` Hellgelb: alle ${rg.length} Felder, die er in höchstens 2 Schritten erreichen kann. Kräftig gelb: mögliche Endfelder nach der Regel.`}}
ov=pv+ov;$("#pvi").textContent=pvi;
[...tg,...am].forEach(id=>{const a=U(id);if(a)lb+=pill(cx(a),cy(a)-SZ*1.1,tg.has(id)?"Ziel":"Ziel?","#9a5b00")});
h+=S.loot.filter(k=>S.hex.includes(k)).map(k=>{const[q,r]=kq(k);return`<polygon points="${pts(q,r)}" class="lo"/><text x="${X(q,r)}" y="${Y(q,r)+SZ*.62}" style="fill:#7a5600;font-size:15px;font-weight:700;pointer-events:none">★</text>`}).join("");
h+=S.u.map(u=>`<g data-u="${u.id}">${sring(u,cx(u),cy(u))}${ce.has(u.id)?`<circle cx="${cx(u)}" cy="${cy(u)}" r="${SZ*.95}" fill="none" style="stroke:var(--cand)" stroke-width="5" stroke-dasharray="6 4" pointer-events="none"/>`:""}${tg.has(u.id)||am.has(u.id)?`<circle cx="${cx(u)}" cy="${cy(u)}" r="${SZ*.92}" fill="none" stroke="#e3a008" stroke-width="5"${am.has(u.id)?' stroke-dasharray="4 4"':""} pointer-events="none"/>`:""}<circle class="u${S.sel===u.id?" s":""}" cx="${X(u.q,u.r)}" cy="${Y(u.q,u.r)}" r="${SZ*.62}" fill="${u.t==="a"?"var(--adv)":lvlColor(u.lvl)}"/><text x="${X(u.q,u.r)}" y="${Y(u.q,u.r)+4}">${u.name.slice(0,4)}</text></g>`).join("");
h+=`<g class="ov">${ov}${lb}</g>`;
$("#ord").innerHTML=sim&&sim.pickE?`<div class="sk"><h3>Gleiche Stufe: Wer zieht zuerst?</h3><p class="st">Diese Gegner haben dieselbe Stufe. Du entscheidest die Reihenfolge. Tippe auf einen Gegner oder auf seine Zeile in der Tabelle.</p><div class="bar">${sim.pickE.map(id=>{const e=S.u.find(u=>u.id===id);return e?`<button class="catb p" data-ord="${id}">${esc(e.name)}${e.ty?" · "+esc(e.ty):""} (Stufe ${e.lvl}) zieht zuerst</button>`:""}).join("")}</div></div>`:"";
$("#map").innerHTML='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--en)"/></marker></defs>'+h;
const sm=S.mats.find(m=>m.id===S.selMat);
$("#mats").innerHTML='<span class="mute">Matte hinzufügen:</span>'+Object.entries(SH).map(([k,m])=>{const n=S.mats.filter(x=>x.t===k).length;return`<button data-add="${k}"${n>=LIM[k]?" disabled":""}>${m[0]} ${n}/${LIM[k]}</button>`}).join("")+(sm?'<button data-rot="1">Matte drehen</button><button data-rmm="1">Matte entfernen</button>':"");
$("#tools").innerHTML=TOOLS.map(t=>`<button data-t="${t[0]}" aria-pressed="${S.tool===t[0]}">${t[1]}</button>`).join("")+`<span class="mute" style="margin-left:10px">Gegnerbewegung:</span><button data-lm aria-pressed="${S.lm==="loot"}"${sim?" disabled":""}>${S.lm==="loot"?"zu Beutefeldern":"nach Regeln"}</button>`+(S.tool==="e"?tplBar():"");
const u=S.u.find(v=>v.id===S.sel);
$("#ed").innerHTML=u?`<div class="ed"><label>Name<input data-f="name" value="${esc(u.name)}"></label>`+(u.t==="a"?`<label>LP<input type="number" data-f="lp" value="${u.lp}"></label>`:`<label>Gegnertyp<select data-ty="1" style="width:190px"><option value="">– eigene Werte –</option>${CAT.slice().sort(byLvl).map(c=>`<option value="${esc(c.n)}"${u.ty===c.n?" selected":""}>${lbl(c)}</option>`).join("")}</select></label><label>Stufe<input type="number" data-f="lvl" value="${u.lvl}"></label><label>LP<input type="number" data-f="hp" value="${u.hp||0}"></label><label>Kampf<input type="number" data-f="atk" value="${u.atk||0}"></label><label>Verteidigung<input type="number" data-f="def" value="${u.def||0}"></label><label>Reichweite<input type="number" min="0" data-f="rng" value="${u.rng}"></label><label>Max. Ziele<input type="number" min="1" data-f="maxT" value="${u.maxT}"></label><label>Fertigkeiten<input data-f="sk" value="${esc(u.sk||"")}" style="width:190px"></label><label>Priorität<select data-f="prio"><option value="max"${u.prio==="max"?" selected":""}>meiste LP</option><option value="min"${u.prio==="min"?" selected":""}>wenigste LP</option><option value="none"${u.prio==="none"?" selected":""}>keine (Gruppe wählt)</option></select></label>`)+`${u.t==="e"?'<button class="catb" data-save="1">In den Katalog speichern</button>':""}<button data-del="1">Entfernen</button></div>`:"";
const es=S.u.filter(x=>x.t==="e").sort((a,b)=>b.lvl-a.lvl),st=e=>{const m=marks.find(x=>x.e===e.id);if(!m)return sim&&sim.q.includes(e.id)?"wartet":"–";const n=m.t.map(i=>(U(i)||{}).name).filter(Boolean).join(", ");return(m.stay?'<span class="ok">bleibt stehen</span>':'<span class="mv">bewegt</span>')+(n?" → "+esc(n):"")+(m.amb.length?" (?)":"")};
$("#gt").innerHTML=es.length?`<table><thead><tr>${["Rang","Name","Stufe","LP","Kampf","Vert.","Reichw.","Ziele","Priorität","Feld","Status","Fertigkeiten"].map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${es.map((e,i)=>`<tr data-row="${e.id}" class="${S.sel===e.id?"sel":""}"><td>${es.findIndex(z=>z.lvl===e.lvl)+1}</td><td style="text-align:left">${esc(e.name)}${e.ty?" · "+esc(e.ty):""}${e.kind?" ("+esc(e.kind)+")":""}${e.prov?" · "+esc(e.prov):""}</td><td><i class="dot" style="background:${lvlColor(e.lvl)}"></i>${e.lvl}</td><td>${e.hp||"–"}</td><td>${e.atk||"–"}</td><td>${e.def||"–"}</td><td>${e.rng}</td><td>${e.maxT>=99?"alle":e.maxT}</td><td>${PN[e.prio]||"–"}</td><td>${K(e.q,e.r)}</td><td>${st(e)}</td><td style="text-align:left">${esc(e.sk||"–")}</td></tr>`).join("")}</tbody></table>`:'<p class="mute" style="padding:10px;margin:0">Noch keine Gegner auf der Karte.</p>';
rsk();
{const a=document.activeElement;if(!skipCat&&!(a&&a.dataset&&a.dataset.ci!==undefined))rcat()}
}
$("#map").addEventListener("pointerdown",e=>{
if(S.tool!=="sel"||(sim&&sim.pend))return;
const g=e.target.closest("[data-u]"),p=e.target.closest("polygon");if(!g&&!p)return;
e.preventDefault();const bs0={h0:at(e),snap:JSON.stringify({mats:S.mats,u:S.u,obs:S.obs,loot:S.loot}),vb:vbox()};
if(g){S.sel=+g.dataset.u;S.selMat=null;drag={...bs0,t:"u",id:S.sel}}
else{const m=S.mats.find(m=>cells(m).includes(p.dataset.k));S.selMat=m?m.id:null;S.sel=null;drag=m?{...bs0,t:"m",id:m.id,o:{q:m.q,r:m.r,rot:m.rot}}:null}
render()});
window.addEventListener("pointermove",e=>{if(!drag)return;
const h=at(e),dq=h.q-drag.h0.q,dr=h.r-drag.h0.r,s=JSON.parse(drag.snap);if((dq||dr)&&!drag.ed){drag.ed=1;edited()}S.mats=s.mats;S.u=s.u;S.obs=s.obs;S.loot=s.loot;refresh();
if(drag.t==="m"){const m=S.mats.find(x=>x.id===drag.id);setMat(m,drag.o.q+dq,drag.o.r+dr,m.rot)}
else{const u=S.u.find(x=>x.id===drag.id),nk=K(u.q+dq,u.r+dr);if(free(nk)){u.q+=dq;u.r+=dr}}
render()});
const sweepA=u=>{if(u&&u.t==="a"){const k=K(u.q,u.r);if(S.loot.includes(k)){S.loot=S.loot.filter(x=>x!==k);const t=$("#log");if(t)t.textContent+=(t.textContent?"\n":"")+`${u.name} erreicht das Beutefeld ${k} und zerstört es.`}}};
window.addEventListener("pointerup",()=>{if(drag){if(drag.t==="u")sweepA(S.u.find(x=>x.id===drag.id));drag=null;save();render()}});
