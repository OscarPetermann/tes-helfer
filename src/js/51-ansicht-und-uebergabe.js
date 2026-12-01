
(()=>{
const b64e=o=>{const b=new TextEncoder().encode(JSON.stringify(o));let t="";b.forEach(x=>t+=String.fromCharCode(x));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const b64d=c=>{c=c.replace(/-/g,"+").replace(/_/g,"/");while(c.length%4)c+="=";const t=atob(c),b=new Uint8Array(t.length);for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i);return JSON.parse(new TextDecoder().decode(b))};
const uid=c=>{if(!c.uid){c.uid=Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);cSave()}return c.uid};
const KEYS=["d","ph","st","enc","res","rew","skipRest","started","prov","wet","dif","n","ep"];
const mk=()=>{const c=cCur(),o={v:1,u:uid(c),k:c.name,t:Date.now(),day:{}};KEYS.forEach(k=>{if(DAY[k]!==undefined)o.day[k]=DAY[k]});return"TES1-"+b64e(o)};
const parse=t=>{t=(t||"").trim();const i=t.indexOf("#u=");if(i>=0)t=decodeURIComponent(t.slice(i+3));const j=t.indexOf("TES1-");if(j<0)throw 0;const o=b64d(t.slice(j+5).replace(/[^\w-]/g,""));if(!o||o.v!==1||!o.u||!o.day)throw 0;return o};
const getDay=id=>{try{return JSON.parse((JSON.parse(lsg(cKey(id))||"{}")||{})["tes-day"]||"{}")||{}}catch(e){return{}}};
const apply=(o,c)=>{const day={};KEYS.forEach(k=>{if(o.day[k]!==undefined)day[k]=o.day[k]});
 if(c&&c.id===CAMP.cur){Object.assign(DAY,day);dsave();location.reload();return}
 if(c){let r={};try{r=JSON.parse(lsg(cKey(c.id))||"{}")||{}}catch(e){}const d=Object.assign(JSON.parse(r["tes-day"]||"{}")||{},day);r["tes-day"]=JSON.stringify(d);lss(cKey(c.id),JSON.stringify(r));c.t=Date.now();cSave();location.reload();return}
 cStore(CAMP.cur);const id=++CAMP.n;CAMP.list.push({id,name:o.k||"Import",t:Date.now(),uid:o.u});
 const base={d:1,ph:0,st:{m1:true},prov:"",wet:"Sonne",dif:"Adept",n:2,ep:0,enc:"",res:"",rew:2,skipRest:false};
 lss(cKey(id),JSON.stringify({"tes-day":JSON.stringify(Object.assign(base,day)),"tes-adv":JSON.stringify({camp:{partie:1,gep:0,q:[{g:"",p:""},{g:"",p:""},{g:"",p:""}],stich:"",eff:""},list:[],sel:null,n:0})}));
 CAMP.cur=id;cLoad(id);cSave();location.reload()};
const importCode=text=>{let o;try{o=parse(text)}catch(e){return uiModal({title:"Code ungültig",msg:"Das ist kein gültiger Übergabecode. Kopiere den ganzen Code, er beginnt mit TES1-.",cancel:null})}
 const c=CAMP.list.find(x=>x.uid===o.u),old=c?(c.id===CAMP.cur?DAY:getDay(c.id)):null,when=new Date(o.t).toLocaleString("de-DE");
 const row=(l,a,b)=>`<tr><th>${l}</th><td>${a===undefined?"–":uesc(String(a))}</td><td>${uesc(String(b))}</td></tr>`;
 const tbl=c?`<table class="hdiff"><tr><th></th><td><b>hier</b></td><td><b>Code</b></td></tr>${row("Tag",old.d,o.day.d)}${row("EP-Zähler",old.ep,o.day.ep)}${row("Phase",old.ph!==undefined?PHN[old.ph]:undefined,PHN[o.day.ph]||"–")}</table>`:`<p>Diese Kampagne gibt es hier noch nicht. Sie wird neu angelegt (ohne Charaktere): Tag ${uesc(String(o.day.d))}, EP-Zähler ${uesc(String(o.day.ep))}.</p>`;
 return uiModal({title:`Übergabecode: ${uesc(o.k||"Kampagne")}`,ok:c?"Stand übernehmen":"Kampagne anlegen",html:`<p class="mute">Erzeugt am ${when}.</p>${tbl}<p class="mute">Übernommen werden Tag, EP, Phasenstand, Provinz und Wetter. Charaktere und Karten bleiben unverändert.</p>`}).then(r=>{if(r)apply(o,c)})};
const showCode=()=>{const code=mk(),link=location.href.split("#")[0]+"#u="+code;
 uiModal({title:"Übergabecode",ok:"Schließen",cancel:null,html:`<p>Tag ${DAY.d}, EP-Zähler ${DAY.ep}, ${PHN[DAY.ph]}. Öffne auf dem anderen Gerät die App und wähle „Code einfügen“, oder öffne den Link.</p><textarea class="hcode" readonly data-h="code">${code}</textarea><div class="hrow"><button class="dbtn p" data-h="copy">Code kopieren</button><button class="dbtn" data-h="clink">Link kopieren</button>${navigator.share?'<button class="dbtn" data-h="share">Teilen …</button>':""}</div><p class="mute" data-h="msg" aria-live="polite"></p>`,
 setup:f=>{const msg=f.querySelector('[data-h="msg"]'),ta=f.querySelector("textarea"),cp=(t,m)=>{const ok=()=>msg.textContent=m;if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>{ta.value=t;ta.select();document.execCommand("copy");ok()});else{ta.value=t;ta.select();try{document.execCommand("copy")}catch(e){}ok()}};
 f.addEventListener("click",e=>{const h=e.target.closest("[data-h]");if(!h)return;const k=h.dataset.h;if(k==="copy")cp(code,"Code kopiert.");else if(k==="clink")cp(link,"Link kopiert.");else if(k==="share")navigator.share({title:"TES-Helfer Übergabe",text:cCur().name,url:link}).catch(()=>{})})}})};
