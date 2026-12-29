"use strict";

/* =========================================================
   KITSAP–MASON EMS
   Educational study companion
   ========================================================= */

const STORAGE_KEY = "km-ems-progress-v2";

const protocols = [
  {
    name: "Universal Patient Care",
    category: "Universal",
    page: "19",
    summary: "Initial assessment, vital signs, patient monitoring and general care.",
    points: [
      "Assess scene safety and use appropriate PPE.",
      "Identify and manage immediate life threats.",
      "Perform a primary and secondary assessment.",
      "Obtain and reassess vital signs.",
      "Consider glucose and other indicated assessments.",
      "Document findings, treatments and patient response."
    ]
  },
  {
    name: "Code Sepsis",
    category: "Medical",
    page: "22",
    summary: "Recognition and assessment of possible sepsis.",
    points: [
      "Look for possible infection and signs of deterioration.",
      "Assess mental status and vital signs.",
      "Recognize possible poor perfusion.",
      "Follow the complete regional protocol.",
      "Communicate concerns during transport and handoff."
    ]
  },
  {
    name: "Bradycardia",
    category: "Cardiac",
    page: "28",
    summary: "Assessment of a patient with a slow heart rate.",
    points: [
      "Assess airway, breathing and circulation.",
      "Determine whether the patient is symptomatic.",
      "Assess perfusion and mental status.",
      "Monitor vital signs and ECG when indicated.",
      "Follow provider-level authorization and protocol."
    ]
  },
  {
    name: "Chest Pain / ACS",
    category: "Cardiac",
    page: "32",
    summary: "Assessment of possible acute coronary syndrome.",
    points: [
      "Assess for life threats and cardiac symptoms.",
      "Obtain OPQRST and SAMPLE history.",
      "Obtain and trend vital signs.",
      "Consider ECG according to available equipment and scope.",
      "Follow the complete chest pain protocol."
    ]
  },
  {
    name: "Adult Airway",
    category: "Respiratory",
    page: "33",
    summary: "Airway assessment and management.",
    points: [
      "Assess airway patency.",
      "Recognize inadequate breathing.",
      "Position and manage the airway as indicated.",
      "Use authorized airway equipment and techniques.",
      "Reassess ventilation and oxygenation."
    ]
  },
  {
    name: "Respiratory Distress",
    category: "Respiratory",
    page: "Check PDF",
    summary: "Assessment of breathing difficulty.",
    points: [
      "Assess respiratory effort and rate.",
      "Evaluate lung sounds and oxygen saturation.",
      "Identify possible respiratory failure.",
      "Follow the applicable respiratory protocol.",
      "Reassess frequently."
    ]
  },
  {
    name: "Stroke",
    category: "Medical",
    page: "Check PDF",
    summary: "Recognition and assessment of possible stroke.",
    points: [
      "Establish last-known-well time.",
      "Perform an approved stroke assessment.",
      "Check blood glucose when indicated.",
      "Assess airway, breathing and circulation.",
      "Follow applicable destination and transport policy."
    ]
  },
  {
    name: "Seizures",
    category: "Medical",
    page: "Check PDF",
    summary: "Assessment and care of a patient experiencing a seizure.",
    points: [
      "Protect the patient from injury.",
      "Do not restrain the patient.",
      "Assess airway and breathing.",
      "Determine seizure duration and history.",
      "Check glucose when indicated."
    ]
  },
  {
    name: "Anaphylaxis",
    category: "Medical",
    page: "Check PDF",
    summary: "Recognition of a potentially life-threatening allergic reaction.",
    points: [
      "Look for airway involvement and respiratory distress.",
      "Assess circulation and skin findings.",
      "Identify possible allergen exposure.",
      "Follow authorized medication protocols.",
      "Reassess for deterioration."
    ]
  },
  {
    name: "Diabetic Emergencies",
    category: "Medical",
    page: "Check PDF",
    summary: "Assessment of altered glucose-related conditions.",
    points: [
      "Assess mental status and airway.",
      "Obtain blood glucose when indicated.",
      "Ask about diabetes and medications.",
      "Follow the applicable protocol.",
      "Reassess patient response."
    ]
  },
  {
    name: "Trauma Assessment",
    category: "Trauma",
    page: "Check PDF",
    summary: "Systematic assessment of traumatic injuries.",
    points: [
      "Identify scene hazards and mechanism of injury.",
      "Identify and manage immediate life threats.",
      "Control life-threatening external bleeding.",
      "Assess for shock and other serious injuries.",
      "Follow regional trauma destination policy."
    ]
  }
];

