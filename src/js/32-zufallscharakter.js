/* Zufallscharakter: vier Schritte mit Karten zur Auswahl (Volk, Fertigkeitslinie, Klasse, Name) */
function randChar(){
if(document.body.classList.contains("phone"))return;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuf(a).slice(0,n);
const one=a=>a[Math.floor(Math.random()*a.length)];
const portsOf=v=>PORT.filter(p=>p.v===v);
const dots=n=>`<div class="rsteps" aria-label="Schritt ${n} von 4">${[1,2,3,4].map(i=>`<i class="${i<n?"d":i===n?"c":""}"></i>`).join("")}</div>`;
const STAT=[["Leben","❤"],["Ausdauer","⚡"],["Magicka","✦"],["Kampf","⚔"],["Erholung","↻"]];
const chips=v=>VOLK[v]?`<span class="rchips">${VOLK[v].map((x,i)=>`<span class="rchip" title="${STAT[i][0]}"><b>${STAT[i][1]}</b>${x}</span>`).join("")}</span>`:"";
const grid=(cards,delay)=>`<div class="rgrid">${cards.map((c,i)=>`<label class="rcard ${c.cls||""}" style="--i:${i};${c.sty||""}"><input type="radio" name="rp" value="${uesc(c.v)}"${i===0?" checked":""}>${c.body}<span class="rok" aria-hidden="true">✓</span></label>`).join("")}</div>`;
const step=(n,title,intro,make)=>{let cards=make();return uiModal({title,ok:"Weiter",html:`${dots(n)}<p class="mute">${intro}</p><div class="rarea">${grid(cards)}</div><div class="hrow"><button type="button" class="dbtn" data-rr="1">🎲 Neu würfeln</button></div>`,
 setup:f=>{f.closest(".ubox").classList.add("rwide");f.querySelector("[data-rr]").addEventListener("click",()=>{cards=make();f.querySelector(".rarea").innerHTML=grid(cards)})},
 collect:f=>{const c=f.querySelector("input:checked");if(!c)return null;const i=[...f.querySelectorAll(".rcard input")].indexOf(c);return{v:c.value,x:cards[i].x}}})};
const volCards=()=>pick(Object.keys(VOLK),3).map(k=>{const ps=portsOf(k),p=ps.length?one(ps):null;return{v:k,x:p?p.id:"",cls:"rvolk",body:`<span class="rimg">${p?`<img src="${p.s}" alt="">`:`<span class="rnopic">${uesc(k[0])}</span>`}</span><span class="rtxt"><b>${uesc(k)}</b>${chips(k)}</span>`}});
const pool=v=>(VOLKLINIEN[v]&&VOLKLINIEN[v].length)?VOLKLINIEN[v]:Object.keys(SK);
const linCards=v=>()=>pick(pool(v),3).map(k=>{const s=SK[k]||{},c=s.col||["#777","#555","#bbb"];return{v:k,cls:"rlin",sty:`--c0:${c[0]};--c1:${c[1]};--c2:${c[2]};--fg:${s.dark?"#241d08":"#fff"}`,body:`<span class="remb">${s.emb?`<img src="${s.emb}" alt="">`:""}</span><span class="rtxt"><b>${uesc(k)}</b><small>${uesc(s.attr||"")}</small></span>`}});
const klaCards=()=>pick(KLASSEN,3).map(k=>({v:k.n,cls:"rkla",body:`<span class="rtxt"><b>${uesc(k.n)}</b><small>${uesc(k.d||"")}</small></span>`}));
return step(1,"Zufallscharakter: Volk","Drei Völker stehen zur Wahl. Das Volk bestimmt die Grundwerte.",volCards).then(R1=>{if(!R1)return;const volk=R1.v;let bildIdx=Math.max(0,portsOf(volk).findIndex(p=>p.id===R1.x));
 const hatV=VOLKLINIEN[volk]&&VOLKLINIEN[volk].length;
 return step(2,"Zufallscharakter: Fertigkeitslinie",hatV?`Drei Startlinien des Volkes ${uesc(volk)}. Du wählst eine.`:`Für ${uesc(volk)} sind noch keine Startlinien hinterlegt, die Vorschläge kommen aus allen Linien.`,linCards(volk)).then(R2=>{if(!R2)return;const line=R2.v;
  const kl=KLASSEN.length?step(3,"Zufallscharakter: Klasse","Drei Klassen stehen zur Wahl.",klaCards).then(r=>r?r.v:null):uiModal({title:"Zufallscharakter: Klasse",ok:"Weiter",html:`${dots(3)}<p class="mute">Es sind noch keine Klassen hinterlegt. Trage die Klasse von Hand ein oder lass das Feld leer.</p><label>Klasse<input data-f="k"></label>`,collect:f=>f.querySelector("input").value.trim()});
  return kl.then(kv=>{if(kv===null||kv===undefined)return;
   const ps=portsOf(volk),gen=(g)=>{const L=NAMEN[volk];if(!L)return"Charakter";const a=g==="m"?L.m:g==="w"?L.w:L.m.concat(L.w);return one(a)};
   const sk=SK[line]||{},c=sk.col||["#777","#555","#bbb"];
   return uiModal({title:"Zufallscharakter: Name",ok:"Charakter anlegen",html:`${dots(4)}<div class="rfinal"><div class="rimg big"><img data-fimg alt="">${ps.length>1?`<button type="button" class="dbtn" data-pic="1">Andere Illustration</button>`:""}</div><div class="rside"><h3 style="margin:0">${uesc(volk)}${kv?" · "+uesc(kv):""}</h3>${chips(volk)}<p class="mute" style="margin:6px 0">Startlinie: <b>${uesc(line)}</b></p><label>Name<input data-f="n" value=""></label><label>Geschlecht für die Namensliste<select data-f="g"><option value="">egal</option><option value="m">männlich</option><option value="w">weiblich</option></select></label><button type="button" class="dbtn" data-nm="1">🎲 Zufälliger Name</button></div></div>`,
    setup:f=>{f.closest(".ubox").classList.add("rwide");const inp=f.querySelector('[data-f="n"]'),img=f.querySelector("[data-fimg]"),sel=f.querySelector('[data-f="g"]'),show=()=>{img.src=ps[bildIdx]?ps[bildIdx].s:""};
     const nm=()=>{inp.value=gen(sel.value);inp.classList.remove("rpop");void inp.offsetWidth;inp.classList.add("rpop")};
     show();nm();
     f.addEventListener("click",e=>{if(e.target.closest("[data-nm]"))nm();else if(e.target.closest("[data-pic]")){bildIdx=(bildIdx+1)%ps.length;show()}})},
    collect:f=>f.querySelector('[data-f="n"]').value.trim()}).then(nm=>{if(nm===null||nm===undefined)return;
    const ch=libNew({volk,klasse:kv,lines:[{n:line,w:""}],bild:ps[bildIdx]?ps[bildIdx].id:"",name:nm||undefined});LIB.sel=ch.id;lsave();crender()})})})})}
