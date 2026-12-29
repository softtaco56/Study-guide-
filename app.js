
"use strict";

/* =========================================================
   KITSAP–MASON EMS
   Study application — not for patient care.
   ========================================================= */

const $ = (selector) => document.querySelector(selector);

let activeFilter = "all";
let activeCounty = "Regional";
let activeCard = 0;
let currentScenario = "resp";
let cardFlipped = false;

/* ---------- SAFE PROGRESS STORAGE ---------- */

const STORAGE_KEY = "kitsapMasonEMSProgress";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
      completedCards: [],
      completedScenarios: []
    };
  } catch {
    return {
      completedCards: [],
      completedScenarios: []
    };
  }
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn("Progress could not be saved.", error);
  }
}

/* ---------- PROTOCOL LIBRARY ---------- */

const protocols = [
  {
    name: "Universal Patient Care",
    category: "Universal",
    page: "19",
    scope: "Regional",
    summary: "Initial patient assessment, vital signs, oxygenation, monitoring and selection of an appropriate protocol.",
    points: [
      "Assess scene safety and use appropriate PPE.",
      "Identify and manage immediate life threats.",
      "Obtain a focused history and physical assessment.",
      "Obtain and trend vital signs.",
      "Consider glucose, ECG and EtCO₂ when indicated and within scope.",
      "Reassess the patient and document changes.",
      "Contact Medical Control when required."
    ]
  },
  {
    name: "Code Sepsis",
    category: "Medical",
    page: "22",
    scope: "Regional",
    summary: "Recognition of possible sepsis and early notification.",
    points: [
      "Look for possible infection and signs of systemic illness.",
      "Assess mental status and vital signs.",
      "Consider the complete patient presentation.",
      "Identify possible signs of poor perfusion.",
      "Notify the receiving facility of suspected sepsis.",
      "Follow the complete current protocol."
    ]
  },
  {
    name: "Adult Cardiac Arrest",
    category: "Cardiac",
    page: "23",
    scope: "Regional",
    summary: "Recognition and management of adult cardiac arrest.",
    points: [
      "Confirm unresponsiveness and abnormal or absent breathing.",
      "Activate the emergency response and obtain an AED.",
      "Begin high-quality CPR.",
      "Minimize interruptions in compressions.",
      "Follow AED prompts and applicable protocols.",
      "Coordinate with ALS and Medical Control as appropriate."
    ]
  },
  {
    name: "Bradycardia",
    category: "Cardiac",
    page: "28",
    scope: "Regional",
    summary: "Assessment of a patient with an abnormally slow heart rate.",
    points: [
      "Assess airway, breathing and circulation.",
      "Determine whether the patient is symptomatic.",
      "Assess perfusion and mental status.",
      "Obtain and trend vital signs.",
      "Consider causes and associated symptoms.",
      "Request ALS when indicated."
    ]
  },
  {
    name: "Chest Pain / ACS",
    category: "Cardiac",
    page: "32",
    scope: "Regional",
    summary: "Assessment of possible acute coronary syndrome.",
    points: [
      "Assess the character and onset of discomfort.",
      "Ask about associated symptoms.",
      "Obtain vital signs and relevant history.",
      "Consider cardiac monitoring and 12-lead ECG when available and indicated.",
      "Follow medication protocols and contraindications.",
      "Reassess and communicate changes."
    ]
  },
  {
    name: "Adult Airway",
    category: "Respiratory",
    page: "33",
    scope: "Regional",
    summary: "Assessment and management of adult airway problems.",
    points: [
      "Assess airway patency.",
      "Evaluate respiratory effort and effectiveness.",
      "Position and open the airway as appropriate.",
      "Provide oxygen or ventilation support when indicated.",
      "Monitor oxygen saturation and patient response.",
      "Reassess frequently."
    ]
  },
  {
    name: "Adult Failed Airway",
    category: "Respiratory",
    page: "34",
    scope: "Regional",
    summary: "Recognition of an airway that cannot be adequately maintained or managed.",
    points: [
      "Recognize inadequate ventilation or oxygenation.",
      "Call for additional resources and ALS.",
      "Use airway maneuvers and equipment within scope.",
      "Monitor ventilation effectiveness.",
      "Follow the complete failed-airway protocol."
    ]
  },
  {
    name: "Reactive Airway Disease",
    category: "Respiratory",
    page: "35",
    scope: "Regional",
    summary: "Assessment of wheezing and possible bronchospasm.",
    points: [
      "Assess respiratory effort, lung sounds and air movement.",
      "Ask about asthma, COPD and prescribed medications.",
      "Assess oxygen saturation and vital signs.",
      "Assist with medications only as permitted by protocol.",
      "Reassess response to treatment.",
      "Watch for fatigue and worsening respiratory distress."
    ]
  },
  {
    name: "Pulmonary Edema",
    category: "Respiratory",
    page: "36",
    scope: "Regional",
    summary: "Recognition of possible fluid accumulation in the lungs.",
    points: [
      "Assess respiratory distress and lung sounds.",
      "Ask about cardiac history and associated symptoms.",
      "Assess oxygenation and perfusion.",
      "Position the patient as tolerated.",
      "Request ALS and follow the applicable protocol.",
      "Monitor for deterioration."
    ]
  },
  {
    name: "Abdominal Pain",
    category: "Medical",
    page: "37",
    scope: "Regional",
    summary: "Assessment of abdominal discomfort and possible underlying causes.",
    points: [
      "Determine onset, location and character of pain.",
      "Ask about nausea, vomiting and other symptoms.",
      "Assess for signs of shock.",
      "Obtain relevant medical and medication history.",
      "Avoid unnecessary delay in transport when serious illness is suspected.",
      "Reassess during transport."
    ]
  },
  {
    name: "Allergic Reaction / Anaphylaxis",
    category: "Medical",
    page: "38",
    scope: "Regional",
    summary: "Recognition of allergic reactions and potentially life-threatening anaphylaxis.",
    points: [
      "Identify possible allergen exposure.",
      "Assess airway, breathing and circulation.",
      "Look for swelling, hives and signs of poor perfusion.",
      "Recognize that anaphylaxis can occur without skin findings.",
      "Follow medication indications and contraindications in the protocol.",
      "Request ALS when indicated."
    ]
  }
];

