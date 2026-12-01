/* Bereiche und Startseite: Tracker, Kampagnen, Charaktere, Statistik, Simulator */
const VIEWS=["home","day","bat","sim","adv","map","chr","stat"];
let SIMBACK=null;
const SECOF={home:"home",day:"tracker",bat:"tracker",adv:"camp",map:"camp",chr:"chr",stat:"stat",sim:"sim"};
const SECS={
 tracker:{t:"Tracker",tabs:[["day","Tagesablauf"],["bat","Kampfablauf"]]},
 camp:{t:"Kampagnen",tabs:[["adv","Abenteurer und Spielstand"],["map","Provinzkarte"]]},
 chr:{t:"Charaktere",tabs:[]},
 stat:{t:"Statistik",tabs:[]},
 sim:{t:"Schlachtsimulator",tabs:[]}
};
function navRender(v){
 const sec=SECOF[v]||"home",bar=document.getElementById("secbar");
 document.body.dataset.sec=sec;if(!bar)return;
 if(sec==="home"){bar.innerHTML="";return}
 const S=SECS[sec];
 let h=`<button type="button" class="homeb" data-nav="home">← Start</button><b class="sect">${S.t}</b>`;
 if(S.tabs.length)h+=`<span class="tabs" role="tablist">${S.tabs.map(([k,n])=>`<button type="button" class="tabb" role="tab" data-nav="${k}" aria-pressed="${k===v}">${n}</button>`).join("")}</span>`;
 if(sec==="sim"&&SIMBACK)h+=`<button type="button" class="backb" data-nav="${SIMBACK}">← Zurück zum ${SIMBACK==="bat"?"Kampfablauf":"Tagesablauf"}</button>`;
 bar.innerHTML=h;
}
function hrender(){
 const R=document.getElementById("homeroot");if(!R)return;
 let camp="";try{const c=cCur();camp=c?`Aktive Kampagne: <b>${esc(c.name)}</b> · Tag ${DAY.d}, ${PHN[DAY.ph]}`:""}catch(e){}
 const T=[
  ["day","🧭","Tracker","Tagesablauf und Kampfablauf Schritt für Schritt abhaken.",""],
  ["adv","📜","Kampagnen","Kampagnen verwalten, Abenteurer und Spielstand speichern, Provinzkarte, Übergabecode.","pconly"],
  ["chr","🎲","Charaktere","Charaktere erstellen und pflegen, Zufallscharakter, Bibliothek.","pconly"],
  ["stat","📊","Statistik","Auswertung der zurückgeschriebenen Stände je Charakter.","pconly"],
  ["sim","⚔️","Schlachtsimulator","Gegnerzug berechnen, auch einzeln für knifflige Situationen im Spiel.","pconly"]
 ];
 R.innerHTML=`<div class="hhead"><h1>Elder Scrolls: Betrayal of the Second Era</h1><p class="mute">Spielhelfer. ${camp}</p></div><div class="tiles">${T.map(([k,i,t,d,c])=>`<button type="button" class="tile ${c}" data-nav="${k}"><span class="ti" aria-hidden="true">${i}</span><b>${t}</b><small>${d}</small></button>`).join("")}</div>`;
}
function mapRender(){
 const R=document.getElementById("maproot");if(!R)return;
 const pr=Object.entries(PROV).map(([k,v])=>[k,`${k} ${v}`]);
 R.innerHTML=`<div class="dcard"><h2>Provinz</h2><div class="kv"><label for="dp2">Provinz wählen</label>${dsel("prov",[["","– keine –"],...pr],DAY.prov)}</div><p class="mute" style="margin:8px 0 0">Die gewählte Provinz gilt auch im Tagesablauf. Marker für Gruppe und Ziele werden mit der Kampagne gespeichert.</p></div>${mapCard()}`;
}