const medications = [
  {
    name: "Aspirin",
    purpose: "Suspected acute coronary syndrome",
    category: "Cardiac",
    description: "Antiplatelet medication used for suspected myocardial infarction.",
    study: "Adult protocol reference: 324 mg PO (four 81 mg chewable tablets).",
    route: "Oral (PO)",
    dose: "Adult: 324 mg",
    scope: "EMT",
    pages: "32, 170",
    cautions: "Check allergy and hypersensitivity history. Follow the complete chest pain protocol."
  },
  {
    name: "Albuterol",
    purpose: "Bronchospasm",
    category: "Respiratory",
    description: "Bronchodilator that relaxes airway smooth muscle.",
    study: "Adult reactive airway reference: 2.5 mg by SVN.",
    route: "Nebulized (SVN); authorized MDI use",
    dose: "Adult SVN: 2.5 mg",
    scope: "EMT",
    pages: "35, 171",
    cautions: "Monitor heart rate, breathing, and response. Follow agency authorization."
  },
  {
    name: "Ipratropium",
    purpose: "Reactive airway disease",
    category: "Respiratory",
    description: "Anticholinergic bronchodilator used with respiratory treatment.",
    study: "Adult reactive airway reference: 0.5 mg by SVN.",
    route: "Nebulized (SVN)",
    dose: "Adult SVN: 0.5 mg",
    scope: "EMT protocol authorization",
    pages: "35, 190",
    cautions: "Use only when authorized by the applicable protocol and agency."
  },
  {
    name: "Epinephrine IM",
    purpose: "Anaphylaxis",
    category: "Allergy",
    description: "Medication used for severe allergic reactions.",
    study: "Adult reference: 0.1–0.3 mg of 1:1,000 IM; repeat interval and limits are protocol-specific.",
    route: "Intramuscular (IM)",
    dose: "Adult reference: 0.1–0.3 mg",
    scope: "EMT; drawing up requires additional authorization/training",
    pages: "38, 183",
    cautions: "Verify approved device, concentration, dose, and authorization. Never improvise concentration."
  },
  {
    name: "Oral Glucose",
    purpose: "Hypoglycemia",
    category: "Medical",
    description: "Rapid oral carbohydrate for a patient with low blood glucose.",
    study: "One tube PO between cheek and gum.",
    route: "Oral (PO)",
    dose: "One tube",
    scope: "EMT",
    pages: "39, 187",
    cautions: "Only if conscious and able to swallow. Do not give to an unconscious patient or one unable to swallow."
  },
  {
    name: "Naloxone",
    purpose: "Opioid-related respiratory depression",
    category: "Medical",
    description: "Reverses opioid effects that cause respiratory depression.",
    study: "Follow the overdose algorithm and product-specific instructions.",
    route: "Intranasal (IN) or intramuscular (IM), as authorized",
    dose: "Use the applicable protocol and approved product instructions",
    scope: "EMT",
    pages: "42, 200",
    cautions: "Airway management and ventilation remain priorities. Monitor for recurrent respiratory depression."
  },
  {
    name: "Nitroglycerin",
    purpose: "Chest pain / cardiac conditions",
    category: "Cardiac",
    description: "Vasodilator. EMT scope permits assistance with the patient's prescribed medication under protocol.",
    study: "Follow patient prescription, chest pain protocol, and agency policy.",
    route: "Sublingual (SL), as authorized",
    dose: "Verify the applicable protocol and patient prescription",
    scope: "EMT assistance under protocol",
    pages: "32, 36, 201",
    cautions: "Check blood pressure and contraindications. Do not independently prescribe or administer outside authorization."
  },
  {
    name: "Oxygen",
    purpose: "Oxygenation support",
    category: "Respiratory",
    description: "Supplemental oxygen used when clinically indicated.",
    study: "Know delivery devices, oxygenation assessment, and reassessment.",
    route: "Nasal cannula, non-rebreather, or other authorized device",
    dose: "Titrate according to the applicable protocol",
    scope: "EMT",
    pages: "19, 205",
    cautions: "Reassess respiratory status and oxygen saturation. Follow the complete protocol."
  }
];