/* ---------- MEDICATION LIBRARY ---------- */

const meds = [
  {
    name: "Aspirin",
    page: "170",
    purpose: "Suspected acute coronary syndrome and certain chest pain presentations.",
    category: "Cardiac",
    reminders: [
      "Check allergies and contraindications.",
      "Follow the current protocol for indications and administration.",
      "Document administration and patient response."
    ]
  },
  {
    name: "Albuterol",
    page: "171–172",
    purpose: "Bronchospasm and wheezing associated with reactive airway disease.",
    category: "Respiratory",
    reminders: [
      "Assess lung sounds and respiratory effort.",
      "Check medication history and contraindications.",
      "Monitor response and possible side effects.",
      "Use the exact dose and route listed in the current formulary."
    ]
  },
  {
    name: "Epinephrine IM",
    page: "183",
    purpose: "Anaphylaxis and other protocol-defined emergencies.",
    category: "Emergency",
    reminders: [
      "Recognize signs of anaphylaxis.",
      "Check concentration, route and indications.",
      "Monitor airway, breathing, circulation and response.",
      "Follow the exact protocol for dosing."
    ]
  },
  {
    name: "Oral Glucose",
    page: "187",
    purpose: "Certain patients with suspected hypoglycemia.",
    category: "Medical",
    reminders: [
      "Assess blood glucose when possible.",
      "Evaluate ability to safely swallow and protect the airway.",
      "Follow protocol indications and contraindications.",
      "Reassess mental status and glucose as directed."
    ]
  },
  {
    name: "Naloxone",
    page: "200",
    purpose: "Suspected opioid-related respiratory depression or overdose.",
    category: "Emergency",
    reminders: [
      "Support airway and ventilation first.",
      "Assess respiratory rate and effectiveness.",
      "Follow protocol indications and dosing.",
      "Monitor for recurrent respiratory depression."
    ]
  },
  {
    name: "Nitroglycerin",
    page: "201",
    purpose: "Certain patients with suspected cardiac chest pain.",
    category: "Cardiac",
    reminders: [
      "Check blood pressure.",
      "Check for contraindications and interacting medications.",
      "Follow the current protocol.",
      "Reassess blood pressure and symptoms."
    ]
  },
  {
    name: "Ondansetron",
    page: "204–205",
    purpose: "Nausea and vomiting when indicated by protocol.",
    category: "Medical",
    reminders: [
      "Assess nausea and vomiting.",
      "Review contraindications and medication history.",
      "Follow the protocol for route and dose.",
      "Reassess symptoms."
    ]
  }
];

