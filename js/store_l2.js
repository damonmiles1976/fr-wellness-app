// ============================================================================
// BRAIN PERFORMANCE SYSTEM - LEVEL 2 STATE
// ============================================================================

const L2_MOCK_PROFILES = {
  "First Responder": {
    population: "First Responder",
    lifeProfile: "Family Operator",
    dailySchedule: "Rotating",
    contextField1: "Law Enforcement",
    contextField2: "Patrol / Night Shift",
    qEEG: {
      posteriorAlphaZ: -1.8,
      posteriorAlphaPeakFreq: 9.2,
      frontalAlphaPeakFreq: 10.5,
      frontalDeltaZ: 2.1,
      betaRegulationZ: 1.5,
      tbiSeverityIndex: 4.2
    }
  },
  "Veteran": {
    population: "Veteran",
    lifeProfile: "Solo Operator",
    dailySchedule: "Standard",
    contextField1: "Army Special Forces",
    contextField2: "Transitioning to Civilian",
    qEEG: {
      posteriorAlphaZ: -2.5,
      posteriorAlphaPeakFreq: 8.5,
      frontalAlphaPeakFreq: 9.0,
      frontalDeltaZ: 3.5,
      betaRegulationZ: 2.8,
      tbiSeverityIndex: 8.5
    }
  },
  "Executive": {
    population: "Executive",
    lifeProfile: "Family Operator",
    dailySchedule: "Early riser",
    contextField1: "Finance / CEO",
    contextField2: "High-Stress Travel",
    qEEG: {
      posteriorAlphaZ: 0.5,
      posteriorAlphaPeakFreq: 10.5,
      frontalAlphaPeakFreq: 11.0,
      frontalDeltaZ: -0.5,
      betaRegulationZ: 3.2,
      tbiSeverityIndex: 1.2
    }
  },
  "Athlete": {
    population: "Athlete",
    lifeProfile: "Solo Operator",
    dailySchedule: "Standard",
    contextField1: "MMA",
    contextField2: "Fight Camp Phase",
    qEEG: {
      posteriorAlphaZ: 1.2,
      posteriorAlphaPeakFreq: 11.2,
      frontalAlphaPeakFreq: 10.8,
      frontalDeltaZ: 1.5,
      betaRegulationZ: -1.2,
      tbiSeverityIndex: 5.5
    }
  },
  "Student": {
    population: "Student",
    lifeProfile: "Solo Operator",
    dailySchedule: "Late",
    contextField1: "Medical School",
    contextField2: "Board Prep",
    qEEG: {
      posteriorAlphaZ: -1.0,
      posteriorAlphaPeakFreq: 9.8,
      frontalAlphaPeakFreq: 10.2,
      frontalDeltaZ: 0.5,
      betaRegulationZ: 2.0,
      tbiSeverityIndex: 0.5
    }
  },
  "Cognitive Longevity": {
    population: "Cognitive Longevity",
    lifeProfile: "Family Operator",
    dailySchedule: "Early riser",
    contextField1: "Retired Professional",
    contextField2: "Maintaining Focus",
    qEEG: {
      posteriorAlphaZ: -2.0,
      posteriorAlphaPeakFreq: 8.2,
      frontalAlphaPeakFreq: 8.5,
      frontalDeltaZ: 2.5,
      betaRegulationZ: -0.5,
      tbiSeverityIndex: 2.0
    }
  }
};

const L2_MOCK_CLINICIANS = [
  {
    id: "harper",
    name: "Dr. Evelyn Harper, PhD, BCN",
    credentials: "PhD in Cognitive Neuroscience, Board Certified in Neurofeedback",
    location: "Chicago, IL (Downtown)",
    specialties: ["Executives", "Athletes", "Cognitive Longevity"],
    availability: "Tomorrow",
    sessionLength: "60 minutes",
    includes: "Pre-scan clinical interview, 19-channel EEG cap recording (eyes-open & eyes-closed), raw artifact removal, database comparison report.",
    bookingUrl: "https://example.com/book/dr-harper"
  },
  {
    id: "vance",
    name: "Dr. Marcus Vance, PsyD, BCN",
    credentials: "Doctor of Psychology, Board Certified in Neurofeedback",
    location: "Naperville, IL",
    specialties: ["First Responders", "Veterans", "Stress Regulation"],
    availability: "In 2 days",
    sessionLength: "90 minutes",
    includes: "Detailed occupational stress profile assessment, 19-channel qEEG recording, LENS mapping consultation, initial report.",
    bookingUrl: "https://example.com/book/dr-vance"
  },
  {
    id: "chen",
    name: "Dr. Sarah Chen, MD, PhD",
    credentials: "MD, PhD in Psychiatry and Neurobiology",
    location: "Evanston, IL",
    specialties: ["Students", "Cognitive Longevity", "Peak Performance"],
    availability: "Next week",
    sessionLength: "75 minutes",
    includes: "Comprehensive psychiatric history, qEEG topographic brain map, baseline cognitive testing comparison, review session.",
    bookingUrl: "https://example.com/book/dr-chen"
  }
];

let l2_state = {
  user: { email: null, loggedIn: false },
  
  // Population and Profile Settings
  population: null, // "First Responder", "Veteran", "Executive", "Athlete", "Student", "Cognitive Longevity"
  lifeProfile: null, // "Solo Operator", "Family Operator"
  dailySchedule: null, // "Early riser", "Standard", "Late", "Rotating"
  contextField1: null, // discipline/sport/industry/academic level/service branch
  contextField2: null, // shift pattern/season phase/role type/post-service status
  
  // Brain Map (qEEG) Data
  scanDate: null,
  qEEG: {
    posteriorAlphaZ: null,
    posteriorAlphaPeakFreq: null,
    frontalAlphaPeakFreq: null,
    frontalDeltaZ: null,
    betaRegulationZ: null,
    tbiSeverityIndex: null
  },
  
  // Level 1 telemetry cache (pre-populated for FR)
  l1_telemetry: null,
  
  // Custom API key configuration (optional)
  apiKey: null,
  normativeDatabase: "NeuroGuide",
  
  // Supplement Protocol
  supplements: "", 
  supplementTrackerLogs: {}, // key: YYYY-MM-DD -> { name -> { taken: bool, time: string, note: string } }
  
  // Clinician & Network
  clinicianDb: "",
  
  // Playbook Storage
  playbookSections: null, // Holds the 9 generated sections
  neurofeedbackSessions: 0,
  neurofeedbackSessionLogs: [], // Array of { date: string, clinician: string, notes: string, rating: number }
  playbookArchive: [] // Array of prior playbook objects
};

// —— LOCAL STORAGE PERSISTENCE ——
function saveL2State() {
  try {
    const stateToSave = { ...l2_state };
    localStorage.setItem('bps_level2_state_v1', JSON.stringify(stateToSave));
  } catch (e) {
    console.error("Failed to save L2 state", e);
  }
}

function loadL2State() {
  try {
    const saved = localStorage.getItem('bps_level2_state_v1');
    if (saved) {
      const loaded = JSON.parse(saved);
      Object.assign(l2_state, loaded);
      return true;
    }
  } catch (e) {
    console.error("Failed to load L2 state", e);
  }
  return false;
}

function resetL2State() {
  if (confirm("Reset Brain Performance System data?")) {
    localStorage.removeItem('bps_level2_state_v1');
    window.location.reload();
  }
}