const flashcards = [
  ["What does BSI mean?", "Body Substance Isolation."],
  ["What does scene safety mean?", "Identify hazards before approaching."],
  ["What does AVPU assess?", "Alert, Verbal, Pain, Unresponsive."],
  ["What does SAMPLE stand for?", "Signs, Allergies, Medications, Past history, Last intake, Events."],
  ["What does OPQRST assess?", "Onset, Provocation, Quality, Radiation, Severity, Time."],
  ["What is the primary assessment?", "Identify and manage immediate life threats."],
  ["What is a chief complaint?", "The main problem reported by the patient."],
  ["What is a baseline vital sign?", "An initial measurement for comparison."],
  ["Why reassess vital signs?", "To identify changes and evaluate response."],
  ["What is perfusion?", "Delivery of oxygenated blood to body tissues."],
  ["What is cyanosis?", "Bluish discoloration associated with poor oxygenation."],
  ["What is tachycardia?", "An abnormally fast heart rate."],
  ["What is bradycardia?", "An abnormally slow heart rate."],
  ["What is tachypnea?", "Abnormally rapid breathing."],
  ["What is apnea?", "Absence of breathing."],
  ["What is dyspnea?", "Difficulty or discomfort breathing."],
  ["What is hypoglycemia?", "Abnormally low blood glucose."],
  ["What is hyperglycemia?", "Abnormally high blood glucose."],
  ["What does GCS assess?", "Level of consciousness using eye, verbal and motor responses."],
  ["What is the purpose of OPQRST?", "Understand the patient's symptoms."],
  ["What does last-known-well mean?", "Last time the patient was known to be at baseline."],
  ["What is a stroke alert?", "A time-sensitive response to suspected stroke."],
  ["What is anaphylaxis?", "A severe, potentially life-threatening allergic reaction."],
  ["What is bronchospasm?", "Contraction and narrowing of airway muscles."],
  ["What does albuterol do?", "Relaxes bronchial smooth muscle."],
  ["What does epinephrine treat in anaphylaxis?", "Helps address severe allergic symptoms."],
  ["What is ACS?", "Acute coronary syndrome."],
  ["What is myocardial infarction?", "Heart muscle injury from inadequate blood supply."],
  ["What does aspirin do?", "Inhibits platelet aggregation."],
  ["What is nitroglycerin?", "A medication that causes blood vessel relaxation."],
  ["What does naloxone reverse?", "Opioid effects, especially respiratory depression."],
  ["What is shock?", "Inadequate tissue perfusion."],
  ["What is hemorrhage?", "Significant bleeding."],
  ["What is the purpose of a tourniquet?", "Control severe extremity bleeding."],
  ["When should a tourniquet be reassessed?", "Monitor and document according to protocol."],
  ["What is mechanism of injury?", "How an injury occurred."],
  ["What is a secondary assessment?", "A more detailed examination after immediate threats."],
  ["What does PPE mean?", "Personal Protective Equipment."],
  ["What is an EMT handoff?", "Transfer of patient information and care."],
  ["What does medical control provide?", "Clinical direction within the EMS system."],
  ["What is informed consent?", "A patient's informed agreement to care."],
  ["What is implied consent?", "Consent presumed when an incapacitated patient needs emergency care."],
  ["What is a refusal?", "A patient's decision to decline recommended care."],
  ["What should refusal documentation include?", "Assessment, risks explained, capacity and signatures as required."],
  ["What is a sentinel reassessment?", "A repeat assessment after an intervention or change."],
  ["What is hypoxia?", "Inadequate oxygen available to body tissues."],
  ["What is ventilation?", "Movement of air into and out of the lungs."],
  ["What is oxygenation?", "Transfer of oxygen into the blood."],
  ["What is the first priority in cardiac arrest?", "Follow the cardiac arrest protocol and begin indicated resuscitation."],
  ["What is the purpose of an AED?", "Analyze rhythm and advise whether a shock is indicated."],
  ["Why document patient care?", "Continuity, communication and an accurate legal record."]
];

