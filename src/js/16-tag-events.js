document.addEventListener("click",e=>{const t=e.target;
const mv_=t.closest("[data-mview]");if(mv_){DAY.mv=mv_.dataset.mview;dsave();rday();return}
const wx=t.closest("[data-wx]");if(wx){DAY.wet=wx.dataset.wx;dsave();rday();return}
const a=t.closest("[data-mact]");if(a){const k=a.dataset.mact;if(k==="g"||k==="z")MKMODE=MKMODE===k?null:k;else if(k==="del"&&MKSEL){const m=mkOf(DAY.prov);if(MKSEL==="g")m.g=null;else if(MKSEL[0]==="z")m.z.splice(+MKSEL.slice(1),1);MKSEL=null;dsave()}else if(k==="std"||k==="rm"){const S=mapStore();delete S[DAY.prov];try{localStorage.setItem("tes-maps",JSON.stringify(S))}catch(x){}}rday();return}
const pm=t.closest("[data-pmap]");if(pm&&!t.closest("[data-mk]")){const r=pm.getBoundingClientRect(),x=+Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)).toFixed(4),y=+Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)).toFixed(4),m=mkOf(DAY.prov),SN=pm.dataset.schem?fromSc(DAY.prov,x,y):[x,y];
if(MKMODE==="g"){m.g=SN.slice();MKSEL="g";MKMODE=null;dsave();rday()}else if(MKMODE==="z"){m.z.push(SN.slice());MKSEL="z"+(m.z.length-1);MKMODE=null;dsave();rday()}else if(MKSEL&&MKSEL!=="w"){if(MKSEL==="g")m.g=SN.slice();else m.z[+MKSEL.slice(1)]=SN.slice();dsave();rday()}}});
document.addEventListener("pointerdown",e=>{const el=e.target.closest(".mkr:not(.w)");if(!el)return;const pm=el.closest("[data-pmap]");if(!pm)return;const id=el.dataset.mk,m=mkOf(DAY.prov);let moved=false;el.setPointerCapture(e.pointerId);
const mv=ev=>{const r=pm.getBoundingClientRect(),x=Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)),y=Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height));moved=true;el.style.left=x*100+"%";el.style.top=y*100+"%";el._p=[+x.toFixed(4),+y.toFixed(4)]};
const up=()=>{el.removeEventListener("pointermove",mv);el.removeEventListener("pointerup",up);el.removeEventListener("pointercancel",up);if(moved&&el._p){const P=pm.dataset.schem?fromSc(DAY.prov,el._p[0],el._p[1]):el._p;if(id==="g")m.g=P;else m.z[+id.slice(1)]=P}MKSEL=id;MKMODE=null;dsave();rday()};
el.addEventListener("pointermove",mv);el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up);e.preventDefault()});
document.addEventListener("change",e=>{const f=e.target;if(!f.dataset||!f.dataset.mfile||!f.files[0])return;const p=DAY.prov,fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const sc=Math.min(1,1400/im.width),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext("2d").drawImage(im,0,0,c.width,c.height);const S=mapStore();S[p]=c.toDataURL("image/jpeg",.78);try{localStorage.setItem("tes-maps",JSON.stringify(S));rday()}catch(x){uiModal({title:"Speicher voll",msg:"Das Kartenbild konnte nicht gespeichert werden. Entferne ein anderes Kartenbild oder wähle ein kleineres Bild.",cancel:null,ok:"OK"})}};im.src=fr.result};fr.readAsDataURL(f.files[0])});
document.addEventListener("toggle",e=>{if(e.target.dataset&&e.target.dataset.pfd!==undefined)S.pfo=e.target.open},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-pfclear]");if(!b)return;S.pfs=[];S.pf="";save();render()});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.pfc!==undefined){const a=new Set(pfs());t.checked?a.add(t.dataset.pfc):a.delete(t.dataset.pfc);S.pfs=[...a];S.pf="";S.pfo=true;save();render();return}
if(t.dataset.lf!==undefined){S.lf=t.value;save();render();return}
if(t.dataset.tpl!==undefined){S.tpl=t.value;save();return}
if(t.dataset.ty!==undefined){const u=S.u.find(x=>x.id===S.sel&&x.t==="e");if(u){edited();Object.assign(u,t.value?fromT(tpl(t.value)):{ty:"",kind:""});save();render()}}});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset&&t.dataset.ci!==undefined&&t.dataset.k&&t.dataset.k!=="n"&&t.tagName!=="SELECT"){catSet(+t.dataset.ci,t.dataset.k,t.value,false)}else if(t.id==="cq"){CQ=t.value;rcat()}});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset&&t.dataset.ci!==undefined&&t.dataset.k){catSet(+t.dataset.ci,t.dataset.k,t.value,true);skipCat=true;try{render()}finally{skipCat=false}}else if(t.id==="cp"){CP=t.value;rcat()}});
$("#go").addEventListener("click",next);
$("#ustep").addEventListener("click",undoStep);
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||"")){e.preventDefault();undoStep()}});
$("#undo").addEventListener("click",()=>{if(snap){hist=[];marks=[];if(!sim&&rounds>0)rounds--;S=JSON.parse(snap);refresh();sim=null;snap=null;btn();logSet("Zurückgesetzt auf die Stellung vor dem letzten Gegnerzug.");save();render()}else logSet("Es gibt keine Runde zum Zurücknehmen.")});
$("#reset").addEventListener("click",()=>{if(!base){logSet("Es gibt noch keine Züge zurückzusetzen.");return}S=JSON.parse(base);refresh();sim=null;snap=null;base=null;marks=[];hist=[];rounds=0;btn();logSet("Alle Züge zurückgesetzt. Die Startaufstellung ist wiederhergestellt.");save();render()});

