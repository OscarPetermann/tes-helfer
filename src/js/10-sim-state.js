
const D=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]],K=(q,r)=>q+","+r,kq=k=>k.split(",").map(Number);
const dist=(a,b)=>(Math.abs(a.q-b.q)+Math.abs(a.r-b.r)+Math.abs(a.q+a.r-b.q-b.r))/2;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ring=R=>{const o=[];for(let q=-R;q<=R;q++)for(let r=-R;r<=R;r++)if(Math.abs(q+r)<=R)o.push(K(q,r));return o};
const SH={me:["Start-Matte",[[0,-1],[0,0],[0,1],[1,-1],[1,0]]],mc:["Scharmützel",[[0,-1],[0,0],[0,1],[1,-2],[1,-1],[1,0],[1,1],[2,-3],[2,-2],[2,-1],[2,0],[2,1],[3,-3],[3,-2],[3,-1],[3,0],[4,-4],[4,-3],[4,-2],[4,-1],[4,0],[5,-4],[5,-3],[5,-2],[5,-1],[6,-4],[6,-3],[6,-2]]],m3:["3-Feld",[[0,-1],[0,0],[1,-1]]],m6:["6-Feld",[[0,-2],[0,-1],[0,0],[1,-3],[1,-2],[1,-1]]],m7:["7-Feld",[[0,-1],[0,0],[1,-2],[1,-1],[1,0],[2,-2],[2,-1]]],m19:["19-Feld",ring(2).map(kq).map(([q,r])=>[q+2,r-1])]};
const LIM={me:1,mc:1,m3:3,m6:3,m7:3,m19:1};
let fresh=true,S={mats:[{id:1,t:"mc",q:0,r:0,rot:0}],obs:[],u:[],tool:"sel",sel:null,selMat:null,n:0,mn:1,hex:[]},sim=null,snap=null,drag=null,marks=[],base=null,rounds=0,hist=[];
try{const d=JSON.parse(localStorage.getItem("tes-sim2")||"null");if(d&&d.mats){S=d;fresh=false}}catch(e){}
if(!S.loot)S.loot=[];if(!S.lm)S.lm="rules";
const save=()=>{try{localStorage.setItem("tes-sim2",JSON.stringify(S))}catch(e){}};
const E=(n,kind,lvl,hp,p,def,g,maxT,prio,sk,prov)=>({n,kind,lvl,hp,atk:g,def,rng:p,maxT,prio,sk,prov:prov||""});
const DEF=[E("Ork-Bandit","Humanoid",1,4,1,1,2,2,"none","Aggressiv"),E("Kaiserlicher-Bandit","Humanoid",1,5,1,1,1,1,"none","Einheimisch"),E("Zweigling","Daedra",1,4,2,1,0,2,"none","Verfluchen"),E("Bretonen-Bandit","Humanoid",1,4,1,1,1,2,"none","Stehlen"),E("Skeever-Jungtier","Bestie",1,3,1,0,1,99,"none","Fäulnis"),E("Argonier-Bandit","Humanoid",1,3,3,1,1,2,"none","Auslaugen 1"),E("Sumpfhund","Bestie",1,5,1,0,1,2,"none","Verfluchen","SM"),E("Khajiit-Bandit","Humanoid",1,3,3,0,2,2,"none","Versteckt"),E("Hochelfen-Bandit","Humanoid",1,3,4,0,1,2,"none","Ausweichen"),E("Waldelfen-Bandit","Humanoid",1,5,1,0,1,2,"none","Ausweichen"),E("Schlammkrabbe","Bestie",1,3,1,1,1,1,"none","Standhaft"),E("Nord-Bandit","Humanoid",1,6,1,0,1,2,"none","Stehlen"),E("Wolf","Bestie",1,4,1,0,2,1,"min","Konter 2"),E("Draugr","Daedra",1,5,1,1,2,1,"min","Standhaft, Verfall","HR"),E("Klippenläufer","Bestie",1,4,1,0,2,1,"max","Hast","MW"),E("Kobold","Daedra",1,2,4,0,1,1,"min","Schleier","CY"),E("Bürstenrücken","Bestie",1,6,1,0,1,1,"max","Eisig","HR"),E("Keiler","Bestie",1,4,1,0,2,1,"max","Standhaft","CY"),E("Zombie","Daedra",1,5,1,0,2,2,"none","Verfall, Fäulnis","HO"),E("Skrib","Bestie",1,3,1,1,2,2,"min","Genesung","MW"),E("Horker","Bestie",1,5,1,0,1,1,"none","Standhaft","HO"),E("Skelett","Daedra",1,2,1,2,1,2,"none",""),E("Hackflügel","Bestie",1,3,1,0,2,1,"min","Schleier","SM"),E("Rothwardonen-Bandit","Humanoid",1,5,1,1,1,1,"min","Stehlen"),E("Dunkelelfen-Bandit","Humanoid",1,5,2,0,2,1,"min","Robust"),E("Chaurus","Bestie",5,5,1,0,2,99,"none","Versteckt, Robust","HR"),E("Dunkelelfen-Wache","Humanoid",10,8,1,0,3,99,"none","Genesung, Robust"),E("Rothwardonen-Söldner","Humanoid",10,6,5,2,2,2,"none","Zertrümmern, Stehlen"),E("Khajiit-Halsabschneider","Humanoid",20,8,1,3,3,99,"none","Konter 3, Stehlen, Versteckt")];
let CAT=DEF.map(x=>({...x}));try{const c=JSON.parse(localStorage.getItem("tes-cat3")||"null");if(Array.isArray(c)){CAT=c;DEF.forEach(d=>{if(!CAT.some(x=>x.n===d.n))CAT.push({...d})})}else{const o=JSON.parse(localStorage.getItem("tes-cat")||"null");if(Array.isArray(o))CAT=[...DEF.map(x=>({...x})),...o.filter(x=>x&&x.n&&!DEF.some(d=>d.n===x.n))]}}catch(e){}
const saveCat=()=>{try{localStorage.setItem("tes-cat3",JSON.stringify(CAT))}catch(e){}};
const tpl=n=>CAT.find(c=>c.n===n);
const nv=(v,d)=>v===""||v==null||isNaN(+v)?d:+v;
const fromT=c=>c?{ty:c.n,kind:c.kind||"",lvl:nv(c.lvl,1),rng:nv(c.rng,1),maxT:nv(c.maxT,1),hp:nv(c.hp,0),atk:nv(c.atk,0),def:nv(c.def,0),sk:c.sk||"",prio:c.prio||"max",prov:c.prov||""}:{ty:"",kind:"",lvl:5,rng:1,maxT:1,hp:0,atk:0,def:0,sk:"",prio:"max",prov:""};
const newE=(id,q,r,n)=>({id,t:"e",q,r,name:"G"+n,prio:"max",...fromT(tpl(S.tpl))});
if(!S.v2){S.u.forEach(u=>{if(u.t==="e"){const d=DEF.find(x=>x.n===u.ty);if(d)Object.assign(u,fromT(d))}});S.v2=1}
const cform=c=>document.querySelectorAll("#cf [data-c]").forEach(i=>{i.value=c[i.dataset.c]??""});
const PROV={SM:"Schwarzmarsch",CY:"Cyrodiil",EL:"Elsweyr",HA:"Hammerfall",HO:"Hochfels",MW:"Morrowind",HR:"Himmelsrand",SE:"Sommersend",VW:"Valenwald"};
const PN={max:"meiste LP",min:"wenigste LP",none:"keine"};
const pfs=()=>Array.isArray(S.pfs)?S.pfs:(S.pf?[S.pf]:[]);
const pfilt=c=>{const a=pfs();return(!a.length||(c.prov?a.includes(c.prov):a.includes("ALG")))&&(!S.lf||c.lvl===+S.lf)};
const SEL='style="min-height:42px;padding:6px;border:1.5px solid var(--acc);border-radius:8px;background:var(--bg)"';
const lbl=c=>`${esc(c.n)} (Stufe ${c.lvl}${c.prov?", "+c.prov:""})`;
const byLvl=(a,b)=>a.lvl-b.lvl||a.n.localeCompare(b.n);