const scenarios = [
  {
    id: "resp",
    title: "Respiratory Distress",
    text: "A 58-year-old patient is sitting upright and struggling to breathe. The patient is anxious and speaking in short sentences.",
    checklist: [
      "Scene safety and appropriate PPE.",
      "Primary assessment and airway evaluation.",
      "Assess breathing effort, rate and lung sounds.",
      "Obtain and trend vital signs and SpO2.",
      "Obtain SAMPLE and OPQRST.",
      "Provide care within authorized scope and protocol.",
      "Reassess and consider ALS assistance."
    ]
  },
  {
    id: "acs",
    title: "Possible Acute Coronary Syndrome",
    text: "A 62-year-old patient reports pressure in the chest with nausea and sweating.",
    checklist: [
      "Assess ABCs and immediate threats.",
      "Obtain OPQRST and SAMPLE.",
      "Assess vital signs and perfusion.",
      "Consider ECG according to equipment and scope.",
      "Follow the chest pain protocol.",
      "Reassess and communicate findings."
    ]
  },
  {
    id: "allergy",
    title: "Possible Anaphylaxis",
    text: "A patient develops hives, facial swelling and difficulty breathing after a possible allergen exposure.",
    checklist: [
      "Recognize possible airway compromise.",
      "Assess breathing and circulation.",
      "Identify exposure and symptom progression.",
      "Follow authorized anaphylaxis protocol.",
      "Request ALS when indicated.",
      "Reassess frequently."
    ]
  },
  {
    id: "stroke",
    title: "Possible Stroke",
    text: "A 70-year-old patient has sudden facial droop and difficulty speaking. Family reports the patient was normal earlier.",
    checklist: [
      "Assess ABCs and mental status.",
      "Determine last-known-well.",
      "Perform approved stroke assessment.",
      "Check glucose when indicated.",
      "Follow destination policy.",
      "Communicate stroke findings."
    ]
  },
  {
    id: "diabetic",
    title: "Altered Mental Status",
    text: "A 45-year-old patient with diabetes is confused, sweaty and unable to explain what happened.",
    checklist: [
      "Assess airway, breathing and circulation.",
      "Evaluate mental status.",
      "Obtain blood glucose when indicated.",
      "Ask about history and medications.",
      "Follow the applicable protocol.",
      "Reassess mental status and vital signs."
    ]
  },
  {
    id: "trauma",
    title: "Traumatic Injury",
    text: "A patient was involved in a vehicle collision and reports severe leg pain. There is visible bleeding.",
    checklist: [
      "Ensure scene safety and use PPE.",
      "Assess mechanism and identify life threats.",
      "Control severe bleeding.",
      "Assess circulation and shock.",
      "Perform appropriate trauma assessment.",
      "Follow regional destination policy."
    ]
  },
  {
    id: "overdose",
    title: "Possible Opioid Overdose",
    text: "A 29-year-old patient is unresponsive with slow, inadequate breathing. Family reports possible opioid use.",
    checklist: [
      "Assess responsiveness and breathing.",
      "Manage airway and ventilation.",
      "Request ALS when indicated.",
      "Follow authorized naloxone protocol.",
      "Monitor for response and recurrence.",
      "Reassess and document."
    ]
  },
  {
    id: "seizure",
    title: "Seizure",
    text: "A family member calls after witnessing a patient experience a generalized seizure. The patient is now confused.",
    checklist: [
      "Protect the patient from injury.",
      "Assess airway and breathing.",
      "Determine seizure duration.",
      "Obtain medical history and medications.",
      "Check glucose when indicated.",
      "Reassess mental status and vital signs."
    ]
  }
];

let currentCard = 0;
let currentFilter = "all";
let currentCounty = "Regional";
let progress = loadProgress();

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
      completedCards: [],
      completedScenarios: []
    };
  } catch (error) {
    return { completedCards: [], completedScenarios: [] };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function $(selector) {
  return document.querySelector(selector);
}

function go(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.classList.toggle("active", section.id === page);
  });

  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.page === page);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNavigation() {
  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => go(button.dataset.page));
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => go(button.dataset.go));
  });
}