/* ---------- FLASHCARD LIBRARY ---------- */

const cards = [
  {
    q: "What is the first priority when arriving at a scene?",
    a: "Scene safety. Assess hazards and use appropriate PPE before approaching."
  },
  {
    q: "What does BSI stand for?",
    a: "Body Substance Isolation."
  },
  {
    q: "What does ABC stand for?",
    a: "Airway, Breathing and Circulation."
  },
  {
    q: "What does AVPU stand for?",
    a: "Alert, Verbal, Painful, Unresponsive."
  },
  {
    q: "What does SAMPLE help you remember?",
    a: "Signs and symptoms, Allergies, Medications, Past medical history, Last oral intake, Events leading up to the illness or injury."
  },
  {
    q: "What does OPQRST help assess?",
    a: "Onset, Provocation/Palliation, Quality, Region/Radiation, Severity and Time."
  },
  {
    q: "What is the purpose of a primary assessment?",
    a: "Identify and manage immediate life threats."
  },
  {
    q: "What is a chief complaint?",
    a: "The main reason the patient called for help, usually described in their own words."
  },
  {
    q: "Why do EMTs reassess patients?",
    a: "To identify improvement, deterioration or changes in the patient's condition."
  },
  {
    q: "What is perfusion?",
    a: "Delivery of oxygenated blood to body tissues."
  },
  {
    q: "What does cyanosis mean?",
    a: "A bluish discoloration that may indicate inadequate oxygenation or circulation."
  },
  {
    q: "What does tachycardia mean?",
    a: "An abnormally fast heart rate."
  },
  {
    q: "What does bradycardia mean?",
    a: "An abnormally slow heart rate."
  },
  {
    q: "What does tachypnea mean?",
    a: "Abnormally rapid breathing."
  },
  {
    q: "What does dyspnea mean?",
    a: "Difficulty or uncomfortable breathing."
  },
  {
    q: "What is hypoxia?",
    a: "Inadequate oxygen supply at the tissue level."
  },
  {
    q: "What does SpO2 measure?",
    a: "An estimate of the percentage of hemoglobin saturated with oxygen."
  },
  {
    q: "What can pulse oximetry fail to tell you?",
    a: "It does not tell you whether the patient is ventilating adequately or whether tissues are receiving enough oxygen."
  },
  {
    q: "What is ventilation?",
    a: "Movement of air into and out of the lungs."
  },
  {
    q: "What is the difference between ventilation and oxygenation?",
    a: "Ventilation moves air and removes carbon dioxide. Oxygenation is the process of supplying oxygen to the blood and tissues."
  },
  {
    q: "What is an important sign of increased work of breathing?",
    a: "Accessory muscle use, retractions, tripod positioning or inability to speak normally."
  },
  {
    q: "What is the purpose of a bag-valve mask?",
    a: "To provide positive-pressure ventilation to a patient who is not breathing adequately."
  },
  {
    q: "What should you assess before assisting with an inhaler?",
    a: "The patient's condition, medication, prescription or authorization, indications and contraindications under protocol."
  },
  {
    q: "What is a common concern in a patient with severe asthma?",
    a: "Respiratory fatigue and failure. Worsening air movement can be a dangerous sign."
  },
  {
    q: "What is cardiac arrest?",
    a: "The loss of effective cardiac function, resulting in no effective circulation."
  },
  {
    q: "What is the priority in adult cardiac arrest?",
    a: "High-quality CPR, early defibrillation when indicated and following the cardiac arrest protocol."
  },
  {
    q: "What does AED stand for?",
    a: "Automated External Defibrillator."
  },
  {
    q: "What is the purpose of an AED?",
    a: "It analyzes the heart rhythm and advises whether a shock is indicated."
  },
  {
    q: "Why should interruptions in chest compressions be minimized?",
    a: "Interruptions reduce blood flow to the heart and brain."
  },
  {
    q: "What is ROSC?",
    a: "Return of Spontaneous Circulation."
  },
  {
    q: "What is acute coronary syndrome?",
    a: "A group of conditions caused by reduced blood flow to the heart muscle."
  },
  {
    q: "Name possible symptoms of a heart attack.",
    a: "Chest pressure or discomfort, shortness of breath, sweating, nausea, fatigue or discomfort in the arm, jaw, back or neck."
  },
  {
    q: "Can a patient have a heart attack without chest pain?",
    a: "Yes. Some patients have atypical symptoms or no chest discomfort."
  },
  {
    q: "What does a 12-lead ECG help evaluate?",
    a: "The electrical activity of the heart and possible signs of cardiac injury or other abnormalities."
  },
  {
    q: "What is hypoglycemia?",
    a: "Low blood glucose."
  },
  {
    q: "What are possible signs of hypoglycemia?",
    a: "Sweating, shakiness, confusion, weakness, altered mental status or seizures."
  },
  {
    q: "What is hyperglycemia?",
    a: "High blood glucose."
  },
  {
    q: "What is anaphylaxis?",
    a: "A severe, potentially life-threatening systemic allergic reaction."
  },
  {
    q: "Can anaphylaxis occur without hives?",
    a: "Yes. Absence of skin symptoms does not rule out anaphylaxis."
  },
  {
    q: "What is the priority in suspected anaphylaxis?",
    a: "Rapid assessment and management of airway, breathing and circulation while following the applicable protocol."
  },
  {
    q: "What is shock?",
    a: "A state in which the circulatory system cannot provide adequate oxygen and nutrients to tissues."
  },
  {
    q: "Name possible signs of shock.",
    a: "Altered mental status, pale or cool skin, weakness, rapid pulse or other signs of poor perfusion."
  },
  {
    q: "What is the purpose of a tourniquet?",
    a: "To control life-threatening external extremity bleeding when indicated."
  },
  {
    q: "When should a tourniquet be considered?",
    a: "For life-threatening extremity bleeding when direct pressure or other appropriate measures are insufficient or impractical."
  },
  {
    q: "What does DCAP-BTLS stand for?",
    a: "Deformities, Contusions, Abrasions, Punctures/Penetrations, Burns, Tenderness, Lacerations and Swelling."
  },
  {
    q: "What does C-spine refer to?",
    a: "The cervical spine, or neck portion of the spine."
  },
  {
    q: "What is the purpose of spinal motion restriction?",
    a: "To reduce unnecessary movement when spinal injury is suspected and restriction is indicated."
  },
  {
    q: "What is the Glasgow Coma Scale used for?",
    a: "Assessing level of consciousness using eye, verbal and motor responses."
  },
  {
    q: "What is the purpose of a trauma assessment?",
    a: "Identify life threats and injuries, prioritize treatment and transport."
  },
  {
    q: "What is the most important thing when communicating with a patient?",
    a: "Listen, explain what you are doing, show respect and maintain a calm professional approach."
  }
];

