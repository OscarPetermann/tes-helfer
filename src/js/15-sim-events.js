document.addEventListener("click",e=>{
if(e.target.closest("button")&&!e.target.closest("#go,#undo,#ustep,#reset,.catb,.dbtn,.tabb,.cbar,#advroot,#chrroot,.umod"))edited();
const cd=e.target.closest("[data-cd]");if(cd){const c=CAT[+cd.dataset.cd];if(c){const ix=+cd.dataset.cd;uiModal({title:"Katalog-Eintrag löschen",msg:`„${uesc(c.n)}“ aus dem Katalog löschen?`,ok:"Löschen"}).then(r=>{if(r){CAT.splice(ix,1);saveCat();cmsg(`„${c.n}“ gelöscht.`);rcat()}})}return}
const dup=e.target.closest("[data-cdup]");if(dup){const c=CAT[+dup.dataset.cdup];if(c){let n=c.n+" (Kopie)",x=2;while(CAT.some(z=>z.n===n))n=c.n+" (Kopie "+x++ +")";CAT.push({...c,n});saveCat();CQ="";CP="";if($("#cq"))$("#cq").value="";if($("#cp"))$("#cp").value="";rcat();cmsg(`„${n}“ angelegt.`);const el=document.querySelector(`[data-crow="${CAT.length-1}"] [data-k="n"]`);if(el){el.scrollIntoView({block:"nearest"});el.focus();el.select&&el.select()}}return}
const srt=e.target.closest("[data-sortk]");if(srt){const k=srt.dataset.sortk;CSORT=CSORT.k===k?{k,d:-CSORT.d}:{k,d:1};rcat();return}
if(e.target.closest("#cn")){let n="Neuer Gegner",x=2;while(CAT.some(z=>z.n===n))n="Neuer Gegner "+x++;CAT.push({n,kind:"Humanoid",lvl:1,hp:1,atk:0,def:0,rng:1,maxT:1,prio:"none",sk:"",prov:""});saveCat();CQ="";CP="";$("#cq").value="";$("#cp").value="";CSORT={k:"lvl",d:1};rcat();cmsg("Neue Zeile angelegt. Name und Werte direkt eintragen.");const el=document.querySelector(`[data-crow="${CAT.length-1}"] [data-k="n"]`);if(el){el.scrollIntoView({block:"nearest"});el.focus();el.select&&el.select()}return}
if(e.target.closest("#cx")){const tx=toTSV();const done=()=>cmsg("Katalog kopiert. In Excel in Zelle A1 einfügen (Strg+V).");const fb=()=>{$("#cim").hidden=false;$("#ctx").value=tx;$("#ctx").select&&$("#ctx").select();cmsg("Kopieren nicht möglich. Der Text steht im Feld, bitte mit Strg+C kopieren.")};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(done,fb);else fb();return}
if(e.target.closest("#cv")){$("#cim").hidden=false;$("#ctx").value="";return}
if(e.target.closest("#cvno")){$("#cim").hidden=true;return}
if(e.target.closest("#cvok")){const r=fromTSV($("#ctx").value||"");saveCat();$("#cim").hidden=true;rcat();cmsg(`Übernommen: ${r.add} neu, ${r.upd} aktualisiert.`);render();return}
const sv=e.target.closest("[data-save]");if(sv){const u=S.u.find(x=>x.id===S.sel&&x.t==="e");if(u){uiModal({title:"Im Katalog speichern",ok:"Speichern",html:`<label>Name für den Katalog-Eintrag<input value="${uesc(u.ty||"")}"></label>`,collect:f=>f.querySelector("input").value.trim()}).then(n=>{if(n){const c={n,kind:u.kind||"",lvl:u.lvl,hp:u.hp,atk:u.atk,def:u.def,rng:u.rng,maxT:u.maxT,prio:u.prio||"none",sk:u.sk||"",prov:u.prov||""},k=CAT.findIndex(x=>x.n===n);if(k>=0)CAT[k]=c;else CAT.push(c);u.ty=n;saveCat();cmsg(`„${n}“ im Katalog gespeichert.`);rcat();render()}})}return}
const ce=e.target.closest("[data-ce]");if(ce){cform(CAT[+ce.dataset.ce]);return}
if(e.target.closest("[data-cu]")){const u=S.u.find(x=>x.id===S.sel&&x.t==="e");if(u)cform({n:u.ty||"",kind:u.kind,lvl:u.lvl,hp:u.hp,atk:u.atk,def:u.def,rng:u.rng,maxT:u.maxT,prio:u.prio,prov:u.prov,sk:u.sk});else logSet("Wähle zuerst einen Gegner auf der Karte.");return}
if(e.target.closest("[data-cs]")){const o={};document.querySelectorAll("#cf [data-c]").forEach(i=>o[i.dataset.c]=i.value);if(!(o.n||"").trim()){logSet("Bitte einen Namen eintragen.");return}
const c={n:o.n.trim(),kind:o.kind||"",lvl:nv(o.lvl,1),hp:nv(o.hp,0),atk:nv(o.atk,0),def:nv(o.def,0),rng:nv(o.rng,1),maxT:nv(o.maxT,1),prio:o.prio||"none",prov:o.prov||"",sk:(o.sk||"").trim()},i=CAT.findIndex(x=>x.n===c.n);if(i>=0)CAT[i]=c;else CAT.push(c);CAT.sort(byLvl);saveCat();logSet(`Gegner „${c.n}“ im Katalog gespeichert.`);return render()}
if(e.target.closest("#ci")){try{const a=JSON.parse($("#cj").value);if(!Array.isArray(a))throw 0;CAT=a.filter(c=>c&&c.n).map(c=>({n:String(c.n),kind:c.kind||"",lvl:nv(c.lvl,1),hp:nv(c.hp,0),atk:nv(c.atk,0),def:nv(c.def,0),rng:nv(c.rng,1),maxT:nv(c.maxT,1),prio:c.prio||"none",prov:c.prov||"",sk:c.sk||""}));saveCat();logSet("Katalog übernommen.");render()}catch(x){logSet("Der Text ist kein gültiger Katalog.")}return}
const od=e.target.closest("[data-ord]");if(od&&sim&&sim.pickE){runE(+od.dataset.ord);return}
const rw=e.target.closest("[data-row]");if(rw&&sim&&sim.pickE&&sim.pickE.includes(+rw.dataset.row)){runE(+rw.dataset.row);return}
if(rw){S.sel=+rw.dataset.row;S.selMat=null;S.tool="sel";save();return render()}
const a=e.target.closest("[data-add]");if(a&&!a.disabled){addMat(a.dataset.add);save();return render()}
const sm=S.mats.find(m=>m.id===S.selMat);
if(e.target.closest("[data-rot]")&&sm){if(!setMat(sm,sm.q,sm.r,(sm.rot+1)%6))logSet("Kein Platz zum Drehen, die Matte würde eine andere überdecken.");save();return render()}
if(e.target.closest("[data-rmm]")&&sm){const c=cells(sm);S.mats=S.mats.filter(m=>m!==sm);S.u=S.u.filter(u=>!c.includes(K(u.q,u.r)));S.obs=S.obs.filter(k=>!c.includes(k));S.loot=S.loot.filter(k=>!c.includes(k));S.selMat=null;refresh();save();return render()}
if(e.target.closest("[data-lm]")){if(sim)return;edited();S.lm=S.lm==="loot"?"rules":"loot";save();return render()}
const t=e.target.closest("[data-t]");if(t){S.tool=t.dataset.t;S.sel=null;S.selMat=null;save();return render()}
if(e.target.closest("[data-del]")){S.u=S.u.filter(u=>u.id!==S.sel);S.sel=null;save();return render()}
const p=e.target.closest("polygon");
if(sim&&sim.pend){if(p)pick(p.dataset.k);return}
if(!p)return;const k=p.dataset.k;
if(S.tool==="loot"&&S.hex.includes(k)&&!S.obs.includes(k)&&!advs().some(a=>K(a.q,a.r)===k)){edited();S.loot=S.loot.includes(k)?S.loot.filter(x=>x!==k):[...S.loot,k]}
else if(S.tool==="obs"&&!occ(k)){edited();S.obs=S.obs.includes(k)?S.obs.filter(x=>x!==k):[...S.obs,k]}
else if((S.tool==="a"||S.tool==="e")&&free(k)){edited();const[q,r]=kq(k),id=++S.n,n=S.u.filter(u=>u.t===S.tool).length+1;S.u.push(S.tool==="a"?{id,t:"a",q,r,name:"A"+n,lp:4}:newE(id,q,r,n));sweepA(S.u[S.u.length-1]);S.sel=id;S.tool="sel"}
else return;
save();render()});
document.addEventListener("input",e=>{const f=e.target.dataset.f,u=S.u.find(v=>v.id===S.sel);if(!f||!u)return;if(["lp","lvl","rng","maxT","prio"].includes(f))edited();u[f]=["name","prio","sk"].includes(f)?e.target.value:+e.target.value||0;save();if(f==="name"||f==="prio"||f==="sk")render()});