function setupCountySelector() {
  const search = $("#protocolSearch");
  if (!search || $("#countySelect")) return;

  const label = document.createElement("label");
  label.className = "field-label";
  label.textContent = "Study area";
  label.htmlFor = "countySelect";

  const select = document.createElement("select");
  select.id = "countySelect";
  select.className = "search";

  ["Regional", "Kitsap", "Mason"].forEach(county => {
    const option = document.createElement("option");
    option.value = county;
    option.textContent = county;
    select.appendChild(option);
  });

  search.parentNode.insertBefore(label, search);
  search.parentNode.insertBefore(select, search);

  select.addEventListener("change", () => {
    currentCounty = select.value;
    renderProtocols();
  });
}

function renderProtocols() {
  const list = $("#protocolList");
  if (!list) return;

  const search = ($("#protocolSearch")?.value || "").toLowerCase();

  const filtered = protocols.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(search) ||
      item.summary.toLowerCase().includes(search) ||
      item.points.join(" ").toLowerCase().includes(search);

    const matchesCategory =
      currentFilter === "all" || item.category === currentFilter;

    return matchesSearch && matchesCategory;
  });

  list.innerHTML = "";

  if (!filtered.length) {
    list.textContent = "No matching study topics found.";
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "list-card";

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const category = document.createElement("p");
    category.className = "muted small";
    category.textContent = item.category + " • Page " + item.page;

    const summary = document.createElement("p");
    summary.textContent = item.summary;

    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = "Study topic";
    button.addEventListener("click", () => showProtocol(item));

    card.append(heading, category, summary, button);
    list.appendChild(card);
  });
}

function showProtocol(item) {
  const detail = $("#protocolDetail");
  if (!detail) return;

  detail.classList.remove("hidden");
  detail.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = item.name;

  const note = document.createElement("p");
  note.textContent = "Reference page: " + item.page;

  const list = document.createElement("ul");

  item.points.forEach(point => {
    const li = document.createElement("li");
    li.textContent = point;
    list.appendChild(li);
  });

  const warning = document.createElement("p");
  warning.className = "muted small";
  warning.textContent =
    "Study summary only. Verify all information in the complete current approved protocol.";

  detail.append(heading, note, list, warning);
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setupProtocolFilters() {
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      currentFilter = button.dataset.filter;

      document.querySelectorAll("[data-filter]").forEach(chip => {
        chip.classList.toggle("selected", chip === button);
      });

      renderProtocols();
    });
  });

  $("#protocolSearch")?.addEventListener("input", renderProtocols);
}

function renderMedications() {
  const list = $("#medList");
  if (!list) return;

  const search = ($("#medSearch")?.value || "").toLowerCase();

  const filtered = medications.filter(med =>
    [med.name, med.purpose, med.category, med.description, med.study]
      .join(" ")
      .toLowerCase()
      .includes(search)
  );

  list.innerHTML = "";

  filtered.forEach(med => {
    const card = document.createElement("article");
    card.className = "list-card";

    const heading = document.createElement("h3");
    heading.textContent = med.name;

    const purpose = document.createElement("p");
    purpose.className = "muted small";
    purpose.textContent = med.category + " • " + med.purpose;

    const description = document.createElement("p");
    description.textContent = med.description;

    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = "Study medication";
    button.addEventListener("click", () => {
      const detail = $("#medDetail");
      detail.classList.remove("hidden");
      detail.innerHTML = "";

      const title = document.createElement("h3");
      title.textContent = med.name;

      const text = document.createElement("p");
      text.textContent = med.study;

      const warning = document.createElement("p");
      warning.className = "muted small";
      warning.textContent =
        "No dosing guidance provided. Check the complete approved medication protocol.";

      detail.append(title, text, warning);
      detail.scrollIntoView({ behavior: "smooth" });
    });

    card.append(heading, purpose, description, button);
    list.appendChild(card);
  });

  if (!filtered.length) {
    list.textContent = "No matching medications found.";
  }
}

function renderCard() {
  const question = $("#cardQuestion");
  const answer = $("#cardAnswer");
  const counter = $("#cardCounter");

  if (!question || !answer || !counter) return;

  question.textContent = flashcards[currentCard][0];
  answer.textContent = flashcards[currentCard][1];

  answer.classList.add("hidden");

  $("#flipCard").textContent = "Reveal answer";

  const completed = progress.completedCards.includes(currentCard);

  counter.textContent =
    "CARD " + (currentCard + 1) + " OF " + flashcards.length +
    (completed ? " ✓" : "");
}