/* ---------- SCENARIO TRAINER ---------- */

const scenarios = {
  resp: {
    title: "Scenario 1 — Respiratory Distress",
    text: "You arrive at a home for a 58-year-old male with severe difficulty breathing. He is sitting upright, using accessory muscles and speaking only a few words at a time. His skin is cool and clammy. He reports a history of asthma.",
    answer: "Consider severe respiratory distress. Assess airway, breathing, lung sounds, respiratory effort, mental status and oxygenation. Provide appropriate support within your scope, request ALS when indicated, follow the respiratory protocol and reassess frequently.",
    guide: [
      "BSI and scene safety.",
      "Initial impression and primary assessment.",
      "Assess airway, breathing and circulation.",
      "Obtain vital signs and oxygen saturation.",
      "Obtain SAMPLE and OPQRST history.",
      "Identify respiratory distress and possible deterioration.",
      "Provide care within scope and protocol.",
      "Request ALS and prepare for transport.",
      "Reassess and give a clear handoff."
    ]
  },
  acs: {
    title: "Scenario 2 — Chest Pain",
    text: "A 62-year-old patient reports pressure in the center of the chest. The discomfort began while walking and is accompanied by nausea and sweating. The patient has a history of high blood pressure.",
    answer: "Consider acute coronary syndrome. Assess ABCs, obtain vital signs, evaluate symptoms and history, request ALS when indicated, and follow the chest pain protocol. Check medication contraindications before any medication assistance or administration.",
    guide: [
      "Scene safety and primary assessment.",
      "Assess airway, breathing and circulation.",
      "Use OPQRST to evaluate chest discomfort.",
      "Obtain SAMPLE history and medication list.",
      "Obtain and trend vital signs.",
      "Consider ECG resources when available and indicated.",
      "Follow the chest pain protocol.",
      "Reassess and communicate with the receiving facility."
    ]
  },
  allergy: {
    title: "Scenario 3 — Anaphylaxis",
    text: "A 25-year-old patient develops widespread hives, facial swelling and difficulty breathing after eating. The patient appears anxious and is becoming increasingly weak.",
    answer: "Suspect anaphylaxis. Assess airway, breathing and circulation immediately. Request ALS, follow the current anaphylaxis protocol and monitor for rapid deterioration.",
    guide: [
      "Scene safety and primary assessment.",
      "Assess airway for swelling or obstruction.",
      "Assess breathing and circulation.",
      "Identify possible allergen exposure.",
      "Obtain vital signs.",
      "Recognize possible anaphylaxis.",
      "Follow medication protocol and request ALS.",
      "Reassess frequently and prepare for rapid transport."
    ]
  },
  stroke: {
    title: "Scenario 4 — Possible Stroke",
    text: "A 71-year-old patient is found with facial droop and difficulty speaking. The spouse reports the patient was normal earlier this morning but is unsure of the exact time symptoms began.",
    answer: "Suspect stroke. Determine last known well, assess airway and circulation, perform the appropriate stroke assessment, check glucose when indicated, request ALS as appropriate and follow the destination protocol.",
    guide: [
      "Scene safety and primary assessment.",
      "Determine last known well.",
      "Assess speech, facial symmetry and arm movement.",
      "Check glucose when indicated.",
      "Obtain vital signs.",
      "Identify anticoagulant use and relevant history.",
      "Follow the applicable stroke and destination protocol.",
      "Communicate last known well to the receiving facility."
    ]
  },
  overdose: {
    title: "Scenario 5 — Possible Opioid Overdose",
    text: "You find an unresponsive adult with slow, ineffective breathing. A family member reports a history of opioid use. Drug paraphernalia is nearby.",
    answer: "Suspect opioid toxicity with respiratory depression. Manage airway and ventilation first, request ALS, follow the naloxone protocol and monitor for changes or recurrent respiratory depression.",
    guide: [
      "Scene safety, including potential exposure hazards.",
      "Assess responsiveness and breathing.",
      "Open and manage the airway.",
      "Provide ventilation support as indicated.",
      "Request ALS and obtain an AED.",
      "Follow the naloxone protocol.",
      "Monitor respiratory status and mental status.",
      "Reassess and prepare for transport."
    ]
  },
  trauma: {
    title: "Scenario 6 — Serious Bleeding",
    text: "You arrive at a worksite where an adult has a deep injury to the leg with heavy bleeding. The patient is pale, anxious and weak.",
    answer: "Recognize life-threatening bleeding and possible shock. Control bleeding immediately using appropriate measures, assess ABCs, request ALS and rapidly transport according to protocol.",
    guide: [
      "Scene safety and appropriate PPE.",
      "Identify and control life-threatening bleeding.",
      "Assess airway, breathing and circulation.",
      "Evaluate perfusion and signs of shock.",
      "Perform a focused trauma assessment.",
      "Request ALS when indicated.",
      "Reassess bleeding control and vital signs.",
      "Prepare for rapid transport."
    ]
  },
  cardiac: {
    title: "Scenario 7 — Cardiac Arrest",
    text: "You arrive to find an adult unresponsive and not breathing normally. A family member says the patient suddenly collapsed.",
    answer: "Recognize possible cardiac arrest. Activate the response, begin high-quality CPR, apply the AED as soon as available and follow the cardiac arrest protocol.",
    guide: [
      "Scene safety and responsiveness assessment.",
      "Recognize abnormal or absent breathing.",
      "Activate emergency response and obtain AED.",
      "Begin high-quality CPR.",
      "Apply AED and follow prompts.",
      "Minimize interruptions.",
      "Coordinate with additional responders.",
      "Follow the current cardiac arrest protocol."
    ]
  },
  diabetic: {
    title: "Scenario 8 — Altered Mental Status",
    text: "You are called for a 54-year-old patient who is confused, sweaty and acting unusually. A family member says the patient has diabetes.",
    answer: "Consider hypoglycemia and other causes of altered mental status. Assess ABCs, obtain vital signs and glucose when indicated, assess ability to swallow and protect the airway, and follow the applicable protocol.",
    guide: [
      "Scene safety and primary assessment.",
      "Assess airway, breathing and circulation.",
      "Determine level of consciousness.",
      "Obtain vital signs.",
      "Check blood glucose when indicated.",
      "Obtain medication and medical history.",
      "Follow the hypoglycemia or altered mental status protocol.",
      "Reassess and document patient response."
    ]
  }
};

