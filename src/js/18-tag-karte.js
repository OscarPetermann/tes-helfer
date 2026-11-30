
const MAPPOS={SM:{g:[0.2385, 0.6572],z:[[0.6427, 0.229],[0.4014, 0.4973]],w:{Sonne:[0.8332, 0.9268],Regen:[0.8952, 0.9268],Hochwasser:[0.9567, 0.9268]}}};
const mapStore=()=>{try{return JSON.parse(localStorage.getItem("tes-maps")||"{}")}catch(e){return{}}};
const mapSrc=p=>mapStore()[p]||MAPDEF[p]||"";
let MKSEL=null,MKMODE=null;
const mkOf=p=>{DAY.mk=DAY.mk||{};if(!DAY.mk[p]){const d=MAPPOS[p];DAY.mk[p]=d?{g:d.g.slice(),z:d.z.map(x=>x.slice())}:{g:null,z:[]}}return DAY.mk[p]};
const ICG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c0-5 3.5-8 8.5-8s8.5 3 8.5 8z"/></svg>';
const ICZ='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L4 5v7c0 5 3.5 8.5 8 10c4.5-1.5 8-5 8-10V5z"/><path d="M9 8l6 8M15 8l-6 8" stroke="#2e2a20" stroke-width="1.8" fill="none"/></svg>';
const ICW='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2.5"/><circle cx="12" cy="12" r="3" fill="#2e2a20"/></svg>';


