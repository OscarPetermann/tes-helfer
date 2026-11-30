
function uesc(t){return String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function uiModal(o){return new Promise(res=>{const ov=document.createElement("div");ov.className="umod";ov.innerHTML=`<form class="ubox" role="dialog" aria-modal="true"><h3>${o.title||""}</h3>${o.msg?`<p>${o.msg}</p>`:""}<div class="ubody">${o.html||""}</div><div class="ubtn">${o.cancel===null?"":`<button type="button" data-u="no">${o.cancel||"Abbrechen"}</button>`}<button type="submit" class="p">${o.ok||"OK"}</button></div></form>`;
document.body.appendChild(ov);const f=ov.querySelector("form"),close=v=>{ov.remove();res(v)};
f.addEventListener("submit",e=>{e.preventDefault();close(o.collect?o.collect(f):true)});
const no=f.querySelector('[data-u="no"]');if(no)no.addEventListener("click",()=>close(null));
ov.addEventListener("keydown",e=>{if(e.key==="Escape")close(null)});
if(o.setup)o.setup(f);(f.querySelector("input,select")||f.querySelector(".p")).focus()})}
function uSync(root){root.querySelectorAll(".urow").forEach(r=>{const sel=r.querySelector('[data-f="from"]'),nw=r.querySelector(".unew"),pv=r.querySelector(".uprev");if(!sel||!nw||!pv)return;const c=sel.value?LIB.list.find(x=>x.id===+sel.value):null;nw.hidden=!!c;pv.hidden=!c;if(c)pv.innerHTML=`${avatar(c)}<div><b>${uesc(c.name)}</b><br><span class="mute">${uesc([c.volk,c.klasse].filter(Boolean).join(" · ")||"Volk und Klasse noch offen")} · Leben ${c.lp}, Ausdauer ${c.aus}, Magicka ${c.mag}, Kampf ${c.kmp}, Erholung ${c.erh}</span></div>`})}
const CAMPKEY="tes-camps",PER=["tes-sim2","tes-day","tes-bat","tes-adv"];
const lsg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lss=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let CAMP=null;try{CAMP=JSON.parse(lsg(CAMPKEY)||"null")}catch(e){}
if(!CAMP||!CAMP.list||!CAMP.list.length){CAMP={cur:1,n:1,list:[{id:1,name:"Kampagne 1",t:Date.now()}]};lss(CAMPKEY,JSON.stringify(CAMP))}
const cSave=()=>lss(CAMPKEY,JSON.stringify(CAMP)),cKey=id=>"tes-c"+id,cCur=()=>CAMP.list.find(c=>c.id===CAMP.cur);
const cSnap=()=>{const o={};PER.forEach(k=>o[k]=lsg(k));return o};
function cStore(id){lss(cKey(id),JSON.stringify(cSnap()));const c=CAMP.list.find(x=>x.id===id);if(c)c.t=Date.now()}
function cLoad(id){let o={};try{o=JSON.parse(lsg(cKey(id))||"{}")||{}}catch(e){}PER.forEach(k=>lss(k,o[k]||null))}
function cSwitch(id){cStore(CAMP.cur);CAMP.cur=id;cLoad(id);cSave();location.reload()}
function cAdd(name,blob){cStore(CAMP.cur);const id=++CAMP.n;CAMP.list.push({id,name,t:Date.now()});lss(cKey(id),blob?JSON.stringify(blob):null);CAMP.cur=id;cLoad(id);cSave();location.reload()}
document.addEventListener("DOMContentLoaded",()=>{
const sel=document.getElementById("csel");
sel.innerHTML=CAMP.list.map(c=>`<option value="${c.id}"${c.id===CAMP.cur?" selected":""}>${c.name.replace(/[<&"]/g,"")}</option>`).join("");
document.getElementById("cinfo").textContent="Abenteurer-Stände, Tagesablauf, Kampfablauf und Simulator gehören zur gewählten Kampagne und werden automatisch gespeichert.";
sel.addEventListener("change",()=>cSwitch(+sel.value));
document.getElementById("cfile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(o.format!=="tes-kampagne"||!o.data)throw 0;cAdd((o.name||"Import")+" (Import)",o.data)}catch(x){uiModal({title:"Import nicht möglich",msg:"Diese Datei ist keine gültige Kampagnen-Datei.",cancel:null})}};r.readAsText(f)});
function allAdv(){const out=[];CAMP.list.forEach(c=>{let raw=c.id===CAMP.cur?lsg("tes-adv"):null;if(c.id!==CAMP.cur){try{raw=(JSON.parse(lsg(cKey(c.id))||"{}")||{})["tes-adv"]}catch(e){}}try{const l=(JSON.parse(raw||"null")||{}).list||[];l.forEach(a=>out.push({label:`${a.name||"?"}${a.volk?" ("+a.volk+")":""} · ${c.name}`,a}))}catch(e){}});return out}
function newCampaign(){const lib=(typeof LIB!=="undefined"?LIB.list:[]),volk=typeof VOLK!=="undefined"?Object.keys(VOLK):[];
const row=i=>`<div class="urow" data-r="${i}"><label>Charakter ${i+1}<select data-f="from"><option value="">– neuen Charakter anlegen –</option>${lib.map(c=>`<option value="${c.id}"${lib[i]&&lib[i].id===c.id?" selected":""}>${uesc(c.name)}${c.volk?" ("+uesc(c.volk)+")":""}${c.klasse?", "+uesc(c.klasse):""}</option>`).join("")}</select></label><div class="unew" style="display:contents"><label>Name<input data-f="n" value="Abenteurer ${i+1}"></label><label>Volk<select data-f="v"><option value="">– später –</option>${volk.map(v=>`<option>${v}</option>`).join("")}</select></label><label>Klasse<input data-f="k"></label></div><div class="uprev" hidden></div></div>`;
uiModal({title:"Neue Kampagne",ok:"Kampagne anlegen",html:`<label>Name der Kampagne<input data-f="name" value="Kampagne ${CAMP.n+1}"></label><label>Anzahl Abenteurer<select data-f="cnt">${[1,2,3,4].map(n=>`<option${n===Math.min(4,Math.max(1,lib.length||2))?" selected":""}>${n}</option>`).join("")}</select></label><div id="urows"></div><p class="mute">Die Kampagne startet leer: Tag 1, keine Gruppen-EP, kein Fortschritt. Wähle pro Platz einen Charakter aus der Bibliothek oder lege einen neuen mit Name, Volk und Klasse an; neue landen ebenfalls in der Bibliothek.</p>`,
setup:f=>{const R=f.querySelector("#urows"),draw=()=>{const old=[...R.querySelectorAll(".urow")].map(r=>[...r.querySelectorAll("[data-f]")].map(x=>x.value)),n=+f.querySelector('[data-f="cnt"]').value;R.innerHTML=Array.from({length:n},(_,i)=>row(i)).join("");R.querySelectorAll(".urow").forEach((r,i)=>{if(old[i])[...r.querySelectorAll("[data-f]")].forEach((x,k)=>{if(old[i][k]!==undefined)x.value=old[i][k]})})};f.querySelector('[data-f="cnt"]').addEventListener("change",()=>{draw();uSync(f)});f.addEventListener("change",e=>{if(e.target.dataset.f==="from")uSync(f)});draw();uSync(f)},
collect:f=>({name:(f.querySelector('[data-f="name"]').value.trim()||"Kampagne "+(CAMP.n+1)).slice(0,60),rows:[...f.querySelectorAll(".urow")].map(r=>{const g=k=>(r.querySelector(`[data-f="${k}"]`)||{}).value||"";return{n:g("n").trim(),v:g("v"),k:g("k").trim(),from:g("from")}})})}).then(r=>{if(!r)return;
const list=[],seen=new Set();let id=0;r.rows.forEach(w=>{let ch=w.from?LIB.list.find(c=>c.id===+w.from):null;if(ch&&seen.has(ch.id))return;if(!ch)ch=libNew({name:w.n||undefined,volk:w.v,klasse:w.k});seen.add(ch.id);list.push(advFromChar(ch,++id))});
const adv={camp:{partie:1,gep:0,q:[{g:"",p:""},{g:"",p:""},{g:"",p:""}],stich:"",eff:""},list,sel:list[0]?list[0].id:null,n:id};
const day={d:1,ph:0,st:{m1:true},prov:"",wet:"Sonne",dif:"Adept",n:Math.min(4,Math.max(1,list.length)),ep:0,enc:"",res:"",rew:2,skipRest:false};
cStore(CAMP.cur);const nid=++CAMP.n;CAMP.list.push({id:nid,name:r.name,t:Date.now()});lss(cKey(nid),JSON.stringify({"tes-adv":JSON.stringify(adv),"tes-day":JSON.stringify(day)}));CAMP.cur=nid;cLoad(nid);lss("tes-view","adv");cSave();location.reload()})}
document.getElementById("cbar").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;const a=b.dataset.c,c=cCur();
const nameDlg=(t,v,ok)=>uiModal({title:t,ok,html:`<label>Name<input data-f="n" value="${uesc(v)}"></label>`,collect:f=>f.querySelector("input").value.trim().slice(0,60)});
if(a==="new")newCampaign();
else if(a==="ren")nameDlg("Kampagne umbenennen",c.name,"Umbenennen").then(n=>{if(n){c.name=n;cSave();sel.querySelector("option:checked").textContent=c.name}});
else if(a==="dup")nameDlg("Kampagne duplizieren",c.name+" (Kopie)","Kopie anlegen").then(n=>{if(n)cAdd(n,cSnap())});
else if(a==="del"){if(CAMP.list.length<2){uiModal({title:"Löschen nicht möglich",msg:"Die letzte Kampagne kann nicht gelöscht werden.",cancel:null});return}
uiModal({title:"Kampagne löschen",msg:`Kampagne „${uesc(c.name)}“ mit allen Daten endgültig löschen?`,ok:"Endgültig löschen"}).then(r=>{if(!r)return;lss(cKey(c.id),null);CAMP.list=CAMP.list.filter(x=>x.id!==c.id);CAMP.cur=CAMP.list[0].id;cLoad(CAMP.cur);cSave();location.reload()})}
else if(a==="exp"){const o={format:"tes-kampagne",version:1,name:c.name,exportiert:new Date().toISOString(),data:cSnap()},u=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="kampagne-"+c.name.replace(/[^\wäöüÄÖÜß-]+/g,"_")+".json";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
else if(a==="imp")document.getElementById("cfile").click()});});
window.addEventListener("pagehide",()=>{try{cStore(CAMP.cur);cSave()}catch(e){}});
