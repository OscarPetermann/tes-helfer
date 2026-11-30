const rotc=(c,n)=>{let[q,r]=c;for(let i=0;i<n;i++)[q,r]=[-r,q+r];return[q,r]};
const cells=m=>SH[m.t][1].map(c=>{const[q,r]=rotc(c,m.rot);return K(q+m.q,r+m.r)});
const refresh=()=>{S.hex=[...new Set(S.mats.flatMap(cells))]};refresh();
const overlap=m=>cells(m).some(k=>S.mats.some(o=>o.id!==m.id&&cells(o).includes(k)));
function setMat(m,q,r,rot){const old=cells(m),o={q:m.q,r:m.r,rot:m.rot};m.q=q;m.r=r;m.rot=rot;if(overlap(m)){Object.assign(m,o);return false}
const nw=cells(m),mp=new Map(old.map((k,i)=>[k,nw[i]]));S.u.forEach(u=>{const n=mp.get(K(u.q,u.r));if(n)[u.q,u.r]=kq(n)});S.obs=S.obs.map(k=>mp.get(k)||k);S.loot=S.loot.map(k=>mp.get(k)||k);refresh();return true}
function addMat(t){const m={id:++S.mn,t,q:0,r:0,rot:0};for(let R=0;R<=16;R++){const c=ring(R).map(kq).filter(([q,r])=>Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))===R);for(const[q,r]of c){m.q=q;m.r=r;if(!overlap(m)){S.mats.push(m);S.selMat=m.id;S.sel=null;refresh();return}}}}
if(fresh){addMat("me");S.selMat=null}
const occ=k=>S.u.some(u=>K(u.q,u.r)===k),free=k=>S.hex.includes(k)&&!S.obs.includes(k)&&!occ(k);
const TOOLS=[["sel","Wählen"],["obs","Hindernis"],["loot","Beutefeld"],["a","Abenteurer"],["e","Gegner"]];
const edited=()=>{marks=[];base=null;hist=[]};
const btn=()=>{$("#go").textContent=sim?(sim.pickE?"Erst Gegner wählen":"Nächster Gegner"):"Gegnerzug starten (Runde "+(rounds+1)+")"};
const log=t=>{$("#log").textContent+=(t?"\n":"")+t},logSet=t=>$("#log").textContent=t;
function bfs(s){const d=new Map([[K(s.q,s.r),0]]),p=new Map(),Q=[[s.q,s.r]];while(Q.length){const[q,r]=Q.shift(),n=d.get(K(q,r));for(const[a,b]of D){const k=K(q+a,r+b);if(!d.has(k)&&free(k)){d.set(k,n+1);p.set(k,K(q,r));Q.push([q+a,r+b])}}}return{d,p}}
const advs=()=>S.u.filter(u=>u.t==="a");
const byPrio=e=>e.prio==="none"?()=>0:(x,y)=>e.prio==="max"?y.lp-x.lp:x.lp-y.lp;
let DCs="",DC=new Map(),HS=new Set(),MM=new Map(),ADJ=new Map();
function sync(){const s=S.mats.map(m=>m.t+m.q+","+m.r+","+m.rot).join("|")+"#"+S.obs.join(";");if(s===DCs)return;DCs=s;DC=new Map();HS=new Set(S.hex);MM=new Map();ADJ=new Map();
S.mats.forEach(m=>{ADJ.set(m.id,new Set());cells(m).forEach(k=>MM.set(k,m.id))});
for(const[k,id]of MM){const[q,r]=kq(k);for(const[a,b]of D){const o=MM.get(K(q+a,r+b));if(o!==undefined&&o!==id)ADJ.get(id).add(o)}}}
function dmap(k){sync();if(!DC.has(k)){const d=new Map([[k,0]]),Q=[k];while(Q.length){const c=Q.shift(),n=d.get(c),[q,r]=kq(c);for(const[a,b]of D){const kk=K(q+a,r+b);if(!d.has(kk)&&HS.has(kk)&&!S.obs.includes(kk)){d.set(kk,n+1);Q.push(kk)}}}DC.set(k,d)}return DC.get(k)}
const pd=(a,b)=>{const v=dmap(K(b.q,b.r)).get(K(a.q,a.r));return v===undefined?1e6+dist(a,b):v};
function sight(k1,k2){sync();const a=MM.get(k1),b=MM.get(k2);return a!==undefined&&b!==undefined&&(a===b||ADJ.get(a).has(b))}
const inRange=(h,e)=>{const hk=K(h.q,h.r);return advs().filter(a=>{const ak=K(a.q,a.r),v=dmap(ak).get(hk);return v!==undefined&&v<=e.rng&&sight(hk,ak)})};
function tgt(e){const t=inRange(e,e).sort(byPrio(e));if(e.prio==="none"){const o=t.length>e.maxT;return{t,cut:o?[]:t,amb:o?t:[]}}const cut=t.slice(0,e.maxT),amb=t.length>e.maxT&&t[e.maxT-1].lp===t[e.maxT].lp?t.slice(e.maxT).filter(x=>x.lp===t[e.maxT-1].lp):[];return{t,cut,amb}}
function aim(e,pre){const g=tgt(e);if(!g.t.length)return"";if(!g.cut.length)return`${pre}Gruppe wählt unter ${g.amb.map(a=>a.name).join(", ")}`;return`${pre}${g.cut.map(a=>a.name).join(", ")}${g.amb.length?" (gleiche Priorität: Gruppe wählt die Ziele)":""}`}
function mark(e,stay,from){const g=tgt(e);marks=marks.filter(m=>m.e!==e.id);marks.push({e:e.id,stay,from,t:g.cut.map(a=>a.id),amb:g.amb.map(a=>a.id)})}
function walk(e,tk,p){const path=[];let c=tk;while(p.has(c)){path.unshift(c);c=p.get(c)}const st=path.slice(0,2);if(st.length)[e.q,e.r]=kq(st[st.length-1]);return st.length}
function distTo(tk,self){const d=new Map([[tk,0]]),Q=[tk];while(Q.length){const c=Q.shift(),n=d.get(c),[q,r]=kq(c);for(const[a,b]of D){const k=K(q+a,r+b);if(!d.has(k)&&(free(k)||k===self)){d.set(k,n+1);Q.push(k)}}}return d}
function endsFor(e,tk,d,mx=2){const total=d.get(tk),step=Math.min(mx,total),dt=distTo(tk,K(e.q,e.r));return[...d].filter(([k,n])=>n===step&&dt.get(k)===total-step).map(x=>x[0])}
function planLoot(e,mx=2,excl){const L=S.loot.filter(k=>k!==excl&&S.hex.includes(k)&&!S.obs.includes(k));
if(!L.length)return null;
const {d,p}=bfs(e);let best=1e9,fin=[];for(const k of L){const n=d.get(k);if(n>0){if(n<best){best=n;fin=[]}if(n===best)fin.push(k)}}
if(!fin.length)return{k:"lstay",why:"blocked"};
return{k:"go",loot:true,best,fin,p,ends:[...new Set(fin.flatMap(tk=>endsFor(e,tk,d,mx)))]}}
function plan(e){
if(S.lm==="loot"){const here=K(e.q,e.r),on=S.loot.includes(here),pl=planLoot(e,2,on?here:null);
if(pl){if(on)pl.destroy=here;return pl}
const r=planRules(e);if(on)r.destroy=here;return r}
return planRules(e)}
function planRules(e,mx=2){
if(inRange(e,e).length)return{k:"stay"};
const {d,p}=bfs(e),cands=[];let best=1e9;
for(const[k,n]of d){const[q,r]=kq(k);if(n>0&&inRange({q,r},e).length){if(n<best){best=n;cands.length=0}if(n===best)cands.push(k)}}
if(cands.length){
const key=c=>{const l=inRange({q:kq(c)[0],r:kq(c)[1]},e).map(a=>a.lp);return e.prio==="max"?Math.max(...l):Math.min(...l)};
const ks=cands.map(key),top=e.prio==="max"?Math.max(...ks):Math.min(...ks),fin=e.prio==="none"?cands:cands.filter((c,i)=>ks[i]===top);
return{k:"go",fin,p,ends:[...new Set(fin.flatMap(tk=>endsFor(e,tk,d,mx)))]}}
const t=advs().sort((x,y)=>pd(e,x)-pd(e,y)||byPrio(e)(x,y))[0];
if(!t)return{k:"none"};
let bk=null,bs=[1e9,1e9];for(const[k,n]of d){const[q,r]=kq(k),s=[pd({q,r},t),n];if(s[0]<bs[0]||(s[0]===bs[0]&&s[1]<bs[1])){bs=s;bk=k}}
return{k:"toward",fin:[bk],p,t,ends:d.get(bk)>0?endsFor(e,bk,d,mx):[]}}
const pathKeys=(tk,p)=>{const o=[];let c=tk;while(p.has(c)){o.unshift(c);c=p.get(c)}return o};
function turn(e){
const lab=`${e.name}${e.ty?" "+e.ty:""} (Stufe ${e.lvl})`,pl=plan(e);
if(pl.k==="lnone"){log(`${lab}: Beutefeld-Modus, aber es ist kein Beutefeld gesetzt. Er bleibt stehen.`);const a0=aim(e,"  Ziel für den Angriff: ");if(a0)log(a0);mark(e,true);return render()}
if(pl.k==="lstay"){log(`${lab} bleibt stehen: `+(pl.why==="on"?"er steht schon auf einem Beutefeld.":"kein freies Beutefeld ist erreichbar oder er kommt keinem näher."));const a0=aim(e,"  Ziel für den Angriff: ");if(a0)log(a0);mark(e,true);return render()}
if(pl.destroy){S.loot=S.loot.filter(x=>x!==pl.destroy);log(`${lab} steht auf einem Beutefeld (${pl.destroy}) und zerstört es. Danach zieht er weiter: zum nächsten Beutefeld, sonst nach den normalen Regeln.`)}
if(pl.loot)log(`${lab} zieht auf das nächste Beutefeld zu (Weg: ${pl.best} Feld${pl.best===1?"":"er"}; solange er es nicht erreicht, zählen Ziele und Regelbewegung nicht).`);
if(pl.k==="stay"){log(`${lab} muss sich NICHT bewegen, ein Abenteurer ist schon in Reichweite.`);log(aim(e,"  Ziel: "));mark(e,true);return render()}
if(pl.k==="none"){log(`${lab}: keine Abenteurer auf der Karte.`);return render()}
const q=pl.k==="toward";if(q)log(`${lab} kann kein Zielfeld erreichen und geht auf ${pl.t.name} zu.`);
if(pl.ends.length>1){sim.pend={e,fin:pl.ends,p:pl.p,q};logSet($("#log").textContent+`\n${lab}: ${pl.ends.length} gleichwertige Felder, auf die er ziehen kann. Tippe auf das gelbe Feld, zu dem er sich bewegt.`);return render()}
finish(e,pl.ends[0]||K(e.q,e.r),pl.p,lab,q)}
function finish(e,tk,p,lab,quiet,from0){const from=from0||K(e.q,e.r),n=walk(e,tk,p);
if(!quiet)log(`${lab} bewegt sich ${n} Feld${n===1?"":"er"} (${from} nach ${K(e.q,e.r)}).`);else log(`  Bewegung: ${from} nach ${K(e.q,e.r)}.`);
if(S.lm==="loot"&&!from0&&S.loot.includes(K(e.q,e.r))){const at=K(e.q,e.r);S.loot=S.loot.filter(x=>x!==at);log(`  ${e.name} erreicht das Beutefeld ${at} und zerstört es.`);
const rem=2-n;if(rem>0){const c=planLoot(e,rem)||planRules(e,rem);
if(c.k==="go"||c.k==="toward"){if(c.ends.length>1){sim.pend={e,fin:c.ends,p:c.p,q:c.k==="toward",from};logSet($("#log").textContent+`\n  Restbewegung (${rem} Feld) ${c.loot?"zum nächsten Beutefeld":"nach den normalen Regeln"}: ${c.ends.length} gleichwertige Felder. Tippe auf das gelbe Feld.`);return render()}
if(c.ends.length){log(`  Restbewegung (${rem} Feld) ${c.loot?"weiter zum nächsten Beutefeld":"nach den normalen Regeln"}.`);const f2=walk(e,c.ends[0],c.p);void f2}}
else if(c.k==="stay")log("  Restbewegung: nicht nötig, ein Abenteurer ist in Reichweite.");else if(c.k==="lstay")log("  Restbewegung: kein weiteres Beutefeld erreichbar.")}}
const a=aim(e,"  Danach Ziel: ");if(a)log(a);mark(e,false,from);render()}
function endSim(){log("\nRunde der Gegner beendet.");sim=null;rounds++;btn()}
function next(){
if(sim&&(sim.pend||sim.pickE))return;
if(!sim){const es=S.u.filter(u=>u.t==="e");if(!es.length){logSet("Setze erst mindestens einen Gegner.");return}
marks=[];snap=JSON.stringify(S);if(!base)base=snap;sim={q:es.map(e=>e.id)};logSet("Gegnerzug (hohe Stufe zuerst, bei gleicher Stufe wählst du die Reihenfolge):");btn()}
const rem=sim.q.map(id=>S.u.find(u=>u.id===id)).filter(Boolean);
if(!rem.length){endSim();save();return render()}
const top=Math.max(...rem.map(e=>e.lvl)),c=rem.filter(e=>e.lvl===top);
if(c.length>1){sim.pickE=c.map(e=>e.id);logSet($("#log").textContent+`\nStufe ${top}: ${c.length} Gegner sind gleichzeitig dran. Wähle, welcher zuerst zieht.`);btn();save();return render()}
runE(c[0].id)}
const hsnap=who=>JSON.stringify({u:S.u,marks,sim:sim?{q:sim.q,pickE:sim.pickE||null}:null,rounds,log:$("#log").textContent,snap,base,who});
function undoStep(){const h=hist.pop();if(!h){logSet("Es gibt keinen Gegnerzug zum Zurücknehmen.");return render()}
const o=JSON.parse(h);S.u=o.u;marks=o.marks;sim=o.sim?{q:o.sim.q,pickE:o.sim.pickE}:null;rounds=o.rounds;snap=o.snap;base=o.base;btn();logSet(o.log);log(`↶ Zurückgenommen: Zug von ${o.who}.`);save();render()}
function runE(id){if(!sim)return;const w=S.u.find(u=>u.id===id);hist.push(hsnap(w?w.name:"?"));if(hist.length>300)hist.shift();sim.q=sim.q.filter(x=>x!==id);sim.pickE=null;btn();const e=S.u.find(u=>u.id===id);if(e)turn(e);
if(sim&&!sim.q.length&&!sim.pend)endSim();save()}
function pick(k){const{e,fin,p,q,from}=sim.pend;if(!fin.includes(k))return;sim.pend=null;finish(e,k,p,`${e.name}${e.ty?" "+e.ty:""} (Stufe ${e.lvl})`,q||!!from,from);if(!sim.q.length){endSim();render()}save()}