const SCH={x:-52,y:-31,w:1018,h:1253};
const hxC=(H,c,r)=>[H.ox+1.5*H.s*c,H.oy+Math.sqrt(3)*H.s*(r+0.5*(((c%2)+2)%2))];
const hxSnap=(p,fx,fy)=>{const H=HEXMAP[p];let b=null,bd=1e18;H.cells.forEach(([c,r])=>{const q=hxC(H,c,r),d=(q[0]-fx*1200)**2+(q[1]-fy*1200)**2;if(d<bd){bd=d;b=q}});return[+(b[0]/1200).toFixed(4),+(b[1]/1200).toFixed(4)]};
const toSc=f=>[(f[0]*1200-SCH.x)/SCH.w,(f[1]*1200-SCH.y)/SCH.h];
const fromSc=(p,cx,cy)=>hxSnap(p,(SCH.x+cx*SCH.w)/1200,(SCH.y+cy*SCH.h)/1200);
const HXTN={c:"Städte",p:"Friedliche Orte",k:"Konfliktreiche Orte"};
const hexLeg=p=>{const L=HEXMAP[p].locs.map(l=>({l}));let h=`<div class="hleg">`;["c","p","k"].forEach(t=>{h+=`<div class="hlg"><h3><svg class="hic" viewBox="-28 -28 56 56"><circle r="25" fill="${HXCOL[t]}" stroke="#fff" stroke-width="3"/><g transform="scale(.85)">${HXGL[t]}</g></svg>${HXTN[t]}</h3><ul>${L.filter(o=>o.l.t===t).map(o=>`<li>${esc(o.l.n)}</li>`).join("")}</ul></div>`});return h+`<div class="hlg"><h3><svg class="hic" viewBox="-28 -28 56 56"><circle r="25" fill="${HXCOL.r}" stroke="#fff" stroke-width="3"/><g transform="scale(.6)">${HXGL.r}</g></svg>Riskante Orte</h3><p class="mute" style="margin:0">Orange Kreise mit „!“ (ohne Namen)</p></div></div>`};
const HXCOL={c:"#4f8a3c",p:"#3e7cb1",k:"#b8332b",r:"#d98a1e"};
const HXGL={c:'<path d="M-11 9V-2l5-5 5 5V-6l6-6 6 6V9z" fill="#fff"/>',p:'<path d="M0 -12c9 4 10 14 0 22c-10-8-9-18 0-22z" fill="#fff"/>',k:'<path d="M-10 -10l20 20M10 -10l-20 20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',r:'<path d="M0 -12v14" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="10" r="3.4" fill="#fff"/>'};
const hexSvg=p=>{const H=HEXMAP[p],s=H.s;let g="",ic="",tx="";
const pts=(x,y,k)=>[0,1,2,3,4,5].map(i=>(x+k*Math.cos(i*Math.PI/3)).toFixed(1)+","+(y+k*Math.sin(i*Math.PI/3)).toFixed(1)).join(" ");
H.cells.forEach(([c,r])=>{const q=hxC(H,c,r);g+=`<polygon points="${pts(q[0],q[1],s*0.97)}" fill="#ecdfb4" stroke="#b09a5c" stroke-width="2"/>`});
H.locs.forEach(l=>{const q=hxC(H,l.c,l.r),R=l.t==="r"?17:25;ic+=`<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})"><circle r="${R}" fill="${HXCOL[l.t]}" stroke="#fff" stroke-width="3"/><g transform="scale(${l.t==="r"?0.6:0.85})">${HXGL[l.t]}</g></g>`;
if(l.t!=="r"){const w=l.n.split(/(?<=[ -])/).reduce((a,x)=>{if(a.length&&(a[a.length-1]+x).length<=14)a[a.length-1]+=x;else a.push(x);return a},[]);const up=H.locs.some(o=>o.c===l.c&&o.r===l.r+1&&o.t!=="r");w.forEach((t,i)=>{tx+=`<text x="${q[0].toFixed(1)}" y="${(up?q[1]-R-8-(w.length-1-i)*16:q[1]+R+17+i*18).toFixed(1)}" text-anchor="middle" style="font:800 16px system-ui,sans-serif;fill:#f6efd2;stroke:#f6efd2;stroke-width:5px;stroke-linejoin:round">${esc(t.trim())}</text><text x="${q[0].toFixed(1)}" y="${(up?q[1]-R-8-(w.length-1-i)*16:q[1]+R+17+i*18).toFixed(1)}" text-anchor="middle" style="font:800 16px system-ui,sans-serif;fill:#1f1b12">${esc(t.trim())}</text>`})}});
return`<svg class="bg" viewBox="${SCH.x} ${SCH.y} ${SCH.w} ${SCH.h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schema der Provinzkarte"><rect x="-50" y="-100" width="1300" height="1400" fill="#a9c7cf"/>${g}${ic}${tx}</svg>`};
const mapCard=()=>{const p=DAY.prov;if(!p)return`<div class="dcard mapc"><h2>Provinzkarte</h2><p class="mute" style="margin:0">Wähle im Spielstand eine Provinz, dann erscheint hier ihre Karte mit Gruppen- und Zielmarkern.</p></div>`;
const src=mapSrc(p),m=mkOf(p),pos=MAPPOS[p],cust=!!mapStore()[p],hx=!!HEXMAP[p],sc=hx&&DAY.mv!=="foto";
const tok=(cls,x,y,id,ic,lab)=>{if(sc){[x,y]=toSc([x,y])}return`<button type="button" class="mkr ${cls}${MKSEL===id?" sel":""}" data-mk="${id}" style="left:${x*100}%;top:${y*100}%" aria-label="${lab}">${ic}</button>`};
let h=`<div class="dcard mapc"><h2>Provinzkarte: ${esc(PROV[p])}</h2>`;
if(hx)h+=`<div class="mtools" role="group" aria-label="Ansicht"><button class="dbtn${sc?" on":""}" data-mview="schema">Schema</button><button class="dbtn${sc?"":" on"}" data-mview="foto">Foto</button></div>`;
h+=`<div class="mtools"><button class="dbtn${MKMODE==="g"?" on":""}" data-mact="g">${m.g?"Gruppenmarker neu setzen":"Gruppenmarker setzen"}</button><button class="dbtn${MKMODE==="z"?" on":""}" data-mact="z">+ Zielmarker</button><button class="dbtn" data-mact="del"${MKSEL?"":" disabled"}>Ausgewählten Marker entfernen</button></div>`;
if(MKMODE)h+=`<p class="mute" style="margin:0 0 6px">${MKMODE==="g"?"Tippe auf die Karte, wo die Gruppe steht.":"Tippe auf die Karte, wo der Zielmarker liegt."}</p>`;
if(src){h+=`<div class="pmap" data-pmap="1"${sc?` data-schem="1" style="aspect-ratio:${SCH.w}/${SCH.h}"`:""}>${sc?hexSvg(p):`<img class="bg" src="${src}" alt="Karte ${esc(PROV[p])}">`}`;
if(pos&&pos.w&&!sc){Object.entries(pos.w).forEach(([k,v])=>{h+=`<button type="button" class="wsp" data-wx="${k}" style="left:${v[0]*100}%;top:${v[1]*100}%" aria-label="Wetter ${k} setzen"></button>`});const w=pos.w[DAY.wet];if(w)h+=tok("w",w[0],w[1],"w",ICW,"Wettermarker: "+DAY.wet)}
m.z.forEach((q,i)=>{h+=tok("z",q[0],q[1],"z"+i,ICZ,"Zielmarker "+(i+1))});
if(m.g)h+=tok("g",m.g[0],m.g[1],"g",ICG,"Gruppenmarker");
h+="</div>";if(sc&&pos&&pos.w)h+=`<div class="mtools" role="group" aria-label="Wetter">${Object.keys(pos.w).map(k=>`<button class="dbtn${DAY.wet===k?" on":""}" data-wx="${k}">${k}</button>`).join("")}</div>`}else h+=`<p class="mute">Für diese Provinz ist noch kein Kartenbild geladen. Lade ein Foto oder einen Screenshot der Provinzkarte (am besten ohne Marker darauf).</p>`;
h+=`<div class="mtools"><label class="dbtn" style="cursor:pointer;position:relative">Kartenbild laden …<input type="file" accept="image/*" data-mfile="1" style="position:absolute;opacity:0;width:1px;height:1px"></label>${cust&&MAPDEF[p]?`<button class="dbtn" data-mact="std">Standardkarte</button>`:""}${cust&&!MAPDEF[p]?`<button class="dbtn" data-mact="rm">Kartenbild entfernen</button>`:""}</div>${sc?hexLeg(p)+`<p class="mute" style="margin:6px 0">Marker rasten auf dem nächsten Feld ein.</p>`:""}<p class="mute" style="margin:0">Marker ziehen verschiebt sie, Tippen wählt sie aus. Die Positionen werden mit der Kampagne gespeichert. Der Wettermarker folgt dem Wetter im Spielstand${pos&&pos.w?"; ein Tipp auf Sonne, Regen oder Hochwasser auf der Karte ändert es":""}.</p></div>`;return h};
