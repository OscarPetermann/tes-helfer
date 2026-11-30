const APFEL='<span role="img" aria-label="Apfel-Symbol" title="Apfel-Symbol (Nahrung)" style="display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;width:1.5em;height:1.5em;margin:0 .1em;background:#3b3d4a;border-radius:.3em"><svg viewBox="0 0 40 40" width="1.1em" height="1.1em" aria-hidden="true"><path d="M20 12c-2-2.500-6-3.500-9.500-1.500C6 13 5.500 19.500 8 25c2 4.500 5.500 8.500 8.500 8 1.500-.3 2.500-1 3.500-1s2 .7 3.500 1c3 .5 6.500-3.500 8.500-8 2.500-5.500 2-12-2.500-14.500C25.500 8.500 22 9.500 20 12z" fill="#fff" stroke="#111" stroke-width="2"/><path d="M20 12c0-3 1-5.500 3.500-7" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></svg></span>';
const SKD={
"Abwarten":[1,"Wenn sich diese Einheit in ihrem Zug nicht bewegt, heilt sie sich am Ende ihres Zuges um 2 LP.",0],
"Ätherisch":[0,"Wenn du dieser Einheit ohne [Magie-Symbol]-Kampfform Schaden zufügst: Diese Einheit verhindert X Schaden (X = Anzahl Abenteurer).",0],
"Alarm":[1,"Nachdem diese Einheit besiegt wurde: Jeder Abenteurer zieht 1 zufälligen [Stufe-1-Gegner] und platziert diesen auf dem nahesten freien Feld zu sich.",0],
"Aggressiv":[0,"Nachdem diese Einheit Gegner-Kampfwürfel geworfen hat: Werft alle Fehlschläge darunter einmal neu, bevor sie Schaden zufügt.",0],
"Anziehung":[1,"Nach dem Bewegen-Schritt dieser Einheit: Bewegt alle feindlichen Einheiten innerhalb von 3 Feldern 1 Feld näher an diese Einheit, falls möglich.",0],
"Arkan":[0,"Schaden, den diese Einheit zufügt, ist immer Daedrischer Schaden.",0],
"Aufspüren":[0,"Diese Einheit ignoriert beim Anzielen den Zustand Verborgen.",0],
"Auslaugen":[0,"Nach der Aktivierung dieser Einheit erhält das Ziel X Ermüdung.",1],
"Ausweichen":[0,"Wenn eine feindliche Einheit mit dieser Einheit interagiert: Diese Einheit verhindert X Schaden (X = Anzahl geworfener Fertigkeitswürfel, die keinen Schaden zufügen).",0],
"Bedrängt":[1,"Platziert diese Einheit mit +2x X LP (X = Anzahl unbesiegter Abenteurer).",0],
"Besessenheit":[1,"Nachdem diese Einheit besiegt wurde: Ersetzt den verbündeten Nicht-Quest-Gegner mit niedrigsten LP durch diese Einheit. Sie behält dabei die LP und Zustände des ersetzten Gegners. Werft den ersetzten Gegner zurück in den Beutel.",0],
"Betäubung":[0,"Nach der Aktivierung dieser Einheit erhält das Ziel den Zustand Benommen.",0],
"Blenden":[1,"Nach der Aktivierung dieser Einheit erhält das Ziel den Zustand Blind.",0],
"Dornfessel":[0,"Nach der Aktivierung dieser Einheit entkräftet das Ziel 1 verfügbaren Kampfwürfel.",0],
"Einheimisch":[0,"Diese Einheit hat eine Fertigkeit abhängig von der Provinz.",0],
"Einschüchtern":[0,"Nach der Aktivierung dieser Einheit: Hat das Ziel bereits den Zustand Furcht? Entfernt diesen. Andernfalls: Das Ziel erhält den Zustand Furcht.",0],
"Eisenhaut":[1,"Wenn eine nicht-angrenzende Einheit dieser Einheit Schaden zufügt: Erhöhe den Verteidigungswert dieser Einheit für diese Aktivierung um 1.",0],
"Eisig":[0,"Nachdem du ohne [Hammer-Symbol] mit dieser Einheit interagierst: Du erhältst X Ermüdung (X = Anzahl Abenteurer).",0],
"Fäulnis":[0,"Nachdem diese Einheit von einem Abenteurer besiegt wurde: Der Abenteurer erhält 1 Übermüdung.",0],
"Fürst":[1,"Zu Beginn des Zuges dieser Einheit: Legt 1 zufälligen [Daedra-Stufe-5-Gegner] beiseite. Nicht möglich? Diese Einheit erhöht stattdessen ihren Kampfwert für die Aktivierung in diesem Zug um 2. Am Ende ihres Zuges: Platziere den beiseite gelegten Gegner auf dem nahesten freien Feld.",0],
"Genesung":[0,"Zu Beginn des Zuges dieser Einheit: Sie heilt um X LP (X = Anzahl Abenteurer).",0],
"Hast":[0,"Nach dem Bewegen-Schritt dieser Einheit: Ist es ihr nicht möglich, zu interagieren? Sie bewegt sich statt zu aktivieren ein 2. Mal.",0],
"Heiler":[0,"Am Ende des Zuges dieser Einheit heilen sich alle anderen verbündeten Einheiten in Sichtweite um X.",1],
"Klinge":[1,"Wenn diese Einheit mit einem angrenzenden Ziel interagiert, fügt sie diesem 2 Schaden zusätzlich zu.",0],
"Kolossal":[0,"Platziert diese Einheit mit +X LP (X = Anzahl Kampfwürfel aller Abenteurer).",0],
"Konter":[0,"Beim 1. Mal in jedem Zug, dass eine angrenzende, feindliche Einheit dieser Einheit Schaden zufügt: Wurde diese Einheit nicht besiegt? Diese Einheit fügt der Einheit, die Schaden zugefügt hat, X Schaden zu.",1],
"Lebensentzug":[0,"Am Ende des Zuges dieser Einheit: Entferne 1 LP von jeder anderen Nicht-Quest-Einheit in Reichweite. Diese Einheit erhält alle so entfernten LP (darf den LP-Wert übersteigen).",0],
"Motivieren":[1,"Zu Beginn des Zuges dieser Einheit: Alle angrenzenden, verbündeten Einheiten erhalten 1 Fokus (falls möglich). Alle angrenzenden, feindlichen Einheiten verlieren 1 Fokus (falls möglich).",0],
"Nekrotisch":[1,"Am Ende des Zuges dieser Einheit: Sie fügt jeder angrenzenden Einheit 1 Daedrischen Schaden zu.",0],
"Raufbold":[1,"Erhöht den Kampfwert dieser Einheit um X (X = Anzahl feindlicher Abenteurer).",0],
"Reflektion":[1,"Nachdem du mit dieser Einheit interagiert hast und dabei in [Magie-Symbol]-Kampfform warst oder eine [Daedra-Symbol]-Einheit mit dieser Einheit interagiert hat: Diese Einheit fügt der aktivierten Einheit X Daedrischen Schaden zu (X = Anzahl Abenteurer), auch wenn sie selbst besiegt wurde.",0],
"Robust":[0,"Diese Einheit darf ihren letzten LP nur verlieren, wenn sie vor dem Schaden bereits nur 1 LP besitzt.",0],
"Sammeln":[0,"Nachdem diese Einheit besiegt wurde: War sie nicht der letzte Gegner im Spiel? Platziert 1 zufälligen Gegner der nächstniedrigeren Stufe auf dem Feld, auf dem diese Einheit stand. Werft diese Einheit dann zurück in den Beutel.",0],
"Schatz":[1,"Nachdem diese Einheit besiegt wurde: Jeder Abenteurer wählt und erhält 1 der Folgenden: 1 [Gegenstand-Symbol] · 5 Fokus · er erhöht seinen LP-Wert um 1, falls möglich.",0],
"Schleier":[0,"Fügt eine Einheit dieser Einheit Schaden zu und war zu Beginn ihres Zuges nicht angrenzend zu dieser Einheit? Diese Einheit verhindert allen (auch Daedrischen) Schaden.",0],
"Schmettern":[1,"Zielt diese Einheit in ihrem Zug nicht alle Gruppenmitglieder an? Verdoppelt ihren Kampfwert für diesen Zug.",0],
"Schnell":[1,"Diese Einheit bewegt sich bis zu X Felder (X = aktuelle Runde, Übermüdungsrunden = 6).",0],
"Standhaft":[0,"Diese Einheit kann insgesamt in einem Zug nicht mehr als 1 LP verlieren (auch durch Daedrischen Schaden).",0],
"Stehlen":[0,"Wenn diese Einheit dich als Ziel bestimmt: Wirf 1 W6. Ist das Ergebnis größer oder gleich deiner LP? Du musst 1 Nicht-[Apfel]-Gegenstand aus einem Ausrüstungsplatz abwerfen.",0],
"Streich":[0,"Wenn diese Einheit dich als Ziel bestimmt: Erschöpfe 1 Würfel aus deinen Aktiv-Slots.",0],
"Totenbeschwörung":[0,"Am Ende des Zuges dieser Einheit: Platziere die oberste Einheit des Stapels besiegter Gegner mit X LP (X = Anzahl Abenteurer) auf dem nahesten freien Feld. Die platzierte Einheit ist diese Runde nicht mehr am Zug.",0],
"Treffsicher":[1,"Zeigen alle von dieser Einheit geworfenen Gegner-Kampfwürfel eine [1-Symbol]? Diese Einheit fügt Daedrischen Schaden zu.",0],
"Unbändig":[1,"Bevor diese Einheit Schaden zufügt, wirft 1 W6. Bei 3–6: Diese Einheit fügt Daedrischen Schaden zu und diese Einheit fügt zusätzlich jedem Abenteurer 1 Daedrischen Schaden zu. Seid ihr in Hochfels? Erhöht zusätzlich den Aufruhr um 1.",0],
"Unterwerfen":[1,"Bevor diese Einheit Schaden zufügt, verliert ihr Ziel Fokus in Höhe des Schadens, der zugefügt wird.",0],
"Verbrennen":[1,"Nachdem diese Einheit ihr Ziel bestimmt hat: Das Ziel verliert 1 Fokus, wirft 1 Gegenstand ab oder fügt sich selbst 1 Daedrischen Schaden zu.",0],
"Verfall":[0,"Fügt dieser Einheit am Ende ihres Zuges 1 Daedrischen Schaden zu.",0],
"Verfluchen":[0,"Nach der Aktivierung dieser Einheit erhält das Ziel den Zustand Verflucht.",0],
"Versteckt":[0,"Am Ende des Zuges dieser Einheit: Haben diesen Zug keine Einheiten Schaden erlitten? Diese Einheit erhält den Zustand Verborgen und heilt sich um 1 LP.",0],
"Verstümmeln":[0,"Nach der Aktivierung dieser Einheit erhält das Ziel den Zustand Verstümmelt.",0],
"Vision":[1,"Diese Einheit ignoriert Sichtbeschränkungen (sei es durch Effekte, oder durch Sichtweite).",0],
"Wechsel":[1,"Diese Einheit behandelt besetzte Felder als frei. Wenn sie sich auf ein besetztes Feld bewegt, stelle die dortige Einheit auf das Feld, von dem diese Einheit kam.",0],
"Zertrümmern":[0,"Das 1. Mal in jedem Zug, dass ein Abenteurer ohne [Hammer-Symbol] zu überlasten mit dieser Einheit interagiert: Dieser Abenteurer muss nach der Aktivierung 1 [Hammer-Symbol] aus einem Ausrüstungsplatz abwerfen.",0]};
const LOC={SM:["Sturmseher","Wenn diese Einheit dich als Ziel bestimmt: Erschöpfe eine vom Wetter abhängige Anzahl Würfel aus deinen Aktiv-Slots: Sonne: 1, Regen: 2, Hochwasser: 3."],MW:["Dämpfe","Nachdem eine feindliche Einheit mit dieser Einheit interagiert hat: Die feindliche Einheit erhält den Zustand Blind."],HO:["Anstiften","Nachdem diese Einheit besiegt wurde: Alle verbündeten Einheiten heilen sich um X LP (X = aktueller Aufruhr)."],HR:["Einfrieren","Wenn diese Einheit dich als Ziel bestimmt: Lege 1 Gegenstand aus deinen Ausrüstungsplätzen in deinen Rucksack. Befindet ihr euch gerade in einer belagerten Stadt, lege stattdessen alle Gegenstände in deinen Rucksack."],CY:["Festnehmen","Wenn diese Einheit dich als Ziel bestimmt: Erschöpfe 1 verfügbaren Fertigkeitswürfel. Sind die Verbleibenden des Kaiserreichs gerade dominant? Entkräfte den Würfel stattdessen."],VW:["Eisenhaut","Wenn eine nicht-angrenzende Einheit dieser Einheit Schaden zufügt: Erhöhe den Verteidigungswert dieser Einheit für diese Aktivierung um 1."]};
const ZST={"Benommen":"Eine benommene Einheit darf sich in ihrem Zug entweder bewegen oder Würfel werfen, nicht beides. Entfernt diesen Würfel am Ende ihres Zuges.","Blind":"Für eine blinde Einheit sind auch verbündete Einheiten anzielbar und sie hat eine Reichweite von 1. Sie darf nur die angrenzende Einheit mit den meisten LP anzielen. Nachdem ein blinder Gegner Schaden zufügt, entfernt diesen Würfel von ihm.","Furcht":"Ignoriert die Effekte aller Fertigkeiten einer sich fürchtenden Einheit. Dieser Effekt gilt nicht für Kampfwürfel und Fertigkeitswürfel, die sich bereits in den Aktiv-Slots oder der Erschöpfungsleiste befinden.","Verborgen":"Eine feindliche Einheit darf eine verborgene Einheit nur anzielen, wenn sie zu Beginn ihres Zuges angrenzend zur verborgenen Einheit stand. Entfernt diesen Würfel, sobald die verborgene Einheit Schaden zufügt.","Verflucht":"Fügt einer verfluchten Einheit zu Beginn ihres Zuges 1 Daedrischen Schaden zu.","Verstümmelt":"Wenn eine verstümmelte Einheit Kampfwürfel wirft, wird der gesamte geworfene Schaden auf die Hälfte (abgerundet) reduziert. Dieser Effekt gilt nicht für Daedrischen Schaden."};
const ZCUT=["Verborgen","Verflucht","Verstümmelt"];
function rsk(){const el=$("#sk"),u=S.u.find(x=>x.id===S.sel&&x.t==="e");if(!u){el.innerHTML="";return}
const toks=(u.sk||"").split(/[,•·]/).map(s=>s.trim()).filter(Boolean),adv=S.u.filter(x=>x.t==="a"),zs=new Set();let anyQ=false;
const head=`<h3>Fertigkeiten von ${esc(u.name)}${u.ty?" · "+esc(u.ty):""}</h3><p class="st">LP ${u.hp||"–"} · Kampf ${u.atk||"–"} · Reichweite ${u.rng} · Verteidigung ${u.def||"–"} · Stufe ${u.lvl}</p>`;
if(!toks.length){el.innerHTML=`<div class="sk">${head}<p class="mute" style="margin:0">Dieser Gegner hat keine Fertigkeiten.</p></div>`;return}
const cards=toks.map(tk=>{const m=tk.match(/^(.*?)(?:\s+(\d+))?$/),nm=m[1].trim(),nr=m[2],key=Object.keys(SKD).find(k=>k.toLowerCase()===nm.toLowerCase());
if(!key)return`<div class="e"><b>${esc(tk)}</b><div class="mute">Keine Beschreibung gespeichert. Sie steht auf dem Gegnerfertigkeiten-Bogen.</div></div>`;
const[q,tx,x]=SKD[key];let t=tx;if(x&&nr)t=t.replace(/\bX\b/g,nr);if(q)anyQ=true;
const cnt=/unbesiegter/.test(t)?adv.filter(a=>a.lp>0).length:adv.length;if(/Anzahl (feindlicher |unbesiegter )?Abenteurer/.test(t))t+=` Aktuell: X = ${cnt}.`;
let more="";if(key==="Einheimisch"){const p=u.prov;more=p&&LOC[p]?`<div class="loc"><b>${esc(LOC[p][0])}</b> (${esc(PROV[p])}): ${esc(LOC[p][1])}</div>`:Object.entries(LOC).map(([c,v])=>`<div class="loc"><b>${esc(v[0])}</b> (${esc(PROV[c])}): ${esc(v[1])}</div>`).join("");if(!(p&&LOC[p]))more='<div class="mute loc">Auf dem Chip steht kein Provinzcode, die Wirkung hängt von der gespielten Provinz ab:</div>'+more}
Object.keys(ZST).forEach(z=>{if((t+more).includes(z))zs.add(z)});
return`<div class="e"><b>${esc(key)}${nr?" "+esc(nr):""}${q?" ◇":""}</b><div>${esc(t).replace(/\[Apfel\]/g,APFEL)}</div>${more}</div>`}).join("");
const zh=zs.size?`<div class="e"><b>Zustände</b>${[...zs].map(z=>`<div class="loc"><b>${z}:</b> ${esc(ZST[z])}</div>`).join("")}${[...zs].some(z=>ZCUT.includes(z))?'<div class="mute loc">Bei Verborgen, Verflucht und Verstümmelt war der Text im Foto am Rand abgeschnitten und ist sinngemäß ergänzt.</div>':""}</div>`:"";
el.innerHTML=`<div class="sk">${head}${cards}${zh}${anyQ?'<p class="mute" style="margin:8px 0 0">◇ = Fertigkeit von Quest-Einheiten. Symbole in eckigen Klammern stehen für Symbole auf dem Bogen.</p>':""}</div>`}