/* ---------- GENERAL HELPERS ---------- */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function setText(selector, value) {
  const element = $(selector);
  if (element) element.textContent = value;
}

/* ---------- NAVIGATION ---------- */

function go(page) {
  document.querySelectorAll(".page").forEach((section) => {
    section.classList.add("hidden");
  });

  const target = $("#" + page);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.page === page);
  });

  if (page === "home") renderProgress();
  if (page === "protocols") renderProtocols();
  if (page === "medmap") renderMeds();
  if (page === "flashcards") renderCard();
  if (page === "scenarios") renderScenario();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.go = go;

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-page]");
  if (nav) {
    go(nav.dataset.page);
  }
});

/* ---------- COUNTY SELECTOR ---------- */

function setupCountySelector() {
  const protocolSearch = $("#protocolSearch");
  if (!protocolSearch || $("#countySelect")) return;

  const select = document.createElement("select");
  select.id = "countySelect";
  select.className = "search";
  select.setAttribute("aria-label", "Choose protocol area");

  select.innerHTML = `
    <option value="Regional">Regional Protocols</option>
    <option value="Kitsap">Kitsap County</option>
    <option value="Mason">Mason County</option>
  `;

  protocolSearch.parentNode.insertBefore(select, protocolSearch);

  select.addEventListener("change", () => {
    activeCounty = select.value;
    renderProtocols();
  });
}

