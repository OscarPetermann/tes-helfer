
/* Tastatur: Leertaste = nächster Haken, danach nächste Phase */
(function(){
const $id=i=>document.getElementById(i);
const toast=m=>{let t=$id("ktoast");if(!t){t=document.createElement("div");t.id="ktoast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2200)};
const cfg=()=>!$id("view-day").hidden?{root:$id("dayroot"),att:"dchk",sel:'[data-dact="next"],[data-dact="nextday"]'}:(!$id("view-bat").hidden?{root:$id("batroot"),att:"bchk",sel:'[data-bact="next"],[data-bact="rnext"],[data-bact="rend"],[data-bact="toDay"]'}:null);
const nextBox=c=>[...c.root.querySelectorAll(`.step input[type=checkbox][data-${c.att}]`)].find(b=>!b.checked&&!b.disabled&&b.dataset[c.att]!=="skipRest");
function mark(){const c=cfg();$id("khint").hidden=!c;document.querySelectorAll(".step.nextstep").forEach(x=>x.classList.remove("nextstep"));if(!c)return;const b=nextBox(c);if(b&&b.closest(".step"))b.closest(".step").classList.add("nextstep")}
["dayroot","batroot"].forEach(i=>new MutationObserver(mark).observe($id(i),{childList:true}));
["view-home","view-day","view-bat","view-sim","view-adv","view-map","view-chr","view-stat"].forEach(i=>new MutationObserver(mark).observe($id(i),{attributes:true,attributeFilter:["hidden"]}));
document.addEventListener("keydown",e=>{
if(e.code!=="Space"||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
const el=e.target,tag=el.tagName;
if((tag==="INPUT"&&el.type!=="checkbox"&&el.type!=="radio")||tag==="TEXTAREA"||tag==="SELECT"||el.isContentEditable)return;
if(document.querySelector(".umod"))return;
const c=cfg();if(!c)return;
e.preventDefault();if((tag==="BUTTON"||tag==="INPUT")&&el.blur)el.blur();
const b=nextBox(c);if(b){b.click();const n=nextBox(c);if(n)n.closest(".step").scrollIntoView({block:"nearest",behavior:"smooth"});return}
const btn=c.root.querySelector(c.sel);if(!btn){toast("Kein weiterer Schritt vorhanden");return}
const big=["nextday","rend","toDay"].includes(btn.dataset.dact||btn.dataset.bact);
if(big&&!e.shiftKey){toast("Alles erledigt. Zum Abschließen: Umschalt + Leertaste");return}
btn.click();setTimeout(()=>{window.scrollTo({top:0,behavior:"smooth"})},30)});
mark();
})();
