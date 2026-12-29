const protocols = [
 {name:"Universal Patient Care",category:"Universal",page:"19",summary:"Initial patient assessment, vital signs, oxygenation, monitoring and selection of an appropriate protocol.",points:["Assess and manage immediate life threats.","Obtain and trend vital signs; target SpO₂ 94–98% as listed in the protocol.","Obtain glucose, ECG/12-lead and EtCO₂ when indicated and within scope.","If no protocol fits, contact Medical Control.","EMT may acquire a 12-lead and report the printed interpretation text, but does not independently interpret it."]},
 {name:"Code Sepsis",category:"Universal",page:"22",summary:"Recognition and escalation pathway for suspected sepsis.",points:["Use Universal Patient Care and assess for suspected sepsis.","The protocol includes ECG/12-lead/EtCO₂ and advanced vascular access and fluid pathways.","Do not perform advanced-provider interventions outside your authorization."]},
 {name:"Adult Cardiac Arrest",category:"Cardiac",page:"23",summary:"Cardiac arrest response pathway.",points:["Use current resuscitation training and the complete protocol.","This starter app does not reproduce the full arrest algorithm."]},
 {name:"Bradycardia",category:"Cardiac",page:"28",summary:"Symptomatic bradycardia assessment and escalation.",points:["Assess perfusion and symptoms, not heart rate alone.","Advanced medication and pacing interventions are provider-level specific."]},
 {name:"Chest Pain / ACS",category:"Cardiac",page:"32",summary:"Assessment and treatment pathway for suspected acute coronary syndrome.",points:["Assess history, symptoms and cardiac risk factors.","Protocol lists aspirin 324 mg chewable PO.","Obtain ECG/12-lead/EtCO₂ within scope.","Nitroglycerin pathway is conditional: SBP above 100, with contraindication screening and reassessment.","Follow the applicable county destination policy for STEMI."]},
 {name:"Adult Airway",category:"Respiratory",page:"33",summary:"Airway assessment, basic airway maneuvers and ventilation support.",points:["Assess airway, respiratory rate, effort and adequacy.","Use positioning, airway maneuvers, adjuncts and BVM as indicated and within scope.","Follow obstruction management guidance and maintain spinal precautions when indicated.","Advanced airway procedures are not EMT actions unless specifically authorized by protocol and credentialing."]},
 {name:"Adult Failed Airway",category:"Respiratory",page:"34",summary:"Escalation when initial airway management is unsuccessful.",points:["Use the complete protocol and your agency's airway authorization.","This starter app does not reproduce the full failed-airway algorithm."]},
 {name:"Reactive Airway Disease",category:"Respiratory",page:"35",summary:"Assessment and treatment pathway for asthma/COPD-type bronchospasm.",points:["Assess respiratory effort, ability to speak, lung sounds, SpO₂ and mental status.","Protocol lists patient-prescribed MDI, albuterol 2.5 mg SVN and ipratropium 0.5 mg SVN in the EMT pathway.","Consider CPAP early for severe respiratory distress when authorized and trained.","Hypotension and refractory symptoms trigger escalation to higher provider levels."]},
 {name:"Pulmonary Edema",category:"Respiratory",page:"36",summary:"Assessment and escalation pathway for suspected pulmonary edema.",points:["Assess respiratory distress, crackles, orthopnea, perfusion and mental status.","Protocol identifies early CPAP for severe distress in the EMT pathway.","Nitroglycerin is conditional and requires BP and contraindication screening.","Advanced medication pathways are provider-level specific."]},
 {name:"Abdominal Pain",category:"Medical",page:"37",summary:"History and assessment of abdominal pain and associated symptoms.",points:["Obtain a focused history including OPQRST, relevant medical/surgical history and medications.","Assess for vomiting, bleeding, pregnancy possibility when relevant, fever and associated symptoms.","Protocol includes an EMT antiemetic pathway; verify exact indication and authorization in the full page.","Consider serious causes and transport needs; contact Medical Control when indicated."]},
 {name:"Allergic Reaction / Anaphylaxis",category:"Medical",page:"38",summary:"Recognition and treatment pathway for allergic reactions and anaphylaxis.",points:["Assess airway, breathing, circulation and involvement of multiple body systems.","Protocol includes an EMT epinephrine IM pathway for anaphylaxis and bronchodilator options.","Do not delay escalation for airway compromise or shock.","Continue monitoring after apparent improvement; follow the complete protocol."]}
];
const meds = [
 {name:"Aspirin",page:"170",summary:"Antiplatelet medication listed in the suspected ACS pathway.",details:["Protocol lists adult 324 mg chewable PO (four 81 mg tablets; up to 325 mg).","Check known hypersensitivity and protocol exclusions.","Confirm patient eligibility and agency authorization in the complete medication page."],level:"EMT pathway listed"},
 {name:"Albuterol",page:"171–172",summary:"Bronchodilator for reversible obstructive airway bronchospasm.",details:["Protocol lists 1–2 puffs of the patient's own MDI and 2.5 mg SVN in the EMT pathway with required training where specified.","Monitor response, heart rate, blood pressure and adverse effects.","Use the complete formulary for indications, precautions and repeat/continuous dosing."],level:"EMT; training conditions apply"},
 {name:"Epinephrine IM",page:"183",summary:"Medication used in the allergic reaction/anaphylaxis pathway.",details:["The formulary and anaphylaxis protocol have specific concentration, dose, route, repeat and provider-level requirements.","This app intentionally does not turn the OCR-extracted dose into a stand-alone administration instruction.","Open and verify the exact current protocol page and agency authorization before any clinical use."],level:"Protocol-specific"},
 {name:"Oral Glucose",page:"187",summary:"Oral glucose for a conscious patient able to swallow with suspected hypoglycemia.",details:["Protocol lists one tube PO between cheek and gum.","Do not give orally to an unconscious patient or someone unable to swallow safely.","Recheck glucose and follow the complete protocol."],level:"EMT pathway listed"},
 {name:"Naloxone",page:"200",summary:"Opioid antagonist used with airway and ventilation support.",details:["Support airway and ventilation; naloxone does not replace ventilation.","Titrate to adequate respiratory effort per protocol and provider authorization.","Be prepared for vomiting, agitation and acute withdrawal.","Use exact dose, route and repeat interval from the current formulary."],level:"Multiple provider levels"},
 {name:"Nitroglycerin",page:"201",summary:"Vasodilator listed for selected ACS/angina and pulmonary edema pathways.",details:["Protocol lists 0.4 mg SL every 3–5 minutes when SBP is above 100, subject to patient prescription and pathway.","Screen for recent PDE-5 medication use and other contraindications.","Monitor closely for hypotension; follow county destination guidance where applicable."],level:"Conditional EMT pathway"},
 {name:"Ondansetron",page:"204–205",summary:"Antiemetic listed in selected nausea/vomiting pathways.",details:["Protocol includes 4 mg SL with specialized training for specified indications.","Check contraindications, interactions and patient-specific precautions in the full formulary.","Do not assume every nausea presentation qualifies."],level:"EMT; specialized training"}
];
const cards = [
 ["What SpO₂ target is listed in Universal Patient Care?","94–98%."],
 ["What dose of albuterol SVN is listed in the Reactive Airway EMT pathway?","2.5 mg SVN; verify training and authorization requirements in the complete protocol."],
 ["What should you assess before treating respiratory distress?","Airway, respiratory rate and effort, adequacy, lung sounds, SpO₂, mental status and vital signs."],
 ["What is an important nitroglycerin safety check?","Blood pressure and contraindications, including recent PDE-5 medication use."],
 ["What is the priority in suspected opioid overdose?","Airway and ventilation support. Naloxone does not replace ventilation."]
];
const scenarios = {
 resp:{title:"58-year-old with difficulty breathing",text:"You arrive to find a patient sitting upright, wheezing, speaking in short sentences and using accessory muscles. The patient has asthma and reports using their inhaler without relief.",guide:["Scene safety, BSI/PPE and initial impression.","Primary assessment: airway, breathing, circulation, mental status and life threats.","Assess respiratory rate/effort, lung sounds, SpO₂ and vital signs.","Follow the Reactive Airway Disease protocol and stay within your authorized scope.","Reassess response, document and make an appropriate transport/escalation decision."]},
 acs:{title:"61-year-old with chest pressure",text:"A patient reports new central chest pressure with nausea and sweating. They are alert and anxious. You have not yet obtained vital signs.",guide:["Scene safety and primary assessment; identify immediate life threats.","OPQRST/SAMPLE, relevant cardiac history and risk factors.","Obtain vital signs and ECG/12-lead within scope; report findings as authorized.","Follow Chest Pain/ACS protocol; aspirin and nitroglycerin have eligibility and contraindication checks.","Reassess, consider STEMI destination policy and provide a clear handoff."]},
 allergy:{title:"34-year-old after an insect sting",text:"A patient has widespread hives, lip swelling, nausea and difficulty breathing after an insect sting.",guide:["Recognize a potentially life-threatening allergic reaction with multiple systems involved.","Assess airway, breathing, circulation, mental status and vital signs.","Follow the Allergic Reaction/Anaphylaxis protocol; use epinephrine only as authorized and trained.","Prepare for deterioration, request ALS/appropriate resources and transport promptly.","Reassess continuously and monitor after apparent improvement per protocol."]}
};
let activeFilter="all", activeCard=0, activeCounty="Regional";
let activeFilter="all", activeCard=0, 