/* ---------- PROTOCOL EXPLORER ---------- */

function setupProtocolFilters() {
  const container = $("#protocolFilters");
  if (!container) return;

  const categories = [
    "all",
    ...new Set(protocols.map((protocol) => protocol.category))
  ];

  container.innerHTML = categories.map((category) => `
    <button class="chip ${category === activeFilter ? "active" : ""}"
      type="button"
      data-filter="${escapeHTML(category)}">
      ${category === "all" ? "All" : escapeHTML(category)}
    </button>
  `).join("");

  container.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      setupProtocolFilters();
      renderProtocols();
    });
  });
}

function renderProtocols() {
  const list = $("#protocolList");
  if (!list) return;

  const search = ($("#protocolSearch")?.value || "").toLowerCase();

  const visible = protocols.filter((protocol) => {
    const countyMatch =
      activeCounty === "Regional" ||
      protocol.scope === "Regional" ||
      protocol.scope === activeCounty;

    const categoryMatch =
      activeFilter === "all" ||
      protocol.category === activeFilter;

    const searchMatch =
      `${protocol.name} ${protocol.summary} ${protocol.category}`
        .toLowerCase().includes(search);

    return countyMatch && categoryMatch && searchMatch;
  });

  list.innerHTML = "";

  if (visible.length === 0) {
    list.innerHTML = `<p>No matching protocols found.</p>`;
    return;
  }

  visible.forEach((protocol) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "list-card";
    button.innerHTML = `
      <strong>${escapeHTML(protocol.name)}</strong>
      <span>${escapeHTML(protocol.category)} · Page ${escapeHTML(protocol.page)}</span>
      <p>${escapeHTML(protocol.summary)}</p>
    `;

    button.addEventListener("click", () => showProtocol(protocol));
    list.appendChild(button);
  });

  if (activeCounty !== "Regional") {
    const note = document.createElement("p");
    note.className = "small-note";
    note.textContent =
      "Regional entries are shown here. County-specific entries will appear when verified and added.";
    list.prepend(note);
  }
}