const recvDlg=()=>uiModal({title:"Code einfügen",ok:"Weiter",html:`<label>Übergabecode oder Link<textarea class="hcode" data-f="c" placeholder="TES1-…"></textarea></label>`,collect:f=>f.querySelector("textarea").value}).then(v=>{if(v)importCode(v)});
document.getElementById("cbar").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;if(b.dataset.c==="send")showCode();else if(b.dataset.c==="recv")recvDlg()});
// Ansicht
const isPhone=()=>{const m=lsg("tes-mode")||"auto";return m==="handy"||(m==="auto"&&innerWidth<=700)};
const apv=()=>{const p=isPhone();document.body.classList.toggle("phone",p);const mb=document.getElementById("modeb");if(mb)mb.textContent=p?"Ansicht: Handy":"Ansicht: PC";if(p){const c=VIEWS.find(x=>!document.getElementById("view-"+x).hidden);if(!["day","bat"].includes(c))showView("day")}};
document.getElementById("modeb").addEventListener("click",()=>{lss("tes-mode",isPhone()?"pc":"handy");apv()});
addEventListener("resize",()=>{if((lsg("tes-mode")||"auto")==="auto")apv()});
apv();

// Abenteurer der gewählten Kampagne anzeigen
const campChars=()=>{const R=document.getElementById("cchars");if(!R||typeof ADV==="undefined")return;const L=ADV.list||[];
 R.innerHTML=L.length?`<span class="cl">Mit dabei:</span>`+L.map(x=>`<button type="button" class="cchar${x.aktiv?"":" off"}" data-cc="${x.id}" title="${x.aktiv?"spielt mit":"pausiert"}">${typeof avatar==="function"?avatar(x):""}<span><b>${uesc(x.name||"?")}</b><small>${uesc([x.volk,x.klasse].filter(Boolean).join(" · ")||"Volk und Klasse offen")}${x.aktiv?"":" · pausiert"}</small></span></button>`).join(""):`<span class="mute">Noch keine Abenteurer in dieser Kampagne. Lege sie im Reiter „Abenteurer“ an.</span>`};
document.getElementById("cchars").addEventListener("click",e=>{const b=e.target.closest("[data-cc]");if(!b||document.body.classList.contains("phone"))return;ADV.sel=+b.dataset.cc;showView("adv")});
const _sv=showView;showView=function(v){if(document.body.classList.contains("phone")&&!["day","bat"].includes(v))v="day";_sv(v);campChars()};
const _ar=arender;arender=function(){_ar.apply(this,arguments);campChars()};
campChars();
if(location.hash.indexOf("#u=")===0){const h=location.hash;history.replaceState(null,"",location.pathname+location.search);setTimeout(()=>importCode(h),200)}
})();