function flipCard() {
  const answer = $("#cardAnswer");
  if (!answer) return;

  answer.classList.toggle("hidden");
  $("#flipCard").textContent =
    answer.classList.contains("hidden") ? "Reveal answer" : "Hide answer";
}

function markCardComplete() {
  if (!progress.completedCards.includes(currentCard)) {
    progress.completedCards.push(currentCard);
    saveProgress();
  }

  renderCard();
}

function nextCard() {
  currentCard = (currentCard + 1) % flashcards.length;
  renderCard();
}

function previousCard() {
  currentCard =
    (currentCard - 1 + flashcards.length) % flashcards.length;
  renderCard();
}

function setupFlashcards() {
  $("#flipCard")?.addEventListener("click", flipCard);
  $("#nextCard")?.addEventListener("click", nextCard);
  $("#prevCard")?.addEventListener("click", previousCard);

  renderCard();
}

function renderScenarios() {
  const select = $("#scenarioSelect");
  if (!select) return;

  const previous = select.value || "resp";

  select.innerHTML = "";

  scenarios.forEach(scenario => {
    const option = document.createElement("option");
    option.value = scenario.id;
    option.textContent = scenario.title;
    select.appendChild(option);
  });

  select.value = scenarios.some(s => s.id === previous)
    ? previous
    : "resp";

  showScenario();
}

function showScenario() {
  const id = $("#scenarioSelect")?.value;
  const scenario = scenarios.find(item => item.id === id);

  if (!scenario) return;

  $("#scenarioTitle").textContent = scenario.title;
  $("#scenarioText").textContent = scenario.text;

  const guide = $("#scenarioGuide");
  guide.classList.add("hidden");
  guide.innerHTML = "";

  $("#showScenarioGuide").textContent = "Show study checklist";
}

function toggleScenarioGuide() {
  const scenario = scenarios.find(
    item => item.id === $("#scenarioSelect")?.value
  );

  if (!scenario) return;

  const guide = $("#scenarioGuide");
  const isHidden = guide.classList.contains("hidden");

  if (isHidden) {
    guide.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Study checklist";

    const list = document.createElement("ul");

    scenario.checklist.forEach(point => {
      const li = document.createElement("li");
      li.textContent = point;
      list.appendChild(li);
    });

    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = "Mark scenario reviewed";
    button.addEventListener("click", () => {
      if (!progress.completedScenarios.includes(scenario.id)) {
        progress.completedScenarios.push(scenario.id);
        saveProgress();
      }
      button.textContent = "Scenario reviewed ✓";
    });

    guide.append(heading, list, button);
    guide.classList.remove("hidden");
    $("#showScenarioGuide").textContent = "Hide study checklist";
  } else {
    guide.classList.add("hidden");
    $("#showScenarioGuide").textContent = "Show study checklist";
  }
}

function renderProgress() {
  const cards = progress.completedCards.length;
  const scenarioCount = progress.completedScenarios.length;

  const cardElement = $("#progressCards");
  const scenarioElement = $("#progressScenarios");

  if (cardElement) {
    cardElement.textContent = cards + " / " + flashcards.length;
  }

  if (scenarioElement) {
    scenarioElement.textContent = scenarioCount + " / " + scenarios.length;
  }
}

function updateConnectionStatus() {
  const status = $("#connectionState");
  if (!status) return;

  status.textContent = navigator.onLine ? "ONLINE" : "OFFLINE";
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.error("Service worker registration failed:", error);
    });
  }
}

function initializeApp() {
  setupNavigation();

  setupCountySelector();

  setupProtocolFilters();
  renderProtocols();

  $("#medSearch")?.addEventListener("input", renderMedications);
  renderMedications();

  setupFlashcards();

  $("#scenarioSelect")?.addEventListener("change", showScenario);
  $("#showScenarioGuide")?.addEventListener("click", toggleScenarioGuide);
  renderScenarios();

  renderProgress();

  window.addEventListener("online", updateConnectionStatus);
  window.addEventListener("offline", updateConnectionStatus);
  updateConnectionStatus();

  registerServiceWorker();

  console.log("Kitsap–Mason EMS initialized.");
  console.log("Flashcards:", flashcards.length);
  console.log("Scenarios:", scenarios.length);
}

initializeApp();