function showProtocol(protocol) {
  const detail = $("#protocolDetail");
  if (!detail) return;

  detail.classList.remove("hidden");

  detail.innerHTML = `
    <h3>${escapeHTML(protocol.name)}</h3>
    <p><strong>Category:</strong> ${escapeHTML(protocol.category)}</p>
    <p><strong>Reference page:</strong> ${escapeHTML(protocol.page)}</p>
    <p>${escapeHTML(protocol.summary)}</p>
    <h4>Study points</h4>
    <ul>
      ${protocol.points.map((point) => `<li>${escapeHTML(point)}</li>`).join("")}
    </ul>
    <p><strong>Reminder:</strong> This is a study summary. Always use the complete current protocol.</p>
  `;

  detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- MEDMAP ---------- */

function renderMeds() {
  const list = $("#medList");
  if (!list) return;

  const search = ($("#medSearch")?.value || "").toLowerCase();

  const visible = meds.filter((med) =>
    `${med.name} ${med.purpose} ${med.category}`
      .toLowerCase().includes(search)
  );

  list.innerHTML = "";

  if (!visible.length) {
    list.innerHTML = "<p>No matching medications found.</p>";
    return;
  }

  visible.forEach((med) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "list-card";

    button.innerHTML = `
      <strong>${escapeHTML(med.name)}</strong>
      <span>${escapeHTML(med.category)} · Page ${escapeHTML(med.page)}</span>
      <p>${escapeHTML(med.purpose)}</p>
    `;

    button.addEventListener("click", () => showMed(med));
    list.appendChild(button);
  });
}