const countySelect=document.createElement("select");
countySelect.className="search";
countySelect.innerHTML=`
<option value="Regional">Regional Protocols</option>
<option value="Kitsap">Kitsap County</option>
<option value="Mason">Mason County</option>
`;
const protocolSearch=$("#protocolSearch");
protocolSearch.parentNode.insertBefore(countySelect,protocolSearch);

countySelect.addEventListener("change",()=>{
 activeCounty=countySelect.value;
 renderProtocols();
});
const $=s=>document.querySelector(s);
function go(page){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id===page));document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.page===page));window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
function renderProtocols(){
 const q=$("#protocolSearch").value.toLowerCase(); const list=$("#protocolList"); list.innerHTML="";
 protocols.filter(p=>
 (activeFilter==="all"||p.category===activeFilter)&&
 ((p.scope||"Regional")==="Regional"|| (p.scope||"Regional")===activeCounty)&&
 (`${p.name} ${p.summary} ${p.category}`).toLowerCase().includes(q)
).forEach(p=>{
  const b=document.createElement("button");b.className="list-card";b.innerHTML=`<span class="tag">P. ${p.page}</span><b>${p.name}</b><small>${p.category} • ${p.summary}</small>`;b.addEventListener("click",()=>showProtocol(p));list.appendChild(b);
 });
}
function showProtocol(p){const d=$("#protocolDetail");d.classList.remove("hidden");d.innerHTML=`<h3>${p.name} <span class="tag">PAGE ${p.page}</span></h3><p>${p.summary}</p><ul>${p.points.map(x=>`<li>${x}</li>`).join("")}</ul><p class="small muted">Study summary only. Consult the complete source protocol and current agency direction.</p>`;d.scrollIntoView({behavior:"smooth",block:"nearest"});}
$("#protocolSearch").addEventListener("input",renderProtocols);
$("#protocolFilters").addEventListener("click",e=>{if(e.target.dataset.filter){activeFilter=e.target.dataset.filter;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x===e.target));renderProtocols();}});
function renderMeds(){const q=$("#medSearch").value.toLowerCase();const list=$("#medList");list.innerHTML="";meds.filter(m=>(m.name+" "+m.summary).toLowerCase().includes(q)).forEach(m=>{const b=document.createElement("button");b.className="list-card";b.innerHTML=`<span class="tag">P. ${m.page}</span><b>${m.name}</b><small>${m.summary}</small>`;b.addEventListener("click",()=>{const d=$("#medDetail");d.classList.remove("hidden");d.innerHTML=`<h3>${m.name}</h3><p>${m.summary}</p><ul>${m.details.map(x=>`<li>${x}</li>`).join("")}</ul><p><strong>Provider note:</strong> ${m.level}</p><p class="small muted">This is not a medication administration reference. Verify the full current formulary.</p>`;d.scrollIntoView({behavior:"smooth",block:"nearest"});});list.appendChild(b);});}
$("#medSearch").addEventListener("input",renderMeds);
function renderCard(){const c=cards[activeCard];$("#cardCounter").textContent=`CARD ${activeCard+1} OF ${cards.length}`;$("#cardQuestion").textContent=c[0];$("#cardAnswer").textContent=c[1];$("#cardAnswer").classList.add("hidden");$("#flipCard").textContent="Reveal answer";}
$("#flipCard").addEventListener("click",()=>{const a=$("#cardAnswer");a.classList.toggle("hidden");$("#flipCard").textContent=a.classList.contains("hidden")?"Reveal answer":"Hide answer";});
$("#prevCard").addEventListener("click",()=>{activeCard=(activeCard+cards.length-1)%cards.length;renderCard();});
$("#nextCard").addEventListener("click",()=>{activeCard=(activeCard+1)%cards.length;renderCard();});
function renderScenario(){const s=scenarios[$("#scenarioSelect").value];$("#scenarioTitle").textContent=s.title;$("#scenarioText").textContent=s.text;$("#scenarioGuide").classList.add("hidden");$("#scenarioGuide").innerHTML=`<h3>Study checklist</h3><ol>${s.guide.map(x=>`<li>${x}</li>`).join("")}</ol><p class="small muted">Self-review aid, not an official practical examination rubric.</p>`;}
$("#scenarioSelect").addEventListener("change",renderScenario);
$("#showScenarioGuide").addEventListener("click",()=>$("#scenarioGuide").classList.toggle("hidden"));
renderProtocols();renderMeds();renderCard();renderScenario();
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
function updateConnection(){const el=$("#connectionState");const on=navigator.onLine;el.textContent=on?"ONLINE":"OFFLINE";el.classList.toggle("off",!on);}
window.addEventListener("online",updateConnection);window.addEventListener("offline",updateConnection);updateConnection();