function showMed(med) {
  const detail = $("#medDetail");
  if (!detail) return;

  detail.classList.remove("hidden");

  detail.innerHTML = `
    <h3>${escapeHTML(med.name)}</h3>
    <p><strong>Purpose:</strong> ${escapeHTML(med.purpose)}</p>
    <p><strong>Category:</strong> ${escapeHTML(med.category)}</p>
    <p><strong>Formulary reference:</strong> Page ${escapeHTML(med.page)}</p>
    <h4>Study reminders</h4>
    <ul>
      ${med.reminders.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
    </ul>
    <p><strong>Important:</strong> This app does not provide medication authorization or dosing instructions. Verify all medication details in the current formulary and your agency's approved protocols.</p>
  `;

  detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- FLASHCARDS ---------- */

function renderCard() {
  const question = $("#cardQuestion");
  const answer = $("#cardAnswer");

  if (!question || !answer) return;

  const card = cards[activeCard];

  question.textContent = card.q;
  answer.textContent = card.a;

  answer.classList.add("hidden");
  question.classList.remove("hidden");
  cardFlipped = false;

  setText("#cardCounter", `Card ${activeCard + 1} of ${cards.length}`);

  const flipButton = $("#flipCard");
  if (flipButton) flipButton.textContent = "Show Answer";

  renderProgress();
}

function flipCard() {
  const question = $("#cardQuestion");
  const answer = $("#cardAnswer");
  if (!question || !answer) return;

  cardFlipped = !cardFlipped;

  question.classList.toggle("hidden", cardFlipped);
  answer.classList.toggle("hidden", !cardFlipped);

  const button = $("#flipCard");
  if (button) {
    button.textContent = cardFlipped ? "Show Question" : "Show Answer";
  }
}

function markCardComplete() {
  if (!progress.completedCards.includes(activeCard)) {
    progress.completedCards.push(activeCard);
    saveProgress();
  }

  renderProgress();
}

function nextCard() {
  activeCard = (activeCard + 1) % cards.length;
  renderCard();
}

function previousCard() {
  activeCard = (activeCard - 1 + cards.length) % cards.length;
  renderCard();
}

/* ---------- SCENARIO TRAINER ---------- */

function renderScenario() {
  const select = $("#scenarioSelect");
  if (!select) return;

  if (!select.options.length) {
    select.innerHTML = Object.entries(scenarios).map(([key, scenario]) => `
      <option value="${escapeHTML(key)}">${escapeHTML(scenario.title)}</option>
    `).join("");
  }

  select.value = currentScenario;

  const scenario = scenarios[currentScenario];
  if (!scenario) return;

  setText("#scenarioTitle", scenario.title);
  setText("#scenarioText", scenario.text);
  setText("#scenarioAnswer", scenario.answer);

  const answer = $("#scenarioAnswer");
  if (answer) answer.classList.add("hidden");

  const guide = $("#scenarioGuide");
  if (guide) {
    guide.classList.add("hidden");
    guide.innerHTML = `
      <h4>Suggested assessment guide</h4>
      <ol>
        ${scenario.guide.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
      </ol>
    `;
  }

  const button = $("#showScenarioGuide");
  if (button) button.textContent = "Show Scenario Guide";
}

function showScenarioGuide() {
  const guide = $("#scenarioGuide");
  if (!guide) return;

  guide.classList.toggle("hidden");

  const button = $("#showScenarioGuide");
  if (button) {
    button.textContent = guide.classList.contains("hidden")
      ? "Show Scenario Guide"
      : "Hide Scenario Guide";
  }
}

function showScenarioAnswer() {
  const answer = $("#scenarioAnswer");
  if (!answer) return;

  answer.classList.toggle("hidden");

  if (!answer.classList.contains("hidden")) {
    if (!progress.completedScenarios.includes(currentScenario)) {
      progress.completedScenarios.push(currentScenario);
      saveProgress();
    }
    renderProgress();
  }
}

/* ---------- PROGRESS TRACKING ---------- */

function renderProgress() {
  const cardCount = progress.completedCards.length;
  const scenarioCount = progress.completedScenarios.length;

  const cardPercent = Math.round((cardCount / cards.length) * 100);
  const scenarioPercent = Math.round(
    (scenarioCount / Object.keys(scenarios).length) * 100
  );

  setText("#progressCards", `${cardCount} / ${cards.length}`);
  setText("#progressScenarios", `${scenarioCount} / ${Object.keys(scenarios).length}`);
  setText("#progressPercent", `${Math.round((cardPercent + scenarioPercent) / 2)}%`);

  const cardBar = $("#cardProgressBar");
  if (cardBar) cardBar.style.width = `${cardPercent}%`;

  const scenarioBar = $("#scenarioProgressBar");
  if (scenarioBar) scenarioBar.style.width = `${scenarioPercent}%`;
}

/* ---------- EVENT SETUP ---------- */

function setupEvents() {
  $("#protocolSearch")?.addEventListener("input", renderProtocols);
  $("#medSearch")?.addEventListener("input", renderMeds);

  $("#flipCard")?.addEventListener("click", flipCard);
  $("#nextCard")?.addEventListener("click", nextCard);
  $("#prevCard")?.addEventListener("click", previousCard);

  $("#scenarioSelect")?.addEventListener("change", (event) => {
    currentScenario = event.target.value;
    renderScenario();
  });

  $("#showScenarioGuide")?.addEventListener("click", showScenarioGuide);

  $("#scenarioAnswer")?.addEventListener("click", showScenarioAnswer);

  // Also support a separate answer button if one exists.
  $("#showScenarioAnswer")?.addEventListener("click", showScenarioAnswer);

  $("#markCardComplete")?.addEventListener("click", markCardComplete);
}

/* ---------- HOME DASHBOARD ---------- */

function renderHomeSummary() {
  setText("#homeProtocolCount", protocols.length);
  setText("#homeMedicationCount", meds.length);
  setText("#homeFlashcardCount", cards.length);
  setText("#homeScenarioCount", Object.keys(scenarios).length);
}

/* ---------- CONNECTION STATUS ---------- */

function updateConnectionStatus() {
  const status = $("#connectionState");
  if (!status) return;

  status.textContent = navigator.onLine ? "Online" : "Offline";
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

/* ---------- SERVICE WORKER ---------- */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch((error) => console.warn("Service worker registration failed:", error));
  });
}

/* ---------- START APP ---------- */

function initializeApp() {
  setupCountySelector();
  setupProtocolFilters();
  setupEvents();

  renderProtocols();
  renderMeds();
  renderCard();
  renderScenario();
  renderProgress();
  renderHomeSummary();
  updateConnectionStatus();

  go("home");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
