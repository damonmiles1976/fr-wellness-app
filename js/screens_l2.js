// ============================================================================
// BRAIN PERFORMANCE SYSTEM - LEVEL 2 NAVIGATION & UI LOGIC
// ============================================================================

// Terminology Translation Mapping by Population
function getTerm(key, population) {
  const map = {
    "First Responder": {
      strengths: "Tactical Assets",
      weaknesses: "Vulnerabilities",
      opportunities: "Force Multipliers",
      threats: "Operational Hazards",
      mental_health: "Cognitive Fitness",
      wellness: "Force Protection",
      stress_response: "Load response",
      burnout: "System degradation",
      self_care: "System maintenance",
      therapy: "Protocol"
    },
    "Veteran": {
      strengths: "Tactical Assets",
      weaknesses: "Vulnerabilities",
      opportunities: "Force Multipliers",
      threats: "Operational Hazards",
      mental_health: "Cognitive Fitness",
      wellness: "Force Protection",
      stress_response: "Load response",
      burnout: "System degradation",
      self_care: "System maintenance",
      therapy: "Protocol"
    },
    "Executive": {
      strengths: "Cognitive Advantages",
      weaknesses: "Performance Gaps",
      opportunities: "Performance Multipliers",
      threats: "Decision Risk Factors",
      mental_health: "Cognitive Performance",
      wellness: "Peak Performance",
      stress_response: "Pressure response",
      burnout: "Cognitive depletion",
      self_care: "Performance maintenance",
      therapy: "Performance protocol"
    },
    "Athlete": {
      strengths: "Performance Assets",
      weaknesses: "Competitive Vulnerabilities",
      opportunities: "Performance Multipliers",
      threats: "Performance Hazards",
      mental_health: "Mental Performance",
      wellness: "Recovery / Performance",
      stress_response: "Pressure response",
      burnout: "Overtraining syndrome",
      self_care: "Recovery protocol",
      therapy: "Recovery protocol"
    },
    "Student": {
      strengths: "Cognitive Advantages",
      weaknesses: "Performance Gaps",
      opportunities: "Study Multipliers",
      mental_health: "Cognitive Performance",
      wellness: "Brain Performance",
      stress_response: "Pressure response",
      burnout: "Cognitive depletion",
      self_care: "Performance protocol",
      therapy: "Performance protocol"
    },
    "Cognitive Longevity": {
      strengths: "Cognitive Strengths",
      weaknesses: "Areas to Support",
      opportunities: "Supportive Factors",
      threats: "Risk Factors",
      mental_health: "Brain Health",
      wellness: "Cognitive Vitality",
      stress_response: "Stress regulation",
      burnout: "Cognitive fatigue",
      self_care: "Brain care protocol",
      therapy: "Brain care protocol"
    }
  };
  const popMap = map[population] || map["Executive"];
  return popMap[key] || key;
}

// Generate 12 quiz questions tailored to selected population
function getQuizQuestions(population) {
  const p = population || "Executive";
  
  // Custom context helpers
  const sleepContext = {
    "First Responder": "shift work and late calls",
    "Veteran": "deployment memory or hyper-vigilance",
    "Executive": "late-night emails and travel pressure",
    "Athlete": "intense physical load and competition stress",
    "Student": "exam stress and late night study sessions",
    "Cognitive Longevity": "daily routine and winding down"
  }[p] || "workload and daily stress";

  const demandTerm = {
    "First Responder": "incident response",
    "Veteran": "mission operations",
    "Executive": "board presentations",
    "Athlete": "competitive games",
    "Student": "multi-hour exams",
    "Cognitive Longevity": "daily activities"
  }[p] || "high-stakes work";

  const focusFalloff = {
    "First Responder": ["Decision speed under pressure", "Situational awareness", "Tactical composure"],
    "Veteran": ["Threat assessment speed", "Sustained focus", "Calm execution"],
    "Executive": ["Strategic thinking quality", "Analytical detail validation", "Patience in negotiation"],
    "Athlete": ["Reaction time & reflex speed", "Decision speed & game intelligence", "Visual tracking & composure"],
    "Student": ["Reading comprehension speed", "Memory retrieval", "Sustained study focus"],
    "Cognitive Longevity": ["Finding specific words", "Following complex stories", "Remembering recent minor details"]
  }[p] || ["Focus and concentration", "Decision speed", "Composure"];

  return [
    { text: `How does ${sleepContext} impact your sleep quality?`, options: ["I wake up frequently and toss", "I struggle to turn my mind off to fall asleep", "I sleep deeply but wake up fatigued"] },
    { text: `Where does your performance typically fall off first under sustained fatigue?`, options: focusFalloff },
    { text: `How long does it take your brain to wind down after a high-stakes ${demandTerm}?`, options: ["Less than 30 minutes", "1 to 2 hours", "Several hours, or I stay wired"] },
    { text: `In sudden, high-stress situations, what is your primary autonomic load response?`, options: ["I get hyper-focused and cold-calm", "I feel a surge of nervous energy/jitters", "I feel a momentary pause or execution block"] },
    { text: `Do you experience decision hesitation (a buffering lag) under cognitive load?`, options: ["Rarely, I trust my first gut read", "Occasionally, when I over-analyze", "Frequently, I know the answer but hesitate to act"] },
    { text: "When do you experience your natural peak cognitive energy and focus?", options: ["Early morning hours", "Late morning to afternoon", "Evening or late night shifts"] },
    { text: "How long can you focus deeply on a high-value task before needing a micro-recovery break?", options: ["More than 90 minutes", "45 to 60 minutes", "Less than 30 minutes"] },
    { text: `If interrupted during a complex task, how quickly can you regain your previous cognitive flow?`, options: ["I pivot back and re-focus immediately", "It takes me 5-10 minutes to settle back in", "I feel drained and struggle to resume it"] },
    { text: "How do crowded, high-sensory or loud environments impact your performance?", options: ["I find them stimulating and energizing", "I can easily block them out as neutral background", "I find them draining and highly irritating"] },
    { text: "How does caffeine affect your focus and nervous system?", options: ["It locks me in and calms me down", "It makes me jumpy/jittery without focus", "I need it to stay baseline; no strong buzz"] },
    { text: "How often do you experience midday 'brain fog' or a sudden drop in processing speed?", options: ["Rarely or never", "Regularly in the early afternoon", "Daily under sustained pressure"] },
    { text: `What is your primary target goal for this Brain Performance program?`, options: [
      `Maximize my baseline ${getTerm('strengths', p)}`,
      `Minimize my active ${getTerm('weaknesses', p)}`,
      `Achieve faster recovery and ${getTerm('wellness', p)}`
    ] }
  ];
}

let currentQuizIndex = 0;

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  loadL2State();
  
  // Check for first responder entry redirect
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('entry') === 'fr') {
    l2_state.population = "First Responder";
    l2_state.lifeProfile = "Family Operator"; // standard default
    l2_state.dailySchedule = "Rotating"; // standard rotating shift
    l2_state.contextField1 = "Law Enforcement";
    l2_state.contextField2 = "Chicago PD / Patrol";
    
    // Default FR qEEG metrics matching mock profile
    l2_state.qEEG = {
      posteriorAlphaZ: -2.2,
      posteriorAlphaPeakFreq: 9.2,
      frontalAlphaPeakFreq: 10.5,
      frontalDeltaZ: 2.1,
      betaRegulationZ: 1.5,
      tbiSeverityIndex: 4.2
    };

    // Parse Level 1 state
    try {
      const l1_saved = localStorage.getItem('fr_wellness_app_state_v1');
      if (l1_saved) {
        const l1_state = JSON.parse(l1_saved);
        if (l1_state.l2_telemetry) {
          l2_state.l1_telemetry = l1_state.l2_telemetry;
        }
      }
    } catch (e) {
      console.error("Failed to parse L1 state", e);
    }
    
    saveL2State();
  }
  
  if (l2_state.playbookSections) {
    renderL2Home();
    navigateToL2('screen-l2-home');
  } else if (l2_state.population) {
    navigateToL2('screen-l2-profile');
  } else {
    navigateToL2('screen-discovery-1');
  }
});

// —— MOCK DATA LOADER ——
function loadMockData() {
  const pop = l2_state.population;
  if (!pop || !L2_MOCK_PROFILES[pop]) {
    alert("No population selected or mock data missing.");
    return;
  }
  
  const mock = L2_MOCK_PROFILES[pop];
  
  document.getElementById('input-lifeProfile').value = mock.lifeProfile;
  document.getElementById('input-dailySchedule').value = mock.dailySchedule;
  
  // Dynamic fields rendering must run first if context1/context2 elements don't exist yet
  renderDynamicContextFields();
  document.getElementById('input-context1').value = mock.contextField1;
  document.getElementById('input-context2').value = mock.contextField2;
  
  document.getElementById('input-postAlphaZ').value = mock.qEEG.posteriorAlphaZ;
  document.getElementById('input-postAlphaHz').value = mock.qEEG.posteriorAlphaPeakFreq;
  document.getElementById('input-frontAlphaHz').value = mock.qEEG.frontalAlphaPeakFreq;
  document.getElementById('input-frontDeltaZ').value = mock.qEEG.frontalDeltaZ;
  document.getElementById('input-betaRegZ').value = mock.qEEG.betaRegulationZ;
  document.getElementById('input-tbiIndex').value = mock.qEEG.tbiSeverityIndex;
  
  document.getElementById('input-scanDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('input-normativeDatabase').value = "NeuroGuide";
  document.getElementById('input-supplements').value = mock.supplements || "Melatonin (3mg evening), Multivitamin (1x daily AM)";
}

// —— SETTINGS & ARCHIVE HELPERS ——
function saveSettings() {
  const apiKey = document.getElementById('input-apiKey').value.trim();
  l2_state.apiKey = apiKey;
  saveL2State();
  alert("Settings saved successfully.");
}

function renderSettingsArchive() {
  const container = document.getElementById('settings-archive-list');
  if (!container) return;
  
  if (!l2_state.playbookArchive || l2_state.playbookArchive.length === 0) {
    container.innerHTML = `<p class="italic text-[10px]">No historical versions archived yet.</p>`;
    return;
  }
  
  container.innerHTML = l2_state.playbookArchive.map((item, idx) => `
    <div class="flex justify-between items-center border border-slate-200 p-2.5 rounded-lg mb-2 bg-slate-50">
      <div>
        <strong class="text-navy text-[11px] block">Playbook Version ${idx + 1}</strong>
        <span class="text-[9px] text-grayText-secondary font-mono">${item.date} &middot; ${item.sessionCount} Sessions</span>
      </div>
      <button onclick="restorePlaybookArchive(${idx})" class="px-2 py-1 bg-brandBlue-bg text-brandBlue-text hover:bg-blue-100 font-bold text-[10px] rounded transition-colors">
        Restore
      </button>
    </div>
  `).join('');
}

function restorePlaybookArchive(idx) {
  const item = l2_state.playbookArchive[idx];
  if (!item) return;
  if (confirm(`Do you want to restore and view archived playbook version ${idx + 1} generated on ${item.date}?`)) {
    l2_state.playbookSections = JSON.parse(JSON.stringify(item.sections));
    l2_state.qEEG = JSON.parse(JSON.stringify(item.qEEG));
    saveL2State();
    renderL2Home();
    navigateToL2('screen-l2-home');
  }
}

function archiveCurrentPlaybook() {
  if (l2_state.playbookSections) {
    const archiveItem = {
      date: l2_state.scanDate || new Date().toISOString().split('T')[0],
      sessionCount: l2_state.neurofeedbackSessions || 0,
      sections: JSON.parse(JSON.stringify(l2_state.playbookSections)),
      qEEG: JSON.parse(JSON.stringify(l2_state.qEEG))
    };
    if (!l2_state.playbookArchive) l2_state.playbookArchive = [];
    l2_state.playbookArchive.push(archiveItem);
  }
}

// —— SAVE AND GENERATE ——
function saveProfileAndGenerate() {
  // Archive old version if it exists
  archiveCurrentPlaybook();

  l2_state.lifeProfile = document.getElementById('input-lifeProfile').value;
  l2_state.dailySchedule = document.getElementById('input-dailySchedule').value;
  l2_state.contextField1 = document.getElementById('input-context1').value;
  l2_state.contextField2 = document.getElementById('input-context2').value;
  
  l2_state.qEEG.posteriorAlphaZ = parseFloat(document.getElementById('input-postAlphaZ').value);
  l2_state.qEEG.posteriorAlphaPeakFreq = parseFloat(document.getElementById('input-postAlphaHz').value);
  l2_state.qEEG.frontalAlphaPeakFreq = parseFloat(document.getElementById('input-frontAlphaHz').value);
  l2_state.qEEG.frontalDeltaZ = parseFloat(document.getElementById('input-frontDeltaZ').value);
  l2_state.qEEG.betaRegulationZ = parseFloat(document.getElementById('input-betaRegZ').value);
  l2_state.qEEG.tbiSeverityIndex = parseFloat(document.getElementById('input-tbiIndex').value);
  
  l2_state.scanDate = document.getElementById('input-scanDate').value;
  l2_state.normativeDatabase = document.getElementById('input-normativeDatabase').value;
  l2_state.supplements = document.getElementById('input-supplements').value;
  
  saveL2State();
  
  // Transition to Loading Screen
  navigateToL2('screen-l2-loading');
  
  generatePlaybookWithAI();
}

function simulateAIGeneration() {
  const statusEl = document.getElementById('l2-loading-status');
  const progressContainer = document.getElementById('l2-loading-progress-container');
  
  if (statusEl) statusEl.textContent = "Connecting to Brain Performance AI engine...";
  
  const sections = [
    { code: "S01", name: "Brain Profile" },
    { code: "S02", name: "Daily Performance System" },
    { code: "S03", name: "High-Stakes Event Protocol" },
    { code: "S04", name: "Multi-Day Demand Management" },
    { code: "S05", name: "Life Integration" },
    { code: "S06", name: "Supplement Protocol" },
    { code: "S07", name: "Auditory Entrainment Protocol" },
    { code: "S08", name: "7-Day Cognitive Meal Program" },
    { code: "S09", name: "Fatigue Warning & Quick Ref" }
  ];
  
  if (progressContainer) {
    progressContainer.classList.remove('hidden');
    progressContainer.innerHTML = sections.map(sec => `
      <div id="loading-sec-${sec.code}" class="flex items-center justify-between text-[11px] text-grayText-secondary pb-1.5 last:pb-0">
        <span>${sec.code} - ${sec.name}</span>
        <span class="sec-status"><i class="ti ti-circle-dashed animate-spin text-brandBlue-text"></i></span>
      </div>
    `).join('');
  }
  
  let currentSecIdx = 0;
  
  const interval = setInterval(() => {
    if (currentSecIdx < sections.length) {
      const sec = sections[currentSecIdx];
      if (statusEl) statusEl.textContent = `Generating ${sec.code} for ${l2_state.population}...`;
      
      const secRow = document.getElementById(`loading-sec-${sec.code}`);
      if (secRow) {
        secRow.querySelector('.sec-status').innerHTML = `<i class="ti ti-checkbox text-brandGreen-text text-sm"></i>`;
        secRow.classList.remove('text-grayText-secondary');
        secRow.classList.add('text-brandGreen-text', 'font-semibold');
      }
      
      currentSecIdx++;
    } else {
      clearInterval(interval);
      if (statusEl) statusEl.textContent = "Playbook compilation complete.";
      setTimeout(() => {
        buildPlaybookData();
        renderL2Home();
        navigateToL2('screen-l2-home');
      }, 800);
    }
  }, 500);
}

async function generatePlaybookWithAI() {
  const statusEl = document.getElementById('l2-loading-status');
  const progressContainer = document.getElementById('l2-loading-progress-container');
  
  if (statusEl) statusEl.textContent = "Connecting to Brain Performance AI engine...";

  // 1. Perform availability check
  let useAI = false;
  if (l2_state.apiKey && l2_state.apiKey.trim() !== '') {
    useAI = true;
  } else {
    try {
      const testRes = await fetch('/.netlify/functions/generatePlaybook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ping: true })
      });
      if (testRes.status !== 404) {
        useAI = true;
      }
    } catch (e) {
      console.log("Netlify function check failed, falling back to local simulation.", e);
    }
  }

  if (!useAI) {
    console.log("No AI configuration available. Falling back to simulation.");
    simulateAIGeneration();
    return;
  }
  
  const sections = [
    { code: "S01", name: "Brain Profile" },
    { code: "S02", name: "Daily Performance System" },
    { code: "S03", name: "High-Stakes Event Protocol" },
    { code: "S04", name: "Multi-Day Demand Management" },
    { code: "S05", name: "Life Integration" },
    { code: "S06", name: "Supplement Protocol" },
    { code: "S07", name: "Auditory Entrainment Protocol" },
    { code: "S08", name: "7-Day Cognitive Meal Program" },
    { code: "S09", name: "Fatigue Warning & Quick Ref" }
  ];
  
  if (progressContainer) {
    progressContainer.classList.remove('hidden');
    progressContainer.innerHTML = sections.map(sec => `
      <div id="loading-sec-${sec.code}" class="flex items-center justify-between text-[11px] text-grayText-secondary pb-1.5 last:pb-0">
        <span>${sec.code} - ${sec.name}</span>
        <span class="sec-status"><i class="ti ti-circle-dashed animate-spin text-brandBlue-text"></i></span>
      </div>
    `).join('');
  }
  
  const generatedPlaybook = [];

  for (let i = 0; i < sections.length; i++) {
    const sec = sections[i];
    if (statusEl) statusEl.textContent = `Generating ${sec.code} via Claude AI...`;
    const secRow = document.getElementById(`loading-sec-${sec.code}`);
    
    try {
      const systemPrompt = getSystemPromptForSection(sec.code);
      let text = null;
      let apiSuccess = false;

      // Try Serverless Function first
      try {
        const response = await fetch('/.netlify/functions/generatePlaybook', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            systemPrompt: systemPrompt,
            sectionId: sec.code
          })
        });

        if (response.ok) {
          const data = await response.json();
          if (data && data.content && data.content[0] && data.content[0].text) {
            text = data.content[0].text;
            apiSuccess = true;
          }
        } else {
          console.warn(`Serverless function failed with status ${response.status}. Trying client-side fallback if key is set.`);
        }
      } catch (e) {
        console.warn("Serverless function call threw error. Trying client-side fallback if key is set.", e);
      }

      // Try client-side direct call if serverless failed and client API key is set
      if (!apiSuccess && l2_state.apiKey && l2_state.apiKey.trim() !== '') {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': l2_state.apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
            'anthropic-dangerous-direct-post-to-browser': 'true'
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-6',
            max_tokens: 1500,
            temperature: 0.4,
            system: systemPrompt,
            messages: [
              { role: 'user', content: `Generate section ${sec.code} for the client.` }
            ]
          })
        });

        if (response.ok) {
          const data = await response.json();
          if (data && data.content && data.content[0] && data.content[0].text) {
            text = data.content[0].text;
            apiSuccess = true;
          }
        } else {
          throw new Error(`Direct Anthropic API call failed: ${response.statusText}`);
        }
      }

      if (!apiSuccess || !text) {
        throw new Error("No successful AI generation response obtained.");
      }
      
      generatedPlaybook.push({
        id: sec.code,
        title: sec.name,
        html: text
      });
      
      if (secRow) {
        secRow.querySelector('.sec-status').innerHTML = `<i class="ti ti-checkbox text-brandGreen-text text-sm"></i>`;
        secRow.classList.remove('text-grayText-secondary');
        secRow.classList.add('text-brandGreen-text', 'font-semibold');
      }
    } catch (e) {
      console.error(`Failed to generate ${sec.code} with AI, falling back to local engine`, e);
      const fallbackSection = buildLocalFallbackSection(sec.code);
      generatedPlaybook.push(fallbackSection);
      
      if (secRow) {
        secRow.querySelector('.sec-status').innerHTML = `<i class="ti ti-alert-triangle text-amber-500 text-sm" title="Fallback used"></i>`;
        secRow.classList.remove('text-grayText-secondary');
        secRow.classList.add('text-brandAmber-text', 'font-semibold');
      }
    }
  }
  
  l2_state.playbookSections = generatedPlaybook;
  saveL2State();
  
  if (statusEl) statusEl.textContent = "Playbook compilation complete.";
  setTimeout(() => {
    renderL2Home();
    navigateToL2('screen-l2-home');
  }, 800);
}

function getSystemPromptForSection(sectionId) {
  const pop = l2_state.population;
  const termMap = {
    "First Responder": "Tactical/Force Protection tone. Use operational terms like Tactical Assets (strengths), Vulnerabilities (weaknesses), Force Multipliers (opportunities), Operational Hazards (threats), Cognitive Fitness (mental health), Force Protection (wellness), Load response (stress response), System degradation (burnout), System maintenance (self-care), Protocol (therapy).",
    "Veteran": "Mission-focused tone. Use operational terms like Tactical Assets (strengths), Vulnerabilities (weaknesses), Force Multipliers (opportunities), Operational Hazards (threats), Cognitive Fitness (mental health), Force Protection (wellness), Load response (stress response), System degradation (burnout), System maintenance (self-care), Protocol (therapy).",
    "Executive": "Sharp, ROI-oriented tone. Use terms like Cognitive Advantages (strengths), Performance Gaps (weaknesses), Performance Multipliers (opportunities), Decision Risk Factors (threats), Cognitive Performance (mental health), Peak Performance (wellness), Pressure response (stress response), Cognitive depletion (burnout), Performance maintenance (self-care).",
    "Athlete": "Performance-focused, competitive tone. Use terms like Performance Assets (strengths), Competitive Vulnerabilities (weaknesses), Performance Multipliers (opportunities), Performance Hazards (threats), Mental Performance (mental health), Recovery / Performance (wellness), Overtraining syndrome (burnout), Recovery protocol (therapy).",
    "Student": "Academic-focused tone. Use terms like Cognitive Advantages (strengths), Performance Gaps (weaknesses), Study Multipliers (opportunities), Cognitive Performance (mental health), Brain Performance (wellness), Cognitive depletion (burnout), Performance protocol (therapy).",
    "Cognitive Longevity": "Science-forward, proactive brain health tone. Use terms like Cognitive Strengths (strengths), Areas to Support (weaknesses), Brain Health (mental health), Cognitive Vitality (wellness), Cognitive fatigue (burnout), Brain care protocol (therapy)."
  };
  const populationTone = termMap[pop] || termMap["Executive"];
  
  return `You are a qEEG-informed cognitive performance specialist writing section ${sectionId} of a personalized Brain Performance Playbook for a ${pop} client.
  
Tone and Style Rules:
- Adapt language register and tone strictly to the ${pop} population: ${populationTone}
- CRITICAL: Never use clinical, medical, psychiatric, or mental-health jargon (e.g., do not use words like 'therapy', 'depression', 'anxiety', 'PTSD', 'disorder', 'treatment', 'patient', 'clinician', 'diagnosis', 'medical').
- Output content as clean, semantic HTML divs, paragraphs, tables, lists, and headings, designed to fit inside the playbook container. Do not output markdown or complete HTML documents.

Input Profile Data:
- Population: ${pop}
- Life Profile: ${l2_state.lifeProfile} (Solo/Family Operator)
- Daily Schedule: ${l2_state.dailySchedule}
- Context Details: ${l2_state.contextField1 || ''} & ${l2_state.contextField2 || ''}
- qEEG Metrics:
  - Posterior Alpha Z-Score: ${l2_state.qEEG.posteriorAlphaZ}
  - Posterior Alpha Peak Frequency (Hz): ${l2_state.qEEG.posteriorAlphaPeakFreq}
  - Frontal Alpha Peak Frequency (Hz): ${l2_state.qEEG.frontalAlphaPeakFreq}
  - Frontal Delta Z-Score (FP1/F7): ${l2_state.qEEG.frontalDeltaZ}
  - Beta Regulation Z-Score: ${l2_state.qEEG.betaRegulationZ}
  - TBI Severity Index: ${l2_state.qEEG.tbiSeverityIndex}
- Current supplements: ${l2_state.supplements || 'None'}
${l2_state.l1_telemetry ? `- Level 1 Sleep Avg: ${l2_state.l1_telemetry.sleep_avg_30days || ''} hrs, OT Avg: ${l2_state.l1_telemetry.ot_avg_30days || ''} hrs` : ''}

For Section ${sectionId}, you must generate detailed recommendations.
${getSectionPromptGuide(sectionId)}`;
}

function getSectionPromptGuide(sectionId) {
  const guides = {
    "S01": `Generate a detailed Brain Profile. It must translate qEEG clinical metrics into population-understandable terms.
Required structure:
1. Executive Summary: 2-3 sentences.
2. Performance Assets table: strengths + translation.
3. Performance Vulnerabilities table: deficits + daily impact.
4. If frontal-posterior APF gradient exists (frontal is > 2 Hz faster than posterior), output the LOCKED Processing Lag section:
"What you are feeling is not low confidence. Your frontal cortex completed the read. Your integration system is finishing the synthesis. This is Processing Lag -- the system buffering, not failing. Trust the first read. The words will follow the decision."
5. Targets table: showing baseline, 20-session, and 30-session neurological targets.`,
    "S02": `Generate the Daily Performance System.
Map optimal Sprint, Sustain, and Recovery zones based on schedule. Detail the 5-5-5 Reset:
1. 5 minutes eyes closed.
2. 5 deep diaphragmatic breaths (4s inhale, 6s exhale).
3. 5 minutes soft-focus distant gaze.`,
    "S03": `Generate High-Stakes Event Protocol.
Pre-event priming sequence: 2 min box breathing, 3 min 10 Hz entrainment (eyes closed), 2 min mental rehearsal, 3 min 40 Hz entrainment (eyes open). Include the LOCKED Processing Lag prompt (same text as S01).`,
    "S04": `Generate Multi-Day Demand Management.
Day-by-day load management (Day 1: 100%, Day 2: 75% with Recovery extension, Day 3+: 50% triage). List 3 return-to-baseline self-assessment markers.`,
    "S05": `Generate Life Integration.
Branch on Solo vs Family Operator. If Family, include the pre-written Family Translator Share Snippet:
"After a [shift/long day/competition/exam], my brain is in a different mode than when I left. This is not personal. There is a neurological transition that takes 20-40 minutes. If I seem distant, give me that window. I will come to you when I am back."`,
    "S06": `Generate Supplement Protocol.
Every compound must address a specific qEEG Z-score.
For each compound: Name & dose, Z-Score Target, Mechanism (2-3 sentences), Timing.
Include Magnesium L-Threonate & Omega-3 (for posterior alpha Z < -1.5), L-Theanine (alpha support), Methylated B-complex (for frontal delta Z > 1.5), Vitamin D3+K2 & Phosphatidylserine (universal), Lion's Mane & CoQ10 (if TBI > 4.0), Ashwagandha (if beta Z > 2.0).
Show daily timing timeline. For Athletes, add the NCAA compliance banner. Close with the required physician review warning.`,
    "S07": `Generate Auditory Entrainment Protocol.
Calibrate 10 Hz Alpha entrainment duration (15m for mild, 20m for moderate, 25m for severe posterior alpha Z). Detail 40 Hz Gamma morning entrainment. Pre-sleep ramp-down (10 Hz -> 6 Hz -> 3 Hz). Include links to generators.`,
    "S08": `Generate 7-Day Cognitive Meal Program.
caloric/protein targets. Give shift-friendly, grab-and-go options for First Responder; pre/post training timing for Athlete; campus-compatible for Student; restaurant guidelines for Executive; Mediterranean anti-inflammatory parameters for Longevity.`,
    "S09": `Generate Fatigue Warning System & Quick Reference.
Green (Optimal), Yellow (Early Fade - reset now), Red (Depleted - halt decisions) warning details.
Include the Quick Reference Card with Primary Asset, Primary Vulnerability, the Population Rule, and Daily Non-negotiables.`
  };
  return guides[sectionId] || '';
}

function getLocalSectionHtml(sectionId) {
  const tempSections = l2_state.playbookSections;
  buildPlaybookData();
  const fallbackSec = l2_state.playbookSections.find(s => s.id === sectionId);
  const fallbackHtml = fallbackSec ? fallbackSec.html : '';
  l2_state.playbookSections = tempSections;
  return fallbackHtml;
}

function buildLocalFallbackSection(sectionId) {
  const html = getLocalSectionHtml(sectionId);
  const names = {
    "S01": "Brain Profile",
    "S02": "Daily Performance System",
    "S03": "High-Stakes Event Protocol",
    "S04": "Multi-Day Demand Management",
    "S05": "Life Integration",
    "S06": "Supplement Protocol",
    "S07": "Auditory Entrainment Protocol",
    "S08": "7-Day Cognitive Meal Program",
    "S09": "Fatigue Warning & Quick Ref"
  };
  return {
    id: sectionId,
    title: names[sectionId] || "Section",
    html: html + `<!-- fallback local rule-based generation -->`
  };
}

function buildPlaybookData() {
  const pop = l2_state.population || "First Responder";
  const pAz = l2_state.qEEG.posteriorAlphaZ || -1.5;
  const pAhz = l2_state.qEEG.posteriorAlphaPeakFreq || 9.5;
  const fAhz = l2_state.qEEG.frontalAlphaPeakFreq || 10.0;
  const fDz = l2_state.qEEG.frontalDeltaZ || 2.0;
  const bRz = l2_state.qEEG.betaRegulationZ || 1.2;
  const tbi = l2_state.qEEG.tbiSeverityIndex || 1.0;
  const schedule = l2_state.dailySchedule || "Standard";
  const profile = l2_state.lifeProfile || "Solo Operator";
  const context1 = l2_state.contextField1 || "";
  const context2 = l2_state.contextField2 || "";
  
  // Dynamic translations
  const strengthsLabel = getTerm('strengths', pop);
  const weaknessesLabel = getTerm('weaknesses', pop);
  const wellnessLabel = getTerm('wellness', pop);
  const burnoutLabel = getTerm('burnout', pop);
  
  // Specific contextual descriptions
  const demandContext = {
    "First Responder": "tactical response shifts and rapid command decisions",
    "Veteran": "mission operations and high-vigilance post-service transitions",
    "Executive": "high-stakes negotiations, M&A due diligence, and CEO decision-making",
    "Athlete": "high-intensity game scenarios and competitive visual tracking",
    "Student": "multi-hour academic writing and intense board preparation",
    "Cognitive Longevity": "daily memory recall, speech fluency, and cognitive energy preservation"
  }[pop] || "sustained high-demand environments";

  const eventName = {
    "First Responder": "critical incident or emergency response",
    "Veteran": "high-stress civilian transition event",
    "Executive": "boardroom pitch or critical negotiation",
    "Athlete": "championship game or tryout",
    "Student": "final licensing examination or bar prep",
    "Cognitive Longevity": "stressful family consultation or travel logistics"
  }[pop] || "high-stakes event";

  // Timeline zone definitions
  let sprintHours = "08:00 - 11:00";
  let sustainHours = "11:00 - 14:00";
  let recoveryHours = "14:00+";
  if (schedule === "Early riser") {
    sprintHours = "06:00 - 10:00";
    sustainHours = "10:00 - 13:00";
    recoveryHours = "13:00+";
  } else if (schedule === "Late") {
    sprintHours = "10:00 - 13:00";
    sustainHours = "13:00 - 16:00";
    recoveryHours = "16:00+";
  } else if (schedule === "Rotating") {
    sprintHours = "First 4 hours of shift";
    sustainHours = "Mid 3 hours of shift";
    recoveryHours = "Last 3+ hours of shift";
  }

  // Auditory Alpha duration based on Z-score
  let alphaDuration = 15;
  if (pAz <= -2.0 && pAz > -3.0) alphaDuration = 20;
  if (pAz <= -3.0) alphaDuration = 25;

  const sections = [
    {
      id: "S01",
      title: "Brain Profile",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            <strong>Executive Summary:</strong> Individual brain map analysis reveals a high-efficiency frontal network with an executive processing speed of ${fAhz} Hz, providing solid baseline <strong>${strengthsLabel}</strong> during brief tasks. However, objective posterior data indicates a significant deficit in occipital and parietal alpha power (Z = ${pAz}), representing a high vulnerability to rapid cognitive depletion and visual fatigue. This profile requires structured recovery intervals to protect against premature <strong>${burnoutLabel}</strong> during ${demandContext}.
          </p>
          
          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-3 flex items-center gap-1.5"><i class="ti ti-circle-check text-brandGreen-text text-sm"></i> ${strengthsLabel}</h4>
            <div class="flex justify-between items-center border-b border-slate-100 pb-2 mb-2">
              <span class="text-xs font-semibold text-navy">Frontal Alpha Speed (${fAhz} Hz)</span>
              <span class="text-xs font-bold text-brandGreen-text">Exceptional Pacing</span>
            </div>
            <p class="text-[11px] text-grayText-secondary leading-relaxed">Drives rapid information extraction, high-speed logical modeling, and initial response readiness under novel demands.</p>
          </div>
          
          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-3 flex items-center gap-1.5"><i class="ti ti-circle-x text-brandRed-text text-sm"></i> ${weaknessesLabel}</h4>
            <div class="flex justify-between items-center border-b border-slate-100 pb-2 mb-2">
              <span class="text-xs font-semibold text-navy">Posterior Alpha Power (Z = ${pAz})</span>
              <span class="text-xs font-bold text-brandRed-text font-mono">Active Deficit (Z = ${pAz})</span>
            </div>
            <p class="text-[11px] text-grayText-secondary leading-relaxed">Indicates visual and spatial processing fatigue, causing difficulty sustaining attention over multi-hour shifts and diminished autonomic recovery.</p>
          </div>
          
          ${(fAhz - pAhz >= 2.0) ? `
          <div class="bg-brandCoral-bg border-l-4 border-coral p-3 rounded-r-xl">
            <strong class="text-xs text-brandCoral-text block mb-1 flex items-center gap-1 font-bold uppercase"><i class="ti ti-alert-triangle text-sm"></i> Processing Lag Identified</strong>
            <p class="text-[11px] text-navy leading-relaxed italic">
              Your frontal executive centers are running at ${fAhz} Hz, while your posterior sensory integration centers are running at ${pAhz} Hz (a discrepancy of ${(fAhz - pAhz).toFixed(1)} Hz). This F-P gradient creates an objective "processing lag"—a neurological buffering delay where you have completed the cognitive read but experience a momentary hesitation before physical or verbal execution.
            </p>
          </div>
          ` : ''}

          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-3">Neurological Trajectory Targets</h4>
            <table class="w-full text-left text-[11px] text-grayText-secondary">
              <thead>
                <tr class="border-b border-surface-border font-bold text-navy">
                  <th class="pb-1.5">Metric</th>
                  <th class="pb-1.5">Baseline</th>
                  <th class="pb-1.5">20 Sessions Target</th>
                  <th class="pb-1.5">30 Sessions Target</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-slate-100">
                  <td class="py-2 text-navy font-semibold">Posterior Alpha (Z)</td>
                  <td class="py-2 font-mono">${pAz}</td>
                  <td class="py-2 font-mono">${(pAz * 0.6).toFixed(1)}</td>
                  <td class="py-2 font-mono text-brandGreen-text font-bold">&gt; -1.0</td>
                </tr>
                <tr class="border-b border-slate-100">
                  <td class="py-2 text-navy font-semibold">Frontal Delta (Z)</td>
                  <td class="py-2 font-mono">${fDz}</td>
                  <td class="py-2 font-mono">${(fDz * 0.5).toFixed(1)}</td>
                  <td class="py-2 font-mono text-brandGreen-text font-bold">&lt; +1.0</td>
                </tr>
                <tr>
                  <td class="py-2 text-navy font-semibold">TBI Severity Index</td>
                  <td class="py-2 font-mono">${tbi}</td>
                  <td class="py-2 font-mono">${(tbi * 0.7).toFixed(1)}</td>
                  <td class="py-2 font-mono text-brandGreen-text font-bold">&lt; 3.0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    {
      id: "S02",
      title: "Daily Performance",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            Your zone-based schedule is calibrated to a <strong>${schedule}</strong> routine and a posterior alpha recharge threshold of ${pAz} Z.
          </p>
          
          <div class="space-y-3">
            <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm border-l-4 border-brandGreen-text">
              <div class="flex justify-between items-center mb-1">
                <strong class="text-navy text-xs uppercase font-bold tracking-wide">Sprint Zone (${sprintHours})</strong>
                <span class="text-[9px] bg-brandGreen-bg text-brandGreen-text px-2 py-0.5 rounded font-bold">Max Output</span>
              </div>
              <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">Front-load your most complex, high-stakes cognitive demands here. Your frontal speed is peak, and posterior alpha centers are fully charged.</p>
            </div>
            
            <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm border-l-4 border-brandAmber-text">
              <div class="flex justify-between items-center mb-1">
                <strong class="text-navy text-xs uppercase font-bold tracking-wide">Sustain Zone (${sustainHours})</strong>
                <span class="text-[9px] bg-brandAmber-bg text-brandAmber-text px-2 py-0.5 rounded font-bold">Interval Operations</span>
              </div>
              <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">Use structured 45-minute working intervals followed by 5-minute micro-recovery periods (eyes closed, deep exhale). Posterior alpha is beginning to deplete.</p>
            </div>
            
            <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm border-l-4 border-brandBlue-text">
              <div class="flex justify-between items-center mb-1">
                <strong class="text-navy text-xs uppercase font-bold tracking-wide">Recovery Zone (${recoveryHours})</strong>
                <span class="text-[9px] bg-brandBlue-bg text-brandBlue-text px-2 py-0.5 rounded font-bold">System Decompression</span>
              </div>
              <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">Limit heavy cognitive input, administrative reading, or complex decision-making. Transition to routine tasks, entrainment protocols, and active offline recovery.</p>
            </div>
          </div>

          <div class="bg-slate-100 border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-2">The 5-5-5 Emergency Reset</h4>
            <p class="text-[11px] text-grayText-secondary leading-relaxed mb-2 font-sans">When transitioning into a Yellow Zone state or experiencing cognitive fade, perform this sequence immediately:</p>
            <ol class="list-decimal pl-5 text-[11px] text-grayText-secondary space-y-1 font-sans">
              <li>Close your eyes for exactly 5 minutes (eliminates 80% of visual sensory load).</li>
              <li>Take 5 diaphragmatic breaths with a 4-second inhale and 6-second slow, audible exhale.</li>
              <li>Spend 5 minutes gazing at a distant object in soft-focus mode to release near-point focus strain.</li>
            </ol>
          </div>
        </div>
      `
    },
    {
      id: "S03",
      title: "High-Stakes Event",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            Execute this precise sequence before any high-stakes <strong>${eventName}</strong> to synchronize your neural networks.
          </p>
          
          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-3 flex items-center gap-1.5"><i class="ti ti-list text-brandBlue-text text-sm"></i> Pre-Event Priming Checklist</h4>
            <div class="space-y-3 text-[11px] text-grayText-secondary">
              <div class="flex items-start gap-2">
                <span class="w-12 text-navy font-bold font-mono shrink-0">-10 mins</span>
                <p class="leading-relaxed"><strong>Box Breathing (2 min):</strong> Inhale 4s, hold 4s, exhale 4s, hold 4s. Promotes autonomic balance.</p>
              </div>
              <div class="flex items-start gap-2">
                <span class="w-12 text-navy font-bold font-mono shrink-0">-8 mins</span>
                <p class="leading-relaxed"><strong>10 Hz Auditory Entrainment (3 min):</strong> Eyes closed. Strengthens posterior alpha rhythms to build visuo-spatial composure.</p>
              </div>
              <div class="flex items-start gap-2">
                <span class="w-12 text-navy font-bold font-mono shrink-0">-5 mins</span>
                <p class="leading-relaxed"><strong>Mental Rehearsal (2 min):</strong> Mentally visualize the positive execution of the first three critical decisions.</p>
              </div>
              <div class="flex items-start gap-2">
                <span class="w-12 text-navy font-bold font-mono shrink-0">-3 mins</span>
                <p class="leading-relaxed"><strong>40 Hz Gamma Entrainment (3 min):</strong> Eyes open, standing posture. Triggers cortical binding to maximize prefrontal focus.</p>
              </div>
            </div>
          </div>

          <div class="bg-navy border-l-4 border-coral p-4 rounded-r-xl text-white">
            <div class="flex items-center gap-2 mb-1.5 text-coral shrink-0">
              <i class="ti ti-lock text-sm"></i>
              <strong class="text-xs font-bold uppercase tracking-wider">Processing Lag Protocol</strong>
            </div>
            <p class="text-[11px] text-white/90 leading-relaxed font-sans italic">
              "What you are feeling is not low confidence. Your frontal cortex completed the read. Your integration system is finishing the synthesis. This is Processing Lag -- the system buffering, not failing. Trust the first read. The words will follow the decision."
            </p>
            <button onclick="window.open('https://mynoise.net/NoiseMachines/isochronicBrainwaveGenerator.php', '_blank')" class="mt-3.5 py-2 px-3 bg-white/10 text-white rounded-lg hover:bg-white/20 text-[10px] font-bold transition-colors flex items-center justify-center gap-1.5 w-full">
              <i class="ti ti-headphones"></i> Launch 10 Hz Isochronic Reset
            </button>
          </div>
        </div>
      `
    },
    {
      id: "S04",
      title: "Multi-Day Demand",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            Visual processing and alpha power depletion compound rapidly across consecutive high-demand days. With your posterior alpha at ${pAz} Z, execute this demand mitigation structure.
          </p>
          
          <div class="space-y-3">
            <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
              <div class="flex justify-between items-center mb-1">
                <strong class="text-navy text-xs uppercase font-bold">Day 1 — Baseline Pacing</strong>
                <span class="text-[9px] bg-slate-100 text-grayText-secondary px-2 py-0.5 rounded font-mono">100% Load</span>
              </div>
              <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">Follow your standard zone schedule. Ensure you consume full supplement doses and secure 7+ hours of sleep.</p>
            </div>
            
            <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
              <div class="flex justify-between items-center mb-1">
                <strong class="text-navy text-xs uppercase font-bold">Day 2 — Structured Pacing</strong>
                <span class="text-[9px] bg-brandAmber-bg text-brandAmber-text px-2 py-0.5 rounded font-mono font-bold">75% Load</span>
              </div>
              <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">Extend your Recovery Zone by 1 hour. Defer low-priority items. Introduce an afternoon 15-minute 10 Hz auditory entrainment session to force-recharge alpha.</p>
            </div>
            
            <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
              <div class="flex justify-between items-center mb-1">
                <strong class="text-navy text-xs uppercase font-bold">Day 3+ — Tactical Triage</strong>
                <span class="text-[9px] bg-brandRed-bg text-brandRed-text px-2 py-0.5 rounded font-mono font-bold">50% Load</span>
              </div>
              <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">Restrict decision-making solely to critical items. Defer all admin reading and reviews. Double the afternoon entrainment dose and strictly implement the 5-5-5 reset.</p>
            </div>
          </div>

          <div class="bg-slate-100 border border-surface-border rounded-xl p-4 shadow-sm text-xs">
            <strong class="text-navy text-xs uppercase font-bold block mb-1">Return-to-Baseline Indicators</strong>
            <p class="text-[11px] text-grayText-secondary mb-2 font-sans">Do not return to full operational workload until you meet these self-assessed recovery markers:</p>
            <ul class="list-disc pl-5 space-y-1 text-[11px] text-grayText-secondary font-sans">
              <li>Reading materials once without needing to re-read lines.</li>
              <li>Waking up naturally before your alarm with visual clarity (no morning brain fog).</li>
              <li>Calm situational responses under minor personal interruptions.</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: "S05",
      title: "Life Integration",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            Your transition program is calibrated for a <strong>${profile}</strong> configuration to manage daily load decompression.
          </p>
          
          ${profile === 'Family Operator' ? `
          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm space-y-3">
            <h4 class="font-bold text-navy text-xs uppercase">Commute De-Escalation Routine</h4>
            <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">
              Do not enter your home immediately in a high-alert state. Decompress during your commute: Turn off talk radio/podcasts, play soft classical or brown noise, and park 2 blocks away to walk for 5 minutes focusing on slow exhales.
            </p>
            
            <div class="bg-slate-50 border border-surface-border p-4 rounded-xl mt-3">
              <h5 class="font-bold text-navy text-xs uppercase mb-1.5 flex items-center gap-1"><i class="ti ti-messages text-brandBlue-text text-sm"></i> Family Translator Share Snippet</h5>
              <p id="family-translator-text" class="text-[11px] text-grayText-secondary italic mb-3 leading-relaxed font-sans">
                "After a ${pop === 'First Responder' ? 'shift' : (pop === 'Athlete' ? 'competition' : 'long day')}, my brain is in a different mode than it was when I left. This is not personal and it is not a mood. There is a neurological transition that takes time -- usually 20 to 40 minutes of quiet before I can be fully present. The research behind my program explains this. If I seem distant when I walk in, give me that window. I will come to you when I am back."
              </p>
              <button onclick="shareFamilyTranslator()" class="py-2 px-3 bg-brandBlue-bg hover:bg-blue-100 text-brandBlue-text text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 w-full">
                <i class="ti ti-share"></i> Share with Family via Text
              </button>
            </div>
          </div>
          ` : `
          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-2">Sensor-Driven Solo Recovery</h4>
            <p class="text-[11px] text-grayText-secondary leading-relaxed mb-3 font-sans">
              Upon arriving home, isolate your sensory inputs for 20 minutes. Dim the lights to zero, remove footwear, and utilize a warm compress over your eyes while listening to a 10 Hz binaural soundscape.
            </p>
            <div class="border-t border-slate-100 pt-3">
              <strong class="text-[10px] text-navy uppercase font-bold block mb-1">Commute Decompression</strong>
              <p class="text-[11px] text-grayText-secondary font-sans">Drive in silence. This allows your visual integration pathways to settle and reduces the high beta regulation tension built up during the day.</p>
            </div>
          </div>
          `}
        </div>
      `
    },
    {
      id: "S06",
      title: "Supplement Protocol",
      html: `
        <div id="s06-gate" class="space-y-4 font-sans">
          <div class="bg-navy p-6 rounded-xl text-center text-white shadow-md relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-tr from-navy to-teal-900 opacity-50"></div>
            <div class="relative z-10 flex flex-col items-center">
              <i class="ti ti-shield-lock text-4xl text-teal-400 mb-3 animate-pulse"></i>
              <h3 class="font-display font-bold text-xl mb-2">Physician Review Required</h3>
              <p class="text-xs text-white/80 mb-6 max-w-sm mx-auto leading-relaxed font-sans">
                This protocol is dynamically compiled from your objective qEEG Z-score findings. Every compound is selected to address specific site and frequency metrics. This is not medical advice.
              </p>
              <button onclick="unlockS06()" class="bg-teal-500 hover:bg-teal-400 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow w-full text-xs">
                I Understand. View Protocol.
              </button>
            </div>
          </div>
        </div>

        <div id="s06-content" class="space-y-4 hidden font-sans">
          <div class="bg-teal-50 border border-teal-200 p-3 rounded-xl flex gap-3 items-start shadow-sm">
            <i class="ti ti-info-circle text-teal-700 mt-0.5 shrink-0 text-sm"></i>
            <p class="text-[11px] text-teal-900 leading-relaxed font-sans">
              <strong>Physician Handoff:</strong> Share this detailed protocol summary sheet with your healthcare provider for conflict review and monitoring.
            </p>
          </div>
          
          ${pop === 'Athlete' ? `
          <div class="bg-brandRed-bg border border-brandRed-text/30 p-3 rounded-xl flex gap-3 items-start shadow-sm">
            <i class="ti ti-alert-triangle text-coral mt-0.5 shrink-0 text-sm"></i>
            <div>
              <p class="text-[11px] font-bold text-coral uppercase tracking-wide mb-0.5 font-sans">NCAA Compliance Shield</p>
              <p class="text-[11px] text-navy font-sans leading-relaxed">
                As a collegiate athlete, you must ensure that all purchased brands of these compounds are explicitly labeled as <strong>NSF Certified for Sport</strong> to comply with NCAA eligibility rules.
              </p>
            </div>
          </div>
          ` : ''}

          ${pop === 'Veteran' ? `
          <div class="bg-amber-50 border border-amber-200 p-3 rounded-xl flex gap-3 items-start shadow-sm">
            <i class="ti ti-alert-circle text-amber-700 mt-0.5 shrink-0 text-sm"></i>
            <p class="text-[11px] text-amber-900 font-sans leading-relaxed">
              <strong>VA Medication Advisory:</strong> If you are taking VA-prescribed SSRIs, antidepressants, or blood thinners, review this supplement stack with your clinician to check for contraindications.
            </p>
          </div>
          ` : ''}

          <!-- Horizontal Waking Timeline -->
          <div class="bg-slate-100 border border-surface-border p-4 rounded-xl shadow-sm">
            <h4 class="font-bold text-navy text-[10px] uppercase tracking-wide mb-3 flex items-center gap-1"><i class="ti ti-timeline text-xs"></i> Waking Day Timeline</h4>
            
            <div class="flex justify-between items-center text-[9px] font-bold text-grayText-secondary uppercase pb-1 border-b border-slate-200 mb-2 font-sans">
              <span>Sprint Zone (AM)</span>
              <span>Sustain Zone (Mid)</span>
              <span>Recovery Zone (PM)</span>
            </div>
            
            <div class="grid grid-cols-3 gap-2 text-center text-[10px] font-sans">
              <div class="bg-brandGreen-bg text-brandGreen-text p-2 rounded-lg font-semibold">
                D3+K2, L-Theanine
              </div>
              <div class="bg-brandAmber-bg text-brandAmber-text p-2 rounded-lg font-semibold">
                Phosphatidylserine
              </div>
              <div class="bg-brandBlue-bg text-brandBlue-text p-2 rounded-lg font-semibold">
                Mg L-Threonate, Omega-3
              </div>
            </div>
          </div>
          
          <h4 class="font-display font-bold text-navy text-sm uppercase tracking-wide border-b border-surface-border pb-2 mt-6 mb-4">Targeted Compounds</h4>

          <!-- Compound cards -->
          ${pAz < -1.5 ? `
          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">Magnesium L-Threonate</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">1.5 - 2g Evening</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: Posterior Alpha (Z = ${pAz})</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Rapidly crosses the blood-brain barrier to support GABA synthesis, reinforcing the inhibitory pathways necessary to generate and stabilize posterior alpha oscillations.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: Evening (Recovery Zone)</span>
              <span>Evidence: Slutsky et al. (2010)</span>
            </div>
          </div>
          
          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">Omega-3 EPA+DHA</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">2,000 - 3,000mg Split</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: Posterior Alpha (Z = ${pAz})</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Incorporates into neuronal cell membranes to optimize structural fluidity, resolving coherence and power drops at parietal sites.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: AM/PM with fat meals</span>
              <span>Evidence: Patrick & Ames (2015)</span>
            </div>
          </div>

          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">L-Theanine</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">100 - 200mg AM</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: Posterior Alpha (Z = ${pAz})</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Triggers rapid alpha power elevation at visual and central channels within 40 minutes of ingestion without causing drowsiness.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: AM (Before Sprint Zone)</span>
              <span>Evidence: Mason et al. (2012)</span>
            </div>
          </div>
          ` : ''}
          
          ${fDz > 1.5 ? `
          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">Methylated B-Complex</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">1x Daily AM</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: Frontal Delta (Z = +${fDz})</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Essential enzymatic cofactors in dopamine and serotonin synthesis. Methylated folate and B12 bypass MTHFR mutations to reduce waking delta excess.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: AM with breakfast</span>
              <span>Evidence: Kennedy (2016)</span>
            </div>
          </div>
          ` : ''}

          ${tbi > 4.0 ? `
          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">Lion's Mane (Hericium erinaceus)</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">500 - 1,000mg AM</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: TBI Severity Index (${tbi})</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Stimulates synthesis of Nerve Growth Factor (NGF) in brain cells, assisting in synaptogenesis and long-term neuroprotection.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: AM with breakfast</span>
              <span>Evidence: Mori et al. (2009)</span>
            </div>
          </div>
          
          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">Coenzyme Q10 (Ubiquinol)</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">200mg AM</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: TBI Severity Index (${tbi})</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Maximizes mitochondrial respiratory chain efficiency to support neural metabolic load during structural repair.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: AM with fat breakfast</span>
              <span>Evidence: Crane (2001)</span>
            </div>
          </div>
          ` : ''}

          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">Vitamin D3 + K2</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">2,000 - 4,000 IU AM</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: Universal Alpha Support</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Regulates tyrosine hydroxylase activity, supporting dopamine levels required to maintain stable baseline alpha rhythms. K2 is crucial for bone routing cofactors.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: AM with fat meal</span>
              <span>Evidence: Patrick & Ames (2015)</span>
            </div>
          </div>
          
          <div class="bg-white border-l-4 border-teal-500 rounded-r-xl p-4 shadow-sm relative">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-navy text-sm">Phosphatidylserine (PS)</h4>
              <span class="text-[10px] bg-slate-100 text-navy font-bold px-2 py-1 rounded font-mono">100 - 300mg Midday</span>
            </div>
            <div class="text-[9px] text-teal-700 font-mono mb-2 bg-teal-50 inline-block px-2 py-0.5 rounded uppercase font-bold">Z-Score Target: Universal Sustain Support</div>
            <p class="text-xs text-grayText-secondary leading-relaxed font-sans"><strong>Mechanism:</strong> Preserves executive battery by attenuating cortisol release during sustained work.</p>
            <div class="mt-2 text-[9px] text-grayText-secondary flex justify-between border-t border-slate-50 pt-2 font-semibold font-sans">
              <span>Timing: Midday with lunch</span>
              <span>Evidence: Crook et al. (1991)</span>
            </div>
          </div>
          
          <!-- CTA buttons in S06 -->
          <div class="pt-4 space-y-2 border-t border-surface-border">
            <button onclick="shareSupplementProtocolWithDoctor()" class="w-full py-3 bg-navy text-white text-xs font-bold rounded-lg hover:bg-navy-hover transition-colors flex items-center justify-center gap-1.5 shadow-sm">
              <i class="ti ti-printer"></i> Share with Your Doctor (Print PDF)
            </button>
            <button onclick="navigateToL2('screen-supplement-tracker')" class="w-full py-3 bg-slate-100 hover:bg-slate-200 text-navy text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-surface-border">
              <i class="ti ti-checkbox"></i> Track Daily in Supplement Tracker
            </button>
          </div>
        </div>
      `
    },
    {
      id: "S07",
      title: "Auditory Entrainment",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            Auditory entrainment leverages isochronic tones to pull cortical networks into desired frequencies (Frequency Following Response). Calibrated to your posterior alpha deficit of ${pAz} Z:
          </p>
          
          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm space-y-3">
            <div>
              <div class="flex justify-between items-center mb-1">
                <span class="text-xs font-bold text-navy font-sans">10 Hz Alpha Entrainment</span>
                <span class="text-[10px] text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded font-mono">${alphaDuration} mins daily</span>
              </div>
              <p class="text-[11px] text-grayText-secondary mb-2 font-sans">Aids posterior alpha generation and visual attention restoration. Execute post-shift/evening.</p>
              <button onclick="window.open('https://mynoise.net/NoiseMachines/isochronicBrainwaveGenerator.php', '_blank')" class="py-1.5 px-3 bg-brandBlue-bg text-brandBlue-text font-bold text-[10px] rounded hover:bg-blue-100 transition-colors flex items-center gap-1">
                <i class="ti ti-external-link text-xs"></i> Launch 10 Hz Generator
              </button>
            </div>
            
            <div class="border-t border-slate-100 pt-3">
              <div class="flex justify-between items-center mb-1">
                <span class="text-xs font-bold text-navy font-sans">40 Hz Gamma Entrainment</span>
                <span class="text-[10px] text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded font-mono">10-15 mins daily</span>
              </div>
              <p class="text-[11px] text-grayText-secondary mb-2 font-sans">Assists frontal cortical binding and processing speed. Execute morning, pre-Sprint Zone.</p>
              <button onclick="window.open('https://mynoise.net/NoiseMachines/forty40HzBrainwaveGenerator.php', '_blank')" class="py-1.5 px-3 bg-brandBlue-bg text-brandBlue-text font-bold text-[10px] rounded hover:bg-blue-100 transition-colors flex items-center gap-1">
                <i class="ti ti-external-link text-xs"></i> Launch 40 Hz Generator
              </button>
            </div>
          </div>

          <div class="bg-slate-100 border border-surface-border p-4 rounded-xl shadow-sm text-xs space-y-2">
            <strong class="text-navy text-xs uppercase font-bold block">Pre-Sleep Ramp-Down Sequence</strong>
            <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">
              If your beta regulation Z-score is elevated (Z = ${bRz}), implement this sequence over 20 minutes prior to sleep:
              <br>Ramp isochronic frequencies down from <strong>10 Hz -> 6 Hz -> 3 Hz</strong> (Alpha to Theta to Delta). Refrain from visual screens during this period.
            </p>
          </div>
        </div>
      `
    },
    {
      id: "S08",
      title: "Cognitive Meal Plan",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            Your 7-day meal plan targets metabolic cofactors required for neurotransmitter synthesis and cellular membrane repair, tailored to a <strong>${schedule}</strong> schedule.
          </p>
          
          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-3 flex items-center gap-1.5"><i class="ti ti-adjustments-alt text-brandTeal text-xs"></i> Daily Nutritional Targets</h4>
            <div class="grid grid-cols-2 gap-3 text-[11px] text-grayText-secondary">
              <div><strong>Calories:</strong> 2,800 - 3,200 kcal</div>
              <div><strong>Protein:</strong> 140 - 160g</div>
              <div><strong>EPA/DHA:</strong> 2,000mg+</div>
              <div><strong>Magnesium:</strong> 400 - 600mg</div>
              <div><strong>Hydration:</strong> 3+ Liters Water</div>
              <div><strong>Sodium:</strong> Shift-adjusted</div>
            </div>
          </div>

          <div class="bg-white border border-surface-border rounded-xl p-4 shadow-sm">
            <h4 class="font-bold text-navy text-xs uppercase mb-2">Population Food Context</h4>
            <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">
              ${pop === 'First Responder' ? 'Shift-friendly, low-glycemic, portable meals (high-protein wraps, mixed nuts, avocados) that avoid insulin spikes during overnight operations.' : ''}
              ${pop === 'Athlete' ? 'Sports-centric carbohydrate timing. Heavy starch consumption restricted to post-training windows, paired with rapid-digesting whey isolate proteins.' : ''}
              ${pop === 'Student' ? 'Low-prep, high-yield options. Wild salmon fillets, frozen blueberries, eggs, and walnuts. Easy campus transport.' : ''}
              ${pop === 'Executive' ? 'Restaurant-compatible options. Focus on lean steaks, green vegetables, olive oils, and wild-caught seafood. Avoid bread baskets.' : ''}
              ${pop === 'Cognitive Longevity' ? 'Anti-inflammatory Mediterranean lean parameters. Heavy olive oil inclusion, wild mackerel, avocados, and dark leafy greens.' : ''}
              ${pop === 'Veteran' ? 'Clean, single-ingredient profile meals. Avoid hyper-processed convenience items to reduce inflammatory load and support autonomic balance.' : ''}
            </p>
          </div>
        </div>
      `
    },
    {
      id: "S09",
      title: "Fatigue Warning",
      html: `
        <div class="space-y-4 font-sans">
          <p class="text-xs leading-relaxed text-grayText-secondary">
            Your warning system helps you monitor cumulative cognitive depletion in real-time. Do not override Yellow warnings.
          </p>
          
          <div class="space-y-2 text-xs font-sans">
            <div class="bg-brandGreen-bg text-brandGreen-text border border-green-200 p-3 rounded-xl">
              <strong>GREEN — Optimal:</strong> Fluid verbal connections, effortless tracking, natural alertness. Execute Sprint Zone complex designs. Trust your immediate cognitive reads.
            </div>
            <div class="bg-brandAmber-bg text-brandAmber-text border border-amber-200 p-3 rounded-xl">
              <strong>YELLOW — Early Fade:</strong> Re-reading lines, urge to check device, visual sighing. Act immediately: apply the 5-5-5 Emergency Reset or close eyes for 5 mins.
            </div>
            <div class="bg-brandRed-bg text-brandRed-text border border-red-200 p-3 rounded-xl">
              <strong>RED — Depleted:</strong> Speech buffering, slow ocular tracking, high irritability. HALT all complex decision-making. Shift to routine administrative checklists. Run Red Zone reset.
            </div>
          </div>

          <!-- Quick Reference Card Section -->
          <div class="pt-4 border-t border-surface-border">
            <h4 class="font-bold text-navy text-sm mb-3">Quick Reference Card</h4>
            <div id="quick-ref-card-print" class="bg-navy p-5 rounded-2xl text-white shadow-md font-sans space-y-4 border border-navy-dark relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-tr from-transparent to-brandBlue-text/10"></div>
              
              <div class="relative z-10 flex justify-between items-start border-b border-white/10 pb-3">
                <div>
                  <h5 class="text-xs font-bold text-coral uppercase tracking-widest">Quick Reference</h5>
                  <span class="text-[9px] text-white/60 uppercase">${pop} · Version 1.0</span>
                </div>
                <i class="ti ti-brain text-xl text-white/20"></i>
              </div>

              <div class="relative z-10 space-y-3 text-xs leading-relaxed">
                <div>
                  <strong class="text-[9px] text-coral uppercase block">Primary Asset</strong>
                  <p class="text-[11px] text-white/95">Exceptional Frontal Processing speed (${fAhz} Hz) for rapid situational analysis.</p>
                </div>
                
                <div>
                  <strong class="text-[9px] text-coral uppercase block">Primary Vulnerability</strong>
                  <p class="text-[11px] text-white/95">Severe Posterior Alpha Deficit (Z = ${pAz}) causing rapid visual fatigability.</p>
                </div>

                <div>
                  <strong class="text-[9px] text-coral uppercase block">The ${pop} Rule</strong>
                  <p class="text-[11px] text-white/95">
                    ${pop === 'First Responder' ? '5th-Inning Rule: Halfway through shift, execute a 5-minute dark-room sensory reset.' : ''}
                    ${pop === 'Athlete' ? '4th-Quarter Rule: Focus on pre-event SMR alpha entrainment to lock in coordination.' : ''}
                    ${pop === 'Executive' ? 'Boardroom Rule: Never make major investment commits in a Yellow Warning state.' : ''}
                    ${pop === 'Veteran' ? 'Command Rule: Standardize morning entrainment to establish early vagal tone.' : ''}
                    ${pop === 'Student' ? 'Study Gate: Do not exceed 45 minutes of reading without a 5-minute ocular reset.' : ''}
                    ${pop === 'Cognitive Longevity' ? 'Vitality Rule: Maintain strict sleep hygiene timing to support memory consolidation.' : ''}
                  </p>
                </div>

                <div>
                  <strong class="text-[9px] text-coral uppercase block">Daily Non-Negotiables</strong>
                  <div class="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-white/90">
                    <div>1. 10 Hz Isochronic Session</div>
                    <div>2. Mg L-Threonate Evening</div>
                    <div>3. 40 Hz Isochronic AM</div>
                    <div>4. Vitamin D3+K2 AM</div>
                    <div>5. Commute Decompression</div>
                    <div>6. 3 Liters Hydration</div>
                    <div>7. 7-Hour Sleep Lock</div>
                    <div>8. 5-5-5 Reset on Fade</div>
                  </div>
                </div>
              </div>
            </div>
            
            <button onclick="printQuickReferenceCard()" class="w-full mt-3 py-3 bg-white hover:bg-slate-50 text-navy font-bold text-xs rounded-xl border border-surface-border transition-colors flex items-center justify-center gap-1.5 shadow-sm">
              <i class="ti ti-device-mobile"></i> Export Quick Reference Card (Print/Save)
            </button>
          </div>
        </div>
      `
    }
  ];
  
  l2_state.playbookSections = sections;
  saveL2State();
}

// —— PLAYBOOK UI RENDERING ——
let activeL2Tab = 0;

function getSectionBadge(sectionId) {
  if (!l2_state.playbookArchive || l2_state.playbookArchive.length === 0) return null;
  const lastArchive = l2_state.playbookArchive[l2_state.playbookArchive.length - 1];
  
  const pAz = l2_state.qEEG.posteriorAlphaZ || 0;
  const fDz = l2_state.qEEG.frontalDeltaZ || 0;
  const tbi = l2_state.qEEG.tbiSeverityIndex || 0;
  
  if (sectionId === 'S01') {
    if (pAz >= -1.0 && fDz <= 1.0 && tbi <= 3.0) {
      return 'Achieved';
    }
    const oldZ = lastArchive.qEEG;
    if (oldZ && (Math.abs(oldZ.posteriorAlphaZ - pAz) > 0.1 || Math.abs(oldZ.frontalDeltaZ - fDz) > 0.1 || Math.abs(oldZ.tbiSeverityIndex - tbi) > 0.1)) {
      return 'Updated';
    }
  }
  
  if (sectionId === 'S06') {
    const oldZ = lastArchive.qEEG;
    if (oldZ) {
      const oldP = oldZ.posteriorAlphaZ < -1.5;
      const newP = pAz < -1.5;
      const oldD = oldZ.frontalDeltaZ > 1.5;
      const newD = fDz > 1.5;
      const oldT = oldZ.tbiSeverityIndex > 4.0;
      const newT = tbi > 4.0;
      if (oldP !== newP || oldD !== newD || oldT !== newT) {
        return 'Updated';
      }
    }
  }

  return null;
}

function renderPlaybookDashboard() {
  const tabsContainer = document.getElementById('l2-playbook-tabs');
  tabsContainer.innerHTML = '';
  
  l2_state.playbookSections.forEach((sec, idx) => {
    const isActive = idx === activeL2Tab;
    const badge = getSectionBadge(sec.id);
    const badgeHtml = badge ? `<span class="ml-1 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${badge === 'Achieved' ? 'bg-brandGreen-bg text-brandGreen-text' : 'bg-brandBlue-bg text-brandBlue-text'}">${badge}</span>` : '';
    tabsContainer.innerHTML += `
      <div onclick="switchL2Tab(${idx})" class="whitespace-nowrap px-4 py-2 mx-1 rounded-full text-xs font-bold cursor-pointer transition-colors flex items-center gap-1 ${isActive ? 'bg-navy text-white' : 'bg-slate-100 text-grayText-secondary hover:bg-slate-200'}">
        <span>${sec.id}</span>
        ${badgeHtml}
      </div>
    `;
  });
  
  renderPlaybookContent();
}

function switchL2Tab(idx) {
  activeL2Tab = idx;
  renderPlaybookDashboard();
}

function renderPlaybookContent() {
  const container = document.getElementById('l2-playbook-content');
  const sec = l2_state.playbookSections[activeL2Tab];
  
  let actionButtonsHtml = '';
  if (sec.id === 'S06') {
    actionButtonsHtml = `
      <div class="mt-8 pt-5 border-t border-slate-200 flex flex-col gap-2.5">
        <button onclick="shareSupplementProtocolWithDoctor()" class="w-full py-3 bg-brandBlue-bg hover:bg-blue-100 text-brandBlue-text text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm border border-brandBlue-text/10">
          <i class="ti ti-printer"></i> Share with Your Doctor (Print Physician PDF)
        </button>
        <button onclick="navigateToL2('screen-supplement-tracker')" class="w-full py-3 bg-navy text-white text-xs font-bold rounded-xl hover:bg-navy-hover transition-colors flex items-center justify-center gap-1.5 shadow-sm">
          <i class="ti ti-checkbox"></i> Track Daily in Supplement Tracker
        </button>
      </div>
    `;
  } else {
    actionButtonsHtml = `
      <div class="mt-8 pt-5 border-t border-slate-200 flex flex-col gap-2.5">
        <button onclick="exportL2PlaybookPDF()" class="w-full py-3 bg-slate-100 hover:bg-slate-200 text-navy text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-surface-border">
          <i class="ti ti-download"></i> Export Full Playbook PDF
        </button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="mb-6 flex items-center gap-3">
      <div class="w-10 h-10 rounded-xl bg-coral text-white flex items-center justify-center font-bold shadow-sm flex-shrink-0">${sec.id}</div>
      <h3 class="font-display font-bold text-xl text-navy">${sec.title}</h3>
    </div>
    <div class="prose prose-sm max-w-none text-grayText-primary">
      ${sec.html}
    </div>
    ${actionButtonsHtml}
  `;
}

// —— EMERGENCY RESET FLOW ——
let currentL2EmergencyStep = 0;
let l2EmergencyTimer = null;
let breathingTimer = null;

const L2_EMERGENCY_STEPS = [
  {
    title: "1. Physical Reset",
    desc: "Splash cold water on your face and wrists to engage the mammalian dive reflex for an acute parasympathetic boost.",
    actionText: "Cold water reset completed",
    duration: 30,
    icon: "ti-droplet"
  },
  {
    title: "2. Gamma Shift",
    desc: "Stand up, soft gaze, and listen to 40 Hz Isochronic tones to trigger cortical binding and stabilize prefrontal focus.",
    actionText: "Launch 40 Hz Isochronic Tones",
    duration: 300,
    icon: "ti-headphones"
  },
  {
    title: "3. Vagal Tuning",
    desc: "Perform 4 cycles of box breathing guided by the pacer below (4s inhale, 4s hold, 4s exhale, 4s hold).",
    actionText: "Begin Box Breathing",
    duration: -1,
    icon: "ti-lungs"
  },
  {
    title: "4. Decision Check",
    desc: "Before returning, you must gate your cognitive entry. Type 3 specific reasons for any pending high-stakes decision.",
    actionText: "System Reset Complete",
    duration: -2,
    icon: "ti-shield-check"
  }
];

function startL2RedZone() {
  currentL2EmergencyStep = 0;
  if(l2EmergencyTimer) clearInterval(l2EmergencyTimer);
  if(breathingTimer) clearInterval(breathingTimer);
  navigateToL2('screen-l2-emergency');
  renderL2EmergencyInit();
}

function renderL2EmergencyInit() {
  const container = document.getElementById('l2-emergency-content');
  container.innerHTML = `
    <div class="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
      <i class="ti ti-alert-triangle text-4xl text-red-500"></i>
    </div>
    <h2 class="font-display text-2xl font-bold mb-3">Processing Lag Override</h2>
    <p class="text-sm text-white/70 leading-relaxed mb-8">
      You are experiencing severe processing lag due to objective posterior alpha depletion. We must halt ingestion and stabilize the network.
    </p>
    <button onclick="nextL2EmergencyStep()" class="w-full py-4 bg-red-600 font-bold rounded-xl hover:bg-red-500 transition-colors shadow-lg shadow-red-900/50">
      Initiate Sequence
    </button>
  `;
}

function nextL2EmergencyStep() {
  if (currentL2EmergencyStep >= L2_EMERGENCY_STEPS.length) {
    navigateToL2('screen-l2-home');
    return;
  }
  
  const step = L2_EMERGENCY_STEPS[currentL2EmergencyStep];
  const container = document.getElementById('l2-emergency-content');
  
  if (step.duration > 0) {
    container.innerHTML = `
      <div class="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 relative">
        <svg class="absolute inset-0 w-full h-full transform -rotate-90">
          <circle cx="48" cy="48" r="46" stroke="currentColor" stroke-width="4" fill="transparent" class="text-slate-700"/>
          <circle id="l2-timer-circle" cx="48" cy="48" r="46" stroke="currentColor" stroke-width="4" fill="transparent" stroke-dasharray="289" stroke-dashoffset="0" class="text-red-500 transition-all duration-1000 linear"/>
        </svg>
        <i class="ti ${step.icon} text-3xl text-white relative z-10"></i>
      </div>
      <h2 class="font-display text-2xl font-bold mb-3 text-red-400">${step.title}</h2>
      <p class="text-sm text-white/70 leading-relaxed mb-4 px-4 font-sans">
        ${step.desc}
      </p>
      ${step.title.includes("Gamma") ? `
        <button onclick="window.open('https://mynoise.net/NoiseMachines/forty40HzBrainwaveGenerator.php', '_blank')" class="mb-4 py-2.5 px-4 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 justify-center mx-auto">
          <i class="ti ti-external-link"></i> Launch 40 Hz Generator
        </button>
      ` : ''}
      <div class="text-5xl font-mono font-bold mb-8" id="l2-timer-text">
        00:${step.duration < 10 ? '0'+step.duration : step.duration}
      </div>
    `;
    startL2EmergencyTimer(step.duration);
  } else if (step.duration === -1) {
    container.innerHTML = `
      <h2 class="font-display text-2xl font-bold mb-3 text-teal-400">${step.title}</h2>
      <p class="text-sm text-white/70 leading-relaxed mb-6 px-4 font-sans">
        ${step.desc}
      </p>
      <div class="flex flex-col items-center justify-center space-y-6 mb-4">
        <div id="vagal-breathing-circle" class="w-32 h-32 bg-teal-500/20 border-4 border-teal-500 rounded-full flex items-center justify-center transition-all duration-1000 ease-in-out transform scale-100">
          <span id="vagal-breathing-action" class="text-sm font-bold tracking-wider text-teal-400 font-display">Inhale</span>
        </div>
        <div class="flex flex-col items-center text-center">
          <div id="vagal-breathing-timer" class="text-3xl font-mono font-bold mb-1">4</div>
          <div id="vagal-breathing-cycles" class="text-xs text-white/70 font-semibold uppercase tracking-wide">Cycle 1 of 4</div>
        </div>
      </div>
    `;
    startVagalBreathingPacer();
  } else if (step.duration === -2) {
    container.innerHTML = `
      <h2 class="font-display text-2xl font-bold mb-3 text-red-400">${step.title}</h2>
      <p class="text-sm text-white/70 leading-relaxed mb-6 px-4 font-sans">
        ${step.desc}
      </p>
      
      <div class="space-y-4 text-left w-full max-w-sm mt-4">
        <div>
          <label class="text-[10px] font-bold text-white/70 uppercase">Reason 1</label>
          <input type="text" id="emergency-reason-1" placeholder="Type reason (min 3 chars)..." class="w-full mt-1 p-3 border border-white/20 rounded-xl text-sm bg-slate-800 text-white outline-none focus:border-red-500" oninput="validateDecisionCheck()">
        </div>
        <div>
          <label class="text-[10px] font-bold text-white/70 uppercase">Reason 2</label>
          <input type="text" id="emergency-reason-2" placeholder="Type reason (min 3 chars)..." class="w-full mt-1 p-3 border border-white/20 rounded-xl text-sm bg-slate-800 text-white outline-none focus:border-red-500" oninput="validateDecisionCheck()">
        </div>
        <div>
          <label class="text-[10px] font-bold text-white/70 uppercase">Reason 3</label>
          <input type="text" id="emergency-reason-3" placeholder="Type reason (min 3 chars)..." class="w-full mt-1 p-3 border border-white/20 rounded-xl text-sm bg-slate-800 text-white outline-none focus:border-red-500" oninput="validateDecisionCheck()">
        </div>
        <div id="decision-check-warning" class="text-xs text-red-400 text-center font-semibold mt-2">
          Not ready. Decision deferred.
        </div>
        <button id="btn-decision-complete" disabled class="w-full mt-4 py-3.5 bg-slate-700 text-white/50 text-sm font-semibold rounded-xl cursor-not-allowed transition-colors" onclick="completeEmergencyReset()">
          Not ready. Decision deferred.
        </button>
      </div>
    `;
  }
  
  currentL2EmergencyStep++;
}

function startL2EmergencyTimer(seconds) {
  let timeLeft = seconds;
  const textEl = document.getElementById('l2-timer-text');
  const circleEl = document.getElementById('l2-timer-circle');
  const maxDash = 289;
  
  if(l2EmergencyTimer) clearInterval(l2EmergencyTimer);
  
  l2EmergencyTimer = setInterval(() => {
    timeLeft--;
    
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    if (textEl) textEl.textContent = `${mins < 10 ? '0'+mins : mins}:${secs < 10 ? '0'+secs : secs}`;
    
    if (circleEl) {
      const offset = maxDash - ((timeLeft / seconds) * maxDash);
      circleEl.style.strokeDashoffset = offset;
    }
    
    if (timeLeft <= 0) {
      clearInterval(l2EmergencyTimer);
      if (textEl) {
        textEl.innerHTML = `<button onclick="nextL2EmergencyStep()" class="w-full text-sm py-3 px-6 bg-red-600 font-bold rounded-xl hover:bg-red-500 transition-colors shadow-lg">Next Step</button>`;
      }
    }
  }, 1000);
}

function startVagalBreathingPacer() {
  const circle = document.getElementById('vagal-breathing-circle');
  const actionText = document.getElementById('vagal-breathing-action');
  const timerText = document.getElementById('vagal-breathing-timer');
  const cyclesText = document.getElementById('vagal-breathing-cycles');
  
  const phases = [
    { name: "Inhale", scale: "scale-125", text: "Inhale" },
    { name: "Hold", scale: "scale-125", text: "Hold" },
    { name: "Exhale", scale: "scale-75", text: "Exhale" },
    { name: "Hold", scale: "scale-75", text: "Hold" }
  ];
  
  let currentCycle = 1;
  let currentPhaseIdx = 0;
  let secondsLeftInPhase = 4;
  
  if (breathingTimer) clearInterval(breathingTimer);
  
  const setPhase = () => {
    const phase = phases[currentPhaseIdx];
    if (actionText) actionText.textContent = phase.text;
    if (circle) {
      circle.className = `w-32 h-32 bg-teal-500/20 border-4 border-teal-500 rounded-full flex items-center justify-center transition-all duration-1000 ease-in-out transform ${phase.scale}`;
    }
  };
  setPhase();

  breathingTimer = setInterval(() => {
    secondsLeftInPhase--;
    if (timerText) timerText.textContent = secondsLeftInPhase;
    
    if (secondsLeftInPhase <= 0) {
      secondsLeftInPhase = 4;
      currentPhaseIdx++;
      
      if (currentPhaseIdx >= 4) {
        currentPhaseIdx = 0;
        currentCycle++;
        if (cyclesText && currentCycle <= 4) {
          cyclesText.textContent = `Cycle ${currentCycle} of 4`;
        }
      }
      
      if (currentCycle > 4) {
        clearInterval(breathingTimer);
        const container = document.getElementById('l2-emergency-content');
        if (container) {
          container.innerHTML = `
            <div class="w-20 h-20 bg-teal-500/20 rounded-full flex items-center justify-center mb-6 text-teal-400">
              <i class="ti ti-circle-check text-4xl"></i>
            </div>
            <h2 class="font-display text-2xl font-bold mb-3 text-teal-400">3. Vagal Tuning Complete</h2>
            <p class="text-sm text-white/70 leading-relaxed mb-8">
              Autonomic balance has been restored. Proceed to the cognitive entry gate.
            </p>
            <button onclick="nextL2EmergencyStep()" class="w-full py-4 bg-teal-600 font-bold rounded-xl hover:bg-teal-500 transition-colors shadow-lg">
              Proceed to Decision Check
            </button>
          `;
        }
        return;
      }
      
      setPhase();
      if (timerText) timerText.textContent = secondsLeftInPhase;
    }
  }, 1000);
}

function validateDecisionCheck() {
  const r1 = document.getElementById('emergency-reason-1').value.trim();
  const r2 = document.getElementById('emergency-reason-2').value.trim();
  const r3 = document.getElementById('emergency-reason-3').value.trim();
  const warning = document.getElementById('decision-check-warning');
  const btn = document.getElementById('btn-decision-complete');
  
  if (r1.length >= 3 && r2.length >= 3 && r3.length >= 3) {
    if (warning) warning.classList.add('hidden');
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('bg-slate-700', 'text-white/50', 'cursor-not-allowed');
      btn.classList.add('bg-teal-600', 'text-white', 'hover:bg-teal-500');
      btn.textContent = "System reset complete";
    }
  } else {
    if (warning) warning.classList.remove('hidden');
    if (btn) {
      btn.disabled = true;
      btn.classList.add('bg-slate-700', 'text-white/50', 'cursor-not-allowed');
      btn.classList.remove('bg-teal-600', 'text-white', 'hover:bg-teal-500');
      btn.textContent = "Not ready. Decision deferred.";
    }
  }
}

function completeEmergencyReset() {
  navigateToL2('screen-l2-home');
}

function exportL2PlaybookPDF() {
  const printWindow = window.open('', '_blank');
  const pop = l2_state.population || "Executive";
  const dateStr = new Date().toLocaleDateString();
  const context1 = l2_state.contextField1 || "";
  const context2 = l2_state.contextField2 || "";

  let sectionsHtml = '';
  l2_state.playbookSections.forEach(sec => {
    sectionsHtml += `
      <div class="page-break" style="padding: 40px; font-family: sans-serif; color: #374151;">
        <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 25px; border-bottom: 2px solid #E5E7EB; padding-bottom: 15px;">
          <div style="background-color: #A93226; color: white; width: 40px; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 18px;">${sec.id}</div>
          <h2 style="color: #1B2A4A; font-size: 20px; margin: 0;">${sec.title}</h2>
        </div>
        <div style="font-size: 13px; line-height: 1.6;">
          ${sec.html}
        </div>
      </div>
    `;
  });

  printWindow.document.write(`
    <html>
      <head>
        <title>Brain Performance Playbook</title>
        <style>
          @media print {
            .page-break { page-break-after: always; }
          }
          body { font-family: sans-serif; margin: 0; padding: 0; background: white; }
          .header { background: #1B2A4A; color: white; padding: 40px; font-family: sans-serif; }
          .header h1 { margin: 0 0 10px 0; font-size: 26px; letter-spacing: 1px; }
          .header-meta { font-size: 12px; color: rgba(255,255,255,0.7); line-height: 1.5; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>BRAIN PERFORMANCE PLAYBOOK</h1>
          <div class="header-meta">
            <div>Generated: ${dateStr}</div>
            <div>Population: ${pop}</div>
            ${context1 ? `<div>Context: ${context1} ${context2 ? '&middot; ' + context2 : ''}</div>` : ''}
            <div>Version 1.0</div>
          </div>
        </div>
        ${sectionsHtml}
        <script>
          window.onload = function() {
            const hiddenGated = document.querySelectorAll('#s06-content');
            hiddenGated.forEach(el => el.style.display = 'block');
            const visibleGated = document.querySelectorAll('#s06-gate');
            visibleGated.forEach(el => el.style.display = 'none');
            
            setTimeout(() => {
              window.print();
              window.close();
            }, 500);
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function shareSupplementProtocolWithDoctor() {
  const printWindow = window.open('', '_blank');
  const dateStr = l2_state.scanDate || new Date().toISOString().split('T')[0];
  const pop = l2_state.population || "Executive";
  
  let supplementsHtml = '';
  const pAz = l2_state.qEEG.posteriorAlphaZ || 0;
  const fDz = l2_state.qEEG.frontalDeltaZ || 0;
  const tbi = l2_state.qEEG.tbiSeverityIndex || 0;
  const bRz = l2_state.qEEG.betaRegulationZ || 0;

  const compounds = [];
  if (pAz < -1.5) {
    compounds.push({ name: "Omega-3 EPA+DHA", dose: "2,000 - 3,000mg Split", timing: "AM/PM with fat meals", target: `Posterior Alpha (Z = ${pAz})` });
    compounds.push({ name: "Magnesium L-Threonate", dose: "1.5 - 2g Evening", timing: "Evening (Recovery Zone)", target: `Posterior Alpha (Z = ${pAz})` });
    compounds.push({ name: "L-Theanine", dose: "100 - 200mg AM", timing: "AM (Before Sprint Zone)", target: `Posterior Alpha (Z = ${pAz})` });
  }
  if (fDz > 1.5) {
    compounds.push({ name: "Methylated B-Complex", dose: "1x Daily AM", timing: "AM with breakfast", target: `Frontal Delta (Z = +${fDz})` });
  }
  compounds.push({ name: "Vitamin D3 + K2", dose: "2,000 - 4,000 IU AM", timing: "AM with fat meal", target: "Universal Alpha Support" });
  compounds.push({ name: "Phosphatidylserine (PS)", dose: "100 - 300mg Midday", timing: "Midday with lunch", target: "Universal Sustain Support" });
  if (tbi > 4.0) {
    compounds.push({ name: "Lion's Mane", dose: "500 - 1,000mg AM", timing: "AM with breakfast", target: `TBI Severity Index (${tbi})` });
    compounds.push({ name: "Coenzyme Q10 (Ubiquinol)", dose: "200mg AM", timing: "AM with fat breakfast", target: `TBI Severity Index (${tbi})` });
  }
  if (bRz > 2.0 && pAz >= -1.5) {
    compounds.push({ name: "Ashwagandha (KSM-66)", dose: "300 - 600mg AM/PM", timing: "Split AM/PM", target: `Beta Regulation (Z = +${bRz})` });
  }

  compounds.forEach(c => {
    supplementsHtml += `
      <tr style="border-bottom: 1px solid #E5E7EB;">
        <td style="padding: 12px; font-weight: bold; color: #1B2A4A;">${c.name}</td>
        <td style="padding: 12px;">${c.dose}</td>
        <td style="padding: 12px;">${c.timing}</td>
        <td style="padding: 12px; font-family: monospace; font-size: 11px;">${c.target}</td>
      </tr>
    `;
  });

  printWindow.document.write(`
    <html>
      <head>
        <title>Supplement Protocol Summary</title>
        <style>
          body { font-family: sans-serif; padding: 40px; color: #374151; line-height: 1.5; }
          h1 { color: #1B2A4A; font-size: 24px; margin-bottom: 5px; text-transform: uppercase; }
          h2 { color: #6B7280; font-size: 14px; margin-top: 0; margin-bottom: 30px; font-weight: normal; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
          th { background-color: #F3F4F6; text-align: left; padding: 12px; color: #1B2A4A; font-size: 12px; text-transform: uppercase; }
          .footer { border-top: 2px solid #E5E7EB; padding-top: 20px; font-size: 11px; color: #6B7280; }
        </style>
      </head>
      <body>
        <h1>Supplement Protocol Summary -- For Physician Review</h1>
        <h2>Generated from qEEG brain map data recorded ${dateStr} for ${pop}</h2>
        <table>
          <thead>
            <tr>
              <th>Compound</th>
              <th>Dosing</th>
              <th>Timing</th>
              <th>Target Metric</th>
            </tr>
          </thead>
          <tbody>
            ${supplementsHtml}
          </tbody>
        </table>
        <div class="footer">
          <p><strong>Required Physician Handoff Note:</strong> This protocol was generated from your qEEG Z-score data. Every compound is selected for a specific neurological reason tied to your brain map findings. This is not medical advice. Discuss this complete protocol with your physician or licensed healthcare provider before beginning supplementation. If you are a college athlete, confirm each compound is NSF Certified for Sport to ensure NCAA compliance.</p>
        </div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function printQuickReferenceCard() {
  const printWindow = window.open('', '_blank');
  const pop = l2_state.population || "Executive";
  const pAz = l2_state.qEEG.posteriorAlphaZ || -1.5;
  const fAhz = l2_state.qEEG.frontalAlphaPeakFreq || 10.0;
  
  const rules = {
    "First Responder": "5th-Inning Rule: Halfway through shift, execute a 5-minute dark-room sensory reset.",
    "Athlete": "4th-Quarter Rule: Focus on pre-event SMR alpha entrainment to lock in coordination.",
    "Executive": "Boardroom Rule: Never make major investment commits in a Yellow Warning state.",
    "Veteran": "Command Rule: Standardize morning entrainment to establish early vagal tone.",
    "Student": "Study Gate: Do not exceed 45 minutes of reading without a 5-minute ocular reset.",
    "Cognitive Longevity": "Vitality Rule: Maintain strict sleep hygiene timing to support memory consolidation."
  };
  const popRule = rules[pop] || rules["Executive"];

  printWindow.document.write(`
    <html>
      <head>
        <title>Quick Reference Card</title>
        <style>
          body { font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #F3F4F6; }
          .card { background: #1B2A4A; color: white; padding: 40px; border-radius: 20px; width: 450px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); }
          .header { border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 15px; margin-bottom: 20px; }
          .title { color: #FFA07A; text-transform: uppercase; font-size: 14px; font-weight: bold; letter-spacing: 2px; }
          .sub { font-size: 10px; color: rgba(255,255,255,0.5); text-transform: uppercase; margin-top: 5px; }
          .item { margin-bottom: 15px; }
          .label { color: #FFA07A; text-transform: uppercase; font-size: 10px; font-weight: bold; margin-bottom: 3px; }
          .val { font-size: 13px; color: rgba(255,255,255,0.95); line-height: 1.4; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; font-size: 11px; margin-top: 5px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <div class="title">Quick Reference Card</div>
            <div class="sub">${pop} &middot; Version 1.0</div>
          </div>
          <div class="item">
            <div class="label">Primary Asset</div>
            <div class="val">Exceptional Frontal Processing speed (${fAhz} Hz) for rapid situational analysis.</div>
          </div>
          <div class="item">
            <div class="label">Primary Vulnerability</div>
            <div class="val">Severe Posterior Alpha Deficit (Z = ${pAz}) causing rapid visual fatigability.</div>
          </div>
          <div class="item">
            <div class="label">The ${pop} Rule</div>
            <div class="val">${popRule}</div>
          </div>
          <div class="item">
            <div class="label">Daily Non-Negotiables</div>
            <div class="grid">
              <div>1. 10 Hz Isochronic Session</div>
              <div>2. Mg L-Threonate Evening</div>
              <div>3. 40 Hz Isochronic AM</div>
              <div>4. Vitamin D3+K2 AM</div>
              <div>5. Commute Decompression</div>
              <div>6. 3 Liters Hydration</div>
              <div>7. 7-Hour Sleep Lock</div>
              <div>8. 5-5-5 Reset on Fade</div>
            </div>
          </div>
        </div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function unlockS06() {
  const gate = document.getElementById('s06-gate');
  const content = document.getElementById('s06-content');
  if (gate) gate.classList.add('hidden');
  if (content) content.classList.remove('hidden');
}

function showProcessingLagModal() {
  const modal = document.getElementById('modal-processing-lag');
  if (modal) modal.classList.remove('hidden');
}

function hideProcessingLagModal() {
  const modal = document.getElementById('modal-processing-lag');
  if (modal) modal.classList.add('hidden');
}

function shareFamilyTranslator() {
  const textEl = document.getElementById('family-translator-text');
  const text = textEl ? textEl.textContent.trim() : '';
  if (navigator.share) {
    navigator.share({
      title: 'Family Translator',
      text: text
    }).catch(err => console.error("Error sharing", err));
  } else {
    navigator.clipboard.writeText(text).then(() => {
      alert("Text copied to clipboard! You can paste it into messages.");
    }).catch(err => {
      alert("Failed to copy text: " + err);
    });
  }
}

function navigateToL2(screenId) {
  document.querySelectorAll('.screen').forEach(el => {
    el.classList.add('hidden');
    el.classList.remove('flex');
  });

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('flex');
  }
  
  if (screenId === 'screen-l2-playbook') {
    renderPlaybookDashboard();
  } else if (screenId === 'screen-clinician-directory') {
    renderClinicianDirectory();
  } else if (screenId === 'screen-supplement-tracker') {
    renderSupplementTracker();
  } else if (screenId === 'screen-l2-settings') {
    document.getElementById('input-apiKey').value = l2_state.apiKey || '';
    renderSettingsArchive();
  } else if (screenId === 'screen-l2-profile') {
    renderDynamicContextFields();
    
    const telemetryContainer = document.getElementById('l1-telemetry-container');
    if (telemetryContainer) {
      if (l2_state.population === 'First Responder') {
        telemetryContainer.classList.remove('hidden');
        
        let sleepAvg = "6.2 hrs";
        let otAvg = "14.5 hrs";
        if (l2_state.l1_telemetry) {
          if (l2_state.l1_telemetry.sleep_avg_30days) sleepAvg = l2_state.l1_telemetry.sleep_avg_30days + " hrs";
          if (l2_state.l1_telemetry.ot_avg_30days) otAvg = l2_state.l1_telemetry.ot_avg_30days + " hrs";
        }
        
        document.getElementById('l1-sleep-val').textContent = sleepAvg;
        document.getElementById('l1-ot-val').textContent = otAvg;
      } else {
        telemetryContainer.classList.add('hidden');
      }
    }
  } else if (screenId === 'screen-brainmap-explorer') {
    switchExplorerTab('map');
    checkUploadedScans();
  }
}

// —— LEVEL 2 HOME & NEUROFEEDBACK TRACKER ——
function renderL2Home() {
  const countEl = document.getElementById('l2-session-count');
  const progressEl = document.getElementById('l2-session-progress');
  
  if (countEl && progressEl) {
    const count = l2_state.neurofeedbackSessions || 0;
    countEl.textContent = count;
    
    const progress = Math.min((count / 30) * 100, 100);
    progressEl.style.width = `${progress}%`;
  }
}

function logNeurofeedbackSession() {
  document.getElementById('nf-log-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('nf-log-clinician').value = '';
  document.getElementById('nf-log-rating').value = 7;
  document.getElementById('nf-rating-val').textContent = 7;
  document.getElementById('nf-log-notes').value = '';
  
  document.getElementById('modal-neurofeedback-log').classList.remove('hidden');
}

function hideNeurofeedbackLogModal() {
  document.getElementById('modal-neurofeedback-log').classList.add('hidden');
}

function saveNeurofeedbackLog() {
  const date = document.getElementById('nf-log-date').value;
  const clinician = document.getElementById('nf-log-clinician').value;
  const rating = parseInt(document.getElementById('nf-log-rating').value);
  const notes = document.getElementById('nf-log-notes').value;
  
  if (!l2_state.neurofeedbackSessionLogs) l2_state.neurofeedbackSessionLogs = [];
  l2_state.neurofeedbackSessionLogs.push({ date, clinician, rating, notes });
  
  l2_state.neurofeedbackSessions = (l2_state.neurofeedbackSessions || 0) + 1;
  saveL2State();
  renderL2Home();
  hideNeurofeedbackLogModal();
  
  const count = l2_state.neurofeedbackSessions;
  if (count === 20) {
    showMilestoneAlert("You have completed 20 sessions. This is your first reassessment milestone. Return to Brain Map Entry with your updated qEEG Z-scores to regenerate your Playbook and see how your brain has changed.");
  } else if (count === 30) {
    showMilestoneAlert("Your brain has been working. Time to check the map. You have completed 30 sessions. Return to Brain Map Entry with your updated qEEG Z-scores to regenerate your Playbook.");
  } else if (l2_state.neurofeedbackSessionLogs.length > 0) {
    const firstSess = l2_state.neurofeedbackSessionLogs[0];
    const diffTime = Math.abs(new Date() - new Date(firstSess.date));
    const diffMonths = diffTime / (1000 * 60 * 60 * 24 * 30.44);
    if (diffMonths >= 6) {
      showMilestoneAlert("It has been 6 months since your first session. Your brain has been working. Time to check the map. Return to Brain Map Entry with your updated qEEG Z-scores to regenerate your Playbook.");
    } else {
      alert("Session logged successfully!");
    }
  } else {
    alert("Session logged successfully!");
  }
}

function showMilestoneAlert(msg) {
  const alertHtml = `
    <div id="modal-milestone-alert" class="absolute inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
      <div class="bg-white rounded-2xl border border-surface-border shadow-2xl w-full max-w-sm overflow-hidden relative z-10 p-6 text-center">
        <div class="w-16 h-16 bg-brandAmber-bg text-brandAmber-text rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
          <i class="ti ti-trophy"></i>
        </div>
        <h3 class="font-display font-bold text-lg text-navy mb-2">Milestone Reached!</h3>
        <p class="text-xs text-grayText-secondary leading-relaxed mb-6 font-sans">${msg}</p>
        <div class="space-y-2">
          <button onclick="dismissMilestoneAlertAndRoute()" class="w-full py-3 bg-navy text-white text-xs font-bold rounded-xl hover:bg-navy-hover transition-colors shadow">
            Update My Playbook
          </button>
          <button onclick="document.getElementById('modal-milestone-alert').remove()" class="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-navy text-xs font-bold rounded-xl transition-colors">
            Dismiss
          </button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('app-screen-container').insertAdjacentHTML('beforeend', alertHtml);
}

function dismissMilestoneAlertAndRoute() {
  const alertModal = document.getElementById('modal-milestone-alert');
  if (alertModal) alertModal.remove();
  navigateToL2('screen-l2-profile');
}

// —— DAILY SUPPLEMENT TRACKER (MODULE G) ——
function getActiveSupplements() {
  const pAz = l2_state.qEEG.posteriorAlphaZ || 0;
  const fDz = l2_state.qEEG.frontalDeltaZ || 0;
  const tbi = l2_state.qEEG.tbiSeverityIndex || 0;
  const bRz = l2_state.qEEG.betaRegulationZ || 0;

  const list = [];
  if (pAz < -1.5) {
    list.push("Omega-3 EPA+DHA");
    list.push("Magnesium L-Threonate");
    list.push("L-Theanine");
  }
  if (fDz > 1.5) {
    list.push("Methylated B-Complex");
  }
  list.push("Vitamin D3 + K2");
  list.push("Phosphatidylserine (PS)");
  if (tbi > 4.0) {
    list.push("Lion's Mane");
    list.push("Coenzyme Q10");
  }
  if (bRz > 2.0 && pAz >= -1.5) {
    list.push("Ashwagandha (KSM-66)");
  }
  return list;
}

const COMPOUND_DETAILS = {
  "Omega-3 EPA+DHA": {
    dose: "2,000–3,000 mg EPA+DHA daily | Split AM/PM with meals",
    target: "Posterior alpha power suppression (Z = -2.0 to -2.5 at O1/O2/P3/P4), Alpha rhythm coherence & stability",
    mechanism: "DHA is a primary structural component of neuronal membrane phospholipids. Determines membrane fluidity, ion channel function, receptor sensitivity, and signal propagation velocity. EPA provides complementary anti-neuroinflammatory action.",
    timing: "Split AM/PM with meals. (DHA PM, EPA split AM/PM).",
    evidence: "Ritz et al. (2020) — 1,528 NCAA Division I athletes index; Richardson & Montgomery (2005) — improved attention in developmental disorders; Multiple RCTs confirm posterior alpha coherence enhancement."
  },
  "Magnesium L-Threonate": {
    dose: "1–2g compound daily (delivering 144mg Mg) | Evening, before bed",
    target: "Fragmented alpha rhythm (burst duration Z ≈ -3), Alpha stability, sleep architecture support (frontal delta normalization)",
    mechanism: "Crosses the blood-brain barrier efficiently (unlike citrate, glycinate, oxide). Increases synaptic density and plasticity by acting on NMDA receptors (reducing excitotoxicity) and supporting GABA synthesis (which directly correlates with alpha rhythm generation).",
    timing: "Evening, before bed. Evening dosing allows overnight GABA stabilization.",
    evidence: "Slutsky et al. (2010) in Neuron — increased brain magnesium and cognitive performance; Liu et al. (2016) — cognitive improvement in older adults with MCI."
  },
  "L-Theanine": {
    dose: "100–200mg, 1–2x daily | AM and/or pre-event",
    target: "Posterior alpha suppression (direct alpha-enhancing at occipital and frontal sites), Processing Lag reduction",
    mechanism: "Crosses BBB, modulates GABA, glutamate, NMDA, AMPA receptors. Increases serotonin, dopamine, and GABA simultaneously. Produces 'relaxed alertness' without sedation. Synergistic with caffeine.",
    timing: "Morning (with tea/supplement) and/or pre-event or pre-session. Strategic AM/pre-high-stakes-event dosing.",
    evidence: "Mason et al. (2012) — 200mg increased alpha at occipital and frontal sites; Kahathuduwa et al. (2017) — confirmed alpha increases and improved attention switching."
  },
  "Methylated B-Complex": {
    dose: "1 complete methylated B-complex daily | Morning with breakfast",
    target: "Frontal delta excess (FP1/F7 Z = +1.7 to +2.5), Neurotransmitter synthesis cofactor deficiency",
    mechanism: "Cofactors for major neurotransmitter synthesis (B6 for GABA synthesis, dopamine, serotonin; B12/folate for methylation cycle/SAMe). Non-methylated forms may be ineffective for MTHFR gene variant carriers (40% of population).",
    timing: "Morning with breakfast. Cofactors available for the day's cognitive demand.",
    evidence: "Selhub (2002) — homocysteine and cognitive decline; Smith et al. (2010) — B12/B6/folate reduced brain atrophy in MCI; Larsson et al. (2012) — improved cognitive performance."
  },
  "Vitamin D3 + K2": {
    dose: "2,000–4,000 IU D3 daily + 100–200mcg K2 | Morning with fat-containing meal",
    target: "General posterior alpha power, serotonin synthesis pathway (tryptophan hydroxylase 2 expression), frontal delta normalization",
    mechanism: "Vitamin D regulates expression of tryptophan hydroxylase 2 (rate-limiting enzyme for serotonin synthesis in brain). Serotonin insufficiency correlates with elevated frontal delta and suppressed alpha. K2 MK-7 directs calcium to bone rather than soft tissue.",
    timing: "Morning with fat-containing meal (fat-soluble). Morning aligns with circadian cortisol peak.",
    evidence: "Holick (2007) — latitude-based deficiency; Patrick & Ames (2015) — conversion of tryptophan to serotonin; Seasonal variation in alpha power correlates with seasonal D levels."
  },
  "Phosphatidylserine (PS)": {
    dose: "100–300mg daily | With lunch or mid-day meal",
    target: "Cognitive endurance under sustained load (Sustain Zone), Cortisol response attenuation, Frontal delta reduction",
    mechanism: "Phospholipid concentrated in neuronal cell membranes. Supports membrane integrity and acetylcholine release (attention neurotransmitter) and attenuates cortisol response (stress hormone that suppresses alpha and elevates delta).",
    timing: "With lunch or mid-day meal. Midday timing targets the Sprint-to-Sustain transition.",
    evidence: "Benton et al. (2001) — improved memory accuracy/mood; Kingsley et al. (2006) — exercise stress response; FDA qualified health claim for dementia and cognitive dysfunction risk reduction."
  },
  "Lion's Mane": {
    dose: "500–1,000mg/day | Morning or midday",
    target: "Elevated TBI Severity Index (>4.0)",
    mechanism: "Stimulates Nerve Growth Factor (NGF) synthesis — supports neural repair, myelination, and neurite outgrowth in TBI-affected circuits.",
    timing: "Morning or midday with food.",
    evidence: "Mori et al. (2009) — double-blind placebo-controlled study showing significant cognitive improvement in mild cognitive impairment."
  },
  "Coenzyme Q10": {
    dose: "200–400mg/day (Ubiquinol) | Morning with meals",
    target: "Elevated TBI Severity Index (>4.0)",
    mechanism: "Mitochondrial energy support for neural repair. TBI impairs mitochondrial function, and Ubiquinol restores bioenergetic capacity in affected neurons.",
    timing: "Morning with fat-containing meals for enhanced absorption.",
    evidence: "Clinical studies on TBI-induced mitochondrial dysfunction and recovery with ubiquinol supplementation."
  },
  "Ashwagandha (KSM-66)": {
    dose: "300–600mg/day | Midday or evening",
    target: "Elevated Beta (Z > +2.0) / Hypervigilance / Cortisol excess",
    mechanism: "Adaptogen that modulates HPA axis activity, attenuates stress-induced cortisol secretion, and supports GABAergic calming activity.",
    timing: "Midday or evening, especially when hypervigilance degrades recovery.",
    evidence: "Chandrasekhar et al. (2012) — RCT showing significant reduction in stress, anxiety, and cortisol levels; Salve et al. (2019) — confirmed cortisol attenuation."
  }
};

function renderSupplementTracker() {
  const dateInput = document.getElementById('tracker-date');
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }
  const date = dateInput.value;
  
  const bannerEl = document.getElementById('tracker-milestone-banner');
  if (bannerEl) {
    if (l2_state.scanDate) {
      const diffTime = Math.abs(new Date(date) - new Date(l2_state.scanDate));
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays >= 90) {
        bannerEl.className = "mb-4 bg-brandAmber-bg border-l-4 border-brandAmber-text p-4 rounded-r-xl text-brandAmber-text text-xs font-semibold font-sans";
        bannerEl.innerHTML = `Three months in. Your reassessment will show whether the neurological targets are moving.`;
        bannerEl.classList.remove('hidden');
      } else if (diffDays >= 30) {
        bannerEl.className = "mb-4 bg-brandBlue-bg border-l-4 border-brandBlue-text p-4 rounded-r-xl text-brandBlue-text text-xs font-semibold font-sans";
        bannerEl.innerHTML = `Your supplement protocol has been running for 30 days. This is when EPA+DHA begins producing measurable membrane changes. Stay consistent.`;
        bannerEl.classList.remove('hidden');
      } else {
        bannerEl.classList.add('hidden');
      }
    } else {
      bannerEl.classList.add('hidden');
    }
  }

  const activeSupps = getActiveSupplements();
  const logs = l2_state.supplementTrackerLogs[date] || {};
  const checklistContainer = document.getElementById('tracker-checklist-container');
  
  if (checklistContainer) {
    checklistContainer.innerHTML = activeSupps.map(supp => {
      const logged = logs[supp] ? logs[supp].taken : false;
      const loggedTime = logs[supp] && logs[supp].time ? logs[supp].time : '';
      const details = COMPOUND_DETAILS[supp] || { dose: 'N/A', target: 'N/A', mechanism: 'N/A', timing: 'N/A', evidence: 'N/A' };
      return `
        <div class="p-3.5 bg-slate-50 border border-surface-border rounded-xl space-y-2.5 transition-all duration-200 hover:border-slate-300">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <input type="checkbox" id="chk-supp-${supp.replace(/\s+/g, '-')}" ${logged ? 'checked' : ''} class="w-5 h-5 border-surface-border rounded text-navy focus:ring-navy cursor-pointer">
              <div>
                <span class="text-sm font-semibold text-navy block font-sans">${supp}</span>
                ${loggedTime ? `<span class="text-[9px] text-brandGreen-text font-semibold">Logged at ${loggedTime}</span>` : ''}
              </div>
            </div>
            <span class="text-[10px] text-grayText-secondary font-mono">${details.dose.split('|')[0].trim()}</span>
          </div>
          
          <details class="text-[11px] text-grayText-secondary border-t border-slate-100 pt-2 group cursor-pointer">
            <summary class="list-none flex items-center justify-between text-[10px] font-bold text-navy uppercase select-none outline-none">
              <span class="flex items-center gap-1"><i class="ti ti-info-circle text-brandBlue-text"></i> Science & Rationale</span>
              <i class="ti ti-chevron-down group-open:rotate-180 transition-transform text-navy text-xs"></i>
            </summary>
            <div class="mt-2.5 space-y-2 leading-relaxed pl-1">
              <div>
                <strong class="text-navy text-[10px] uppercase block">Z-Score Target Address:</strong>
                <span>${details.target}</span>
              </div>
              <div>
                <strong class="text-navy text-[10px] uppercase block">Pharmacological Mechanism:</strong>
                <span class="text-justify block">${details.mechanism}</span>
              </div>
              <div>
                <strong class="text-navy text-[10px] uppercase block">Timing & Absorption Rationale:</strong>
                <span>${details.timing}</span>
              </div>
              <div>
                <strong class="text-navy text-[10px] uppercase block">Clinical & Research Evidence:</strong>
                <span class="italic text-slate-500 block">${details.evidence}</span>
              </div>
            </div>
          </details>
        </div>
      `;
    }).join('');
  }

  const weeklyContainer = document.getElementById('tracker-weekly-container');
  if (weeklyContainer) {
    weeklyContainer.innerHTML = '';
    
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }
    
    activeSupps.forEach(supp => {
      let takenCount = 0;
      dates.forEach(d => {
        const dLogs = l2_state.supplementTrackerLogs[d] || {};
        if (dLogs[supp] && dLogs[supp].taken) {
          takenCount++;
        }
      });
      const percent = Math.round((takenCount / 7) * 100);
      weeklyContainer.innerHTML += `
        <div class="mb-3">
          <div class="flex justify-between items-center text-xs font-semibold text-navy mb-1">
            <span>${supp}</span>
            <span>${percent}%</span>
          </div>
          <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-surface-border">
            <div class="bg-brandTeal h-2 rounded-full" style="width: ${percent}%"></div>
          </div>
        </div>
      `;
    });
  }
}

function saveDailySupplements() {
  const date = document.getElementById('tracker-date').value;
  if (!date) return;
  
  const activeSupps = getActiveSupplements();
  if (!l2_state.supplementTrackerLogs) l2_state.supplementTrackerLogs = {};
  if (!l2_state.supplementTrackerLogs[date]) {
    l2_state.supplementTrackerLogs[date] = {};
  }
  
  const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  activeSupps.forEach(supp => {
    const el = document.getElementById(`chk-supp-${supp.replace(/\s+/g, '-')}`);
    const checked = el ? el.checked : false;
    
    const prevLog = l2_state.supplementTrackerLogs[date][supp];
    const prevChecked = prevLog ? prevLog.taken : false;
    const time = (checked && prevChecked) ? (prevLog.time || nowTime) : (checked ? nowTime : '');
    
    l2_state.supplementTrackerLogs[date][supp] = {
      taken: checked,
      time: time,
      note: ""
    };
  });
  
  saveL2State();
  renderSupplementTracker();
  alert("Supplement logs saved successfully!");
}

function selectPopulation(popName) {
  l2_state.population = popName;
  saveL2State();
  
  currentQuizIndex = 0;
  renderQuizQuestion();
  navigateToL2('screen-discovery-2');
}

function predictQEegFromQuiz() {
  const p = l2_state.population || "Executive";
  return {
    posteriorAlphaZ: p === "Executive" ? -2.5 : (p === "Athlete" ? -1.8 : -2.0),
    posteriorAlphaPeakFreq: p === "Executive" ? 9.5 : (p === "Athlete" ? 11.2 : 9.0),
    frontalAlphaPeakFreq: p === "Executive" ? 10.5 : (p === "Athlete" ? 10.8 : 10.0),
    frontalDeltaZ: p === "Veteran" ? 3.5 : 1.2,
    betaRegulationZ: p === "Executive" ? 3.2 : 1.5,
    tbiSeverityIndex: p === "Veteran" ? 8.5 : (p === "Athlete" ? 5.5 : 2.0)
  };
}

function renderQuizQuestion() {
  const quiz = getQuizQuestions(l2_state.population);
  if (currentQuizIndex >= quiz.length) {
    l2_state.qEEG = predictQEegFromQuiz();
    saveL2State();
    
    // Update Preview screen contents
    renderPreviewProfile();
    navigateToL2('screen-discovery-3');
    return;
  }

  const q = quiz[currentQuizIndex];
  const titleEl = document.getElementById('quiz-question-title');
  const textEl = document.getElementById('quiz-question-text');
  if(titleEl) titleEl.textContent = `Question ${currentQuizIndex + 1} of ${quiz.length}`;
  if(textEl) textEl.textContent = q.text;

  const container = document.getElementById('quiz-options-container');
  if(container) {
      container.innerHTML = '';
      q.options.forEach((opt, idx) => {
        container.innerHTML += `
          <div onclick="answerQuiz(${idx})" class="p-4 bg-white border border-surface-border rounded-xl cursor-pointer hover:border-navy transition-colors text-sm text-navy shadow-sm">
            ${opt}
          </div>
        `;
      });
  }

  const dots = document.getElementById('quiz-progress-dots');
  if(dots) {
      dots.innerHTML = '';
      for (let i = 0; i < quiz.length; i++) {
        const bg = i === currentQuizIndex ? 'bg-navy' : (i < currentQuizIndex ? 'bg-navy/40' : 'bg-gray-200');
        dots.innerHTML += `<span class="w-1.5 h-1.5 rounded-full ${bg} inline-block"></span>`;
      }
  }
}

function answerQuiz(optionIndex) {
  currentQuizIndex++;
  renderQuizQuestion();
}

function renderPreviewProfile() {
  const pop = l2_state.population || "Executive";
  const container = document.getElementById('discovery-3-preview-container');
  if (!container) return;
  
  const strengthsLabel = getTerm('strengths', pop);
  const weaknessesLabel = getTerm('weaknesses', pop);
  const wellnessLabel = getTerm('wellness', pop);
  
  container.innerHTML = `
    <div class="p-4 bg-white border border-surface-border rounded-xl shadow-sm filter blur-[3px]">
      <strong class="text-navy text-sm block mb-1">S01 Brain Profile (${strengthsLabel} & ${weaknessesLabel})</strong>
      <p class="text-xs text-grayText-secondary">Estimated cognitive assets suggest a high-capacity frontal network combined with potential visual processing vulnerabilities and posterior alpha depletion under sustained load...</p>
    </div>
    <div class="p-4 bg-white border border-surface-border rounded-xl shadow-sm filter blur-[3px]">
      <strong class="text-navy text-sm block mb-1">S02 Daily Zone Schedule</strong>
      <p class="text-xs text-grayText-secondary">Sprint Zone estimated to engage early in your day, mapping highest demand tasks to maximum frontal speed. Sustain and Recovery zones structured to mitigate depletion...</p>
    </div>
    <div class="p-4 bg-white border border-surface-border rounded-xl shadow-sm filter blur-[3px]">
      <strong class="text-navy text-sm block mb-1">S06 Supplement Protocol</strong>
      <p class="text-xs text-grayText-secondary">Target: Posterior alpha deficit.<br>Compound suggestion: Magnesium L-Threonate to support GABA synthesis and alpha rhythm recovery, paired with L-Theanine for focus and ${wellnessLabel} support...</p>
    </div>
    
    <div class="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
      <div class="bg-white/95 backdrop-blur-md border border-slate-200 p-5 rounded-2xl shadow-xl">
        <i class="ti ti-lock text-3xl text-navy mb-3"></i>
        <h3 class="font-bold text-navy mb-2">Unlock Your Real Playbook</h3>
        <p class="text-xs text-grayText-secondary">Your actual Brain Performance Playbook requires objective Z-score data from a clinical qEEG scan.</p>
      </div>
    </div>
  `;
}

function renderClinicianDirectory() {
  const container = document.getElementById('clinician-list-container');
  if (!container) return;
  
  container.innerHTML = '';
  L2_MOCK_CLINICIANS.forEach(clinician => {
    const specialtiesBadges = clinician.specialties.map(spec => 
      `<span class="text-[9px] bg-slate-100 text-navy font-bold px-2 py-0.5 rounded">${spec}</span>`
    ).join(' ');
    
    container.innerHTML += `
      <div onclick="viewClinicianDetail('${clinician.id}')" class="bg-white border border-surface-border rounded-xl p-4 cursor-pointer hover:border-navy transition-colors shadow-sm flex flex-col justify-between">
        <div class="flex justify-between items-start mb-2">
          <div>
            <strong class="text-navy text-sm block">${clinician.name}</strong>
            <span class="text-[10px] text-grayText-secondary">${clinician.credentials}</span>
          </div>
          <span class="text-[9px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded shrink-0">${clinician.availability}</span>
        </div>
        <div class="text-[11px] text-grayText-secondary flex items-center gap-1 mb-3">
          <i class="ti ti-map-pin text-xs"></i> ${clinician.location}
        </div>
        <div class="flex flex-wrap gap-1.5 mt-1">
          ${specialtiesBadges}
        </div>
      </div>
    `;
  });
}

function viewClinicianDetail(clinicianId) {
  const clinician = L2_MOCK_CLINICIANS.find(c => c.id === clinicianId);
  if (!clinician) return;
  
  const container = document.getElementById('clinician-detail-content');
  if (!container) return;
  
  const specialtiesBadges = clinician.specialties.map(spec => 
    `<span class="text-xs bg-slate-100 text-navy font-bold px-2.5 py-1 rounded">${spec}</span>`
  ).join(' ');
  
  container.innerHTML = `
    <div class="flex items-start gap-4">
      <div class="w-14 h-14 rounded-full bg-brandBlue-bg flex items-center justify-center text-brandBlue-text text-2xl shrink-0">
        <i class="ti ti-user-doctor"></i>
      </div>
      <div>
        <h3 class="font-display font-bold text-navy text-lg">${clinician.name}</h3>
        <p class="text-xs text-grayText-secondary font-medium">${clinician.credentials}</p>
        <span class="text-[10px] text-teal-700 bg-teal-50 font-bold px-2 py-0.5 rounded mt-1.5 inline-block font-mono">Available: ${clinician.availability}</span>
      </div>
    </div>
    
    <div class="space-y-4 pt-4 border-t border-surface-border">
      <div class="flex items-center gap-2 text-xs text-grayText-secondary font-medium">
        <i class="ti ti-map-pin text-sm text-navy"></i>
        <span>${clinician.location}</span>
      </div>
      <div class="flex items-center gap-2 text-xs text-grayText-secondary font-medium">
        <i class="ti ti-clock text-sm text-navy font-mono"></i>
        <span>Session length: ${clinician.sessionLength}</span>
      </div>
    </div>

    <div class="space-y-2">
      <h4 class="font-bold text-navy text-xs uppercase">Primary Focus Areas</h4>
      <div class="flex flex-wrap gap-1.5">
        ${specialtiesBadges}
      </div>
    </div>

    <div class="bg-slate-50 border border-surface-border p-4 rounded-xl">
      <h4 class="font-bold text-navy text-xs uppercase mb-2">What's Included</h4>
      <p class="text-xs text-grayText-secondary leading-relaxed">${clinician.includes}</p>
    </div>
  `;
  
  // Set up detail book button action
  const bookBtn = document.getElementById('clinician-book-btn');
  if (bookBtn) {
    bookBtn.onclick = () => {
      // Simulate launching booking window, then redirect to checklist
      window.open(clinician.bookingUrl, '_blank');
      navigateToL2('screen-clinician-checklist');
    };
  }
  
  navigateToL2('screen-clinician-detail');
}

function toggleTooltip(id) {
  const tooltip = document.getElementById(id);
  if (tooltip) {
    tooltip.classList.toggle('hidden');
  }
}

function renderDynamicContextFields() {
  const pop = l2_state.population || "Executive";
  const container = document.getElementById('dynamic-context-fields-container');
  if (!container) return;
  
  if (pop === "First Responder") {
    container.innerHTML = `
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Discipline</label>
        <select id="input-context1" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
          <option value="">Select...</option>
          <option value="Law Enforcement">Law Enforcement</option>
          <option value="Firefighting">Firefighting</option>
          <option value="EMS">EMS</option>
          <option value="Dispatch">Dispatch</option>
        </select>
      </div>
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Shift Pattern</label>
        <select id="input-context2" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
          <option value="">Select...</option>
          <option value="Day Shift (8-hr)">Day Shift (8-hr)</option>
          <option value="Night Shift (8-hr)">Night Shift (8-hr)</option>
          <option value="Swing Shift">Swing Shift</option>
          <option value="24-Hour Shift">24-Hour Shift</option>
          <option value="Rotating / Irregular">Rotating / Irregular</option>
        </select>
      </div>
    `;
  } else if (pop === "Veteran") {
    container.innerHTML = `
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Service Branch</label>
        <select id="input-context1" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
          <option value="">Select...</option>
          <option value="Army">Army</option>
          <option value="Navy">Navy</option>
          <option value="Air Force">Air Force</option>
          <option value="Marines">Marines</option>
          <option value="Coast Guard">Coast Guard</option>
          <option value="Space Force">Space Force</option>
        </select>
      </div>
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Post-Service Status</label>
        <select id="input-context2" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
          <option value="">Select...</option>
          <option value="Active duty transitioning">Active duty transitioning</option>
          <option value="Retired">Retired</option>
          <option value="Student veteran">Student veteran</option>
          <option value="Civilian career">Civilian career</option>
        </select>
      </div>
    `;
  } else if (pop === "Executive") {
    container.innerHTML = `
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Industry</label>
        <input type="text" id="input-context1" placeholder="e.g. Finance, Tech, Legal" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
      </div>
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Role Type</label>
        <input type="text" id="input-context2" placeholder="e.g. CEO, VP, Partner" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
      </div>
    `;
  } else if (pop === "Athlete") {
    container.innerHTML = `
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Sport & Competitive Level</label>
        <input type="text" id="input-context1" placeholder="e.g. Collegiate Basketball" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
      </div>
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Season Phase</label>
        <select id="input-context2" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
          <option value="">Select...</option>
          <option value="Off-season">Off-season</option>
          <option value="Pre-season">Pre-season</option>
          <option value="In-season">In-season</option>
          <option value="Post-season / Playoff">Post-season / Playoff</option>
        </select>
      </div>
    `;
  } else if (pop === "Student") {
    container.innerHTML = `
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Academic Level</label>
        <select id="input-context1" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
          <option value="">Select...</option>
          <option value="Undergraduate">Undergraduate</option>
          <option value="Graduate">Graduate</option>
          <option value="Medical School">Medical School</option>
          <option value="Law School">Law School</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Primary Cognitive Demand</label>
        <input type="text" id="input-context2" placeholder="e.g. Board Prep, Bar Exam" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
      </div>
    `;
  } else if (pop === "Cognitive Longevity") {
    container.innerHTML = `
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Primary Performance Concern</label>
        <select id="input-context1" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
          <option value="">Select...</option>
          <option value="Memory focus">Memory focus</option>
          <option value="Processing speed">Processing speed</option>
          <option value="Stress regulation">Stress regulation</option>
          <option value="Sleep quality">Sleep quality</option>
        </select>
      </div>
      <div>
        <label class="text-[11px] font-bold text-grayText-secondary uppercase">Prior Occupation / Background</label>
        <input type="text" id="input-context2" placeholder="e.g. Retired Teacher" class="w-full mt-1 p-3 border border-surface-border rounded-xl text-sm text-navy bg-white outline-none focus:border-brandBlue-text">
      </div>
    `;
  }
}

// —— BRAIN MAP EXPLORER TAB CONTROL ——
let currentExplorerTab = 'map';

function switchExplorerTab(tabId) {
  currentExplorerTab = tabId;
  
  // Update tab buttons styling
  const tabs = ['map', 'swot', 'supplements', 'sleep'];
  tabs.forEach(t => {
    const btn = document.getElementById(`btn-tab-${t}`);
    if (btn) {
      if (t === tabId) {
        btn.classList.add('bg-navy', 'text-white');
        btn.classList.remove('text-grayText-secondary', 'hover:text-navy');
      } else {
        btn.classList.remove('bg-navy', 'text-white');
        btn.classList.add('text-grayText-secondary', 'hover:text-navy');
      }
    }
  });
  
  const contentEl = document.getElementById('explorer-tab-content');
  if (!contentEl) return;
  
  const pop = l2_state.population || 'First Responder';
  const strengthsLabel = getTerm('strengths', pop);
  const weaknessesLabel = getTerm('weaknesses', pop);
  const opportunitiesLabel = getTerm('opportunities', pop);
  const threatsLabel = getTerm('threats', pop);

  if (tabId === 'map') {
    contentEl.innerHTML = `
      <div class="space-y-4 font-sans bg-white p-4 border border-surface-border rounded-xl shadow-sm">
        <h3 class="font-bold text-navy text-xs uppercase border-b pb-2">qEEG Topography (Damon Stewart, Case 1)</h3>
        <div class="flex flex-col items-center py-2 bg-slate-50 rounded-xl">
          <svg viewBox="0 0 100 100" class="w-36 h-36 mx-auto mb-3">
            <circle cx="50" cy="50" r="42" stroke="#1B2A4A" stroke-width="1.5" fill="#FFFFFF" />
            <path d="M 50 8 L 46 2 L 54 2 Z" fill="#1B2A4A" />
            <path d="M 8 50 C 6 46, 6 54, 8 50" fill="none" stroke="#1B2A4A" stroke-width="1.5" />
            <path d="M 92 50 C 94 46, 94 54, 92 50" fill="none" stroke="#1B2A4A" stroke-width="1.5" />
            
            <!-- FP1 (+2.1) - Frontal Delta slow wave excess -->
            <circle cx="35" cy="22" r="3.5" fill="#EF4444" />
            <text x="35" y="29" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">FP1 (+2.1)</text>

            <!-- F7 (+1.8) - Frontal Delta slow wave excess -->
            <circle cx="20" cy="35" r="3.5" fill="#F97316" />
            <text x="20" y="42" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">F7 (+1.8)</text>

            <!-- C3 (0.0) -->
            <circle cx="32" cy="52" r="3.5" fill="#22C55E" />
            <text x="32" y="59" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">C3 (0.0)</text>

            <!-- C4 (0.0) -->
            <circle cx="68" cy="52" r="3.5" fill="#22C55E" />
            <text x="68" y="59" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">C4 (0.0)</text>

            <!-- P3 (-2.0) - Posterior Alpha deficit -->
            <circle cx="35" cy="72" r="3.5" fill="#3B82F6" />
            <text x="35" y="79" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">P3 (-2.0)</text>

            <!-- P4 (-2.0) - Posterior Alpha deficit -->
            <circle cx="65" cy="72" r="3.5" fill="#3B82F6" />
            <text x="65" y="79" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">P4 (-2.0)</text>

            <!-- O1 (-2.2) - Posterior Alpha deficit -->
            <circle cx="42" cy="85" r="3.5" fill="#1D4ED8" />
            <text x="42" y="92" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">O1 (-2.2)</text>

            <!-- O2 (-2.2) - Posterior Alpha deficit -->
            <circle cx="58" cy="85" r="3.5" fill="#1D4ED8" />
            <text x="58" y="92" font-size="4.5" text-anchor="middle" font-weight="bold" fill="#1B2A4A">O2 (-2.2)</text>
          </svg>
          <div class="flex gap-4 text-[9px] font-bold">
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 bg-blue-700 rounded-full inline-block"></span> Deficit (Z < -1.5)</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 bg-green-500 rounded-full inline-block"></span> Normal</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 bg-red-500 rounded-full inline-block"></span> Excess (Z > +1.5)</span>
          </div>
        </div>

        <div class="space-y-3 text-xs">
          <div class="border-t pt-2.5">
            <strong class="text-navy block font-semibold mb-0.5">Posterior Alpha Deficit (O1/O2 Z = -2.2)</strong>
            <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">
              Shows severe power suppression in parietal/occipital sites. The visual cortex fails to shift into restful alpha synchronization during eyes-closed rest, resulting in rapid cognitive fatigue and burnout.
            </p>
          </div>
          <div class="border-t pt-2.5">
            <strong class="text-navy block font-semibold mb-0.5">Frontal Delta Excess (FP1/F7 Z = +2.1)</strong>
            <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">
              Slow-wave sleep rhythms intrude on prefrontal centers during waking hours, causing cognitive brain fog, visual tracking fatigue, and decision-making bottlenecks.
            </p>
          </div>
          <div class="border-t pt-2.5">
            <strong class="text-navy block font-semibold mb-0.5">TBI Severity Index (5.92)</strong>
            <p class="text-[11px] text-grayText-secondary leading-relaxed font-sans">
              A composite metric reflecting past physical head impacts or micro-trauma loading. Elevated indexes (> 4.0) trigger immediate neuroprotective supplementation protocols.
            </p>
          </div>
        </div>
      </div>
    `;
  } else if (tabId === 'swot') {
    contentEl.innerHTML = `
      <div class="space-y-4 font-sans bg-white p-4 border border-surface-border rounded-xl shadow-sm">
        <h3 class="font-bold text-navy text-xs uppercase border-b pb-2 mb-3">Neurological SWOT Analysis</h3>
        <p class="text-[11px] text-grayText-secondary leading-relaxed mb-4 font-sans">
          This analysis maps the qEEG Z-scores directly to daily cognitive operational profiles (translated using <strong>${pop}</strong> terminology):
        </p>
        
        <div class="grid grid-cols-2 gap-3 text-[11px]">
          <!-- Strengths -->
          <div class="border border-green-200 bg-green-50/50 p-3 rounded-xl">
            <strong class="text-brandGreen-text block font-bold mb-1 uppercase tracking-wide">${strengthsLabel} (S)</strong>
            <ul class="list-disc pl-4 space-y-1 text-grayText-primary text-[10px] leading-relaxed font-sans">
              <li>Frontal speed of 12-13 Hz APF.</li>
              <li>Rapid early-shift logical modeling.</li>
              <li>Sustained cognitive composure during brief task bursts.</li>
            </ul>
          </div>
          
          <!-- Weaknesses -->
          <div class="border border-red-200 bg-red-50/50 p-3 rounded-xl">
            <strong class="text-brandRed-text block font-bold mb-1 uppercase tracking-wide">${weaknessesLabel} (W)</strong>
            <ul class="list-disc pl-4 space-y-1 text-grayText-primary text-[10px] leading-relaxed font-sans">
              <li>Occipital Alpha Deficit (Z = -2.2).</li>
              <li>Severe alpha burst fragmentation.</li>
              <li>High visual fatigability over multi-hour demand.</li>
            </ul>
          </div>

          <!-- Opportunities -->
          <div class="border border-blue-200 bg-blue-50/50 p-3 rounded-xl">
            <strong class="text-brandBlue-text block font-bold mb-1 uppercase tracking-wide">${opportunitiesLabel} (O)</strong>
            <ul class="list-disc pl-4 space-y-1 text-grayText-primary text-[10px] leading-relaxed font-sans">
              <li>10 Hz auditory SMR entrainment.</li>
              <li>Cortisol response control via Phosphatidylserine.</li>
              <li>L-Threonate to bypass the blood-brain barrier.</li>
            </ul>
          </div>

          <!-- Threats -->
          <div class="border border-amber-200 bg-amber-50/50 p-3 rounded-xl">
            <strong class="text-brandAmber-text block font-bold mb-1 uppercase tracking-wide">${threatsLabel} (T)</strong>
            <ul class="list-disc pl-4 space-y-1 text-grayText-primary text-[10px] leading-relaxed font-sans">
              <li>Processing Lag (F-P speed mismatch).</li>
              <li>Autonomic dysregulation and visual fatigue.</li>
              <li>Cognitive buffering under acute stress load.</li>
            </ul>
          </div>
        </div>
      </div>
    `;
  } else if (tabId === 'supplements') {
    contentEl.innerHTML = `
      <div class="space-y-4 font-sans">
        <div class="bg-white p-4 border border-surface-border rounded-xl shadow-sm">
          <h3 class="font-bold text-navy text-xs uppercase border-b pb-2 mb-3">Targeted Supplement Protocol</h3>
          <p class="text-[11px] text-grayText-secondary leading-relaxed mb-4 font-sans">
            How Case 1's map dictates the exact rationale and dosing of nutritional compounds to support neurofeedback:
          </p>

          <div class="space-y-3">
            <div class="border-l-4 border-teal-500 bg-slate-50 p-3 rounded-r-xl">
              <div class="flex justify-between items-start mb-1">
                <span class="text-xs font-bold text-navy font-sans">Magnesium L-Threonate (1.5-2g Evening)</span>
                <span class="text-[9px] bg-teal-50 text-teal-700 px-2 font-mono font-bold uppercase rounded font-sans">Z = -2.2</span>
              </div>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans mt-1">
                <strong>Mechanism:</strong> Rapidly crosses the blood-brain barrier to elevate neural magnesium levels, driving GABA production to support and generate posterior alpha rhythms.
              </p>
            </div>

            <div class="border-l-4 border-teal-500 bg-slate-50 p-3 rounded-r-xl">
              <div class="flex justify-between items-start mb-1">
                <span class="text-xs font-bold text-navy font-sans">Omega-3 EPA+DHA (2,000mg Split)</span>
                <span class="text-[9px] bg-teal-50 text-teal-700 px-2 font-mono font-bold uppercase rounded font-sans">Z = -2.2</span>
              </div>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans mt-1">
                <strong>Mechanism:</strong> Incorporates structural DHA into neuronal cell membranes to optimize structural fluidity, resolving signal coherence drop-offs.
              </p>
            </div>

            <div class="border-l-4 border-teal-500 bg-slate-50 p-3 rounded-r-xl">
              <div class="flex justify-between items-start mb-1">
                <span class="text-xs font-bold text-navy font-sans">Methylated B-Complex (1x AM)</span>
                <span class="text-[9px] bg-teal-50 text-teal-700 px-2 font-mono font-bold uppercase rounded font-sans">Z = +2.1</span>
              </div>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans mt-1">
                <strong>Mechanism:</strong> Supplies crucial cofactors for dopamine synthesis. Bypasses the MTHFR variant restriction to reduce waking delta wave intrusion and brain fog.
              </p>
            </div>

            <div class="border-l-4 border-teal-500 bg-slate-50 p-3 rounded-r-xl">
              <div class="flex justify-between items-start mb-1">
                <span class="text-xs font-bold text-navy font-sans">Lion's Mane (1g) & Ubiquinol (200mg)</span>
                <span class="text-[9px] bg-teal-50 text-teal-700 px-2 font-mono font-bold uppercase rounded font-sans">TBI = 5.92</span>
              </div>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans mt-1">
                <strong>Mechanism:</strong> Lion's Mane stimulates Nerve Growth Factor (NGF) for synaptogenesis, while Ubiquinol supports mitochondrial energy to fuel neural repair following past head impacts.
              </p>
            </div>

            <div class="border-l-4 border-teal-500 bg-slate-50 p-3 rounded-r-xl">
              <div class="flex justify-between items-start mb-1">
                <span class="text-xs font-bold text-navy font-sans">Phosphatidylserine (PS) (100-300mg Midday)</span>
                <span class="text-[9px] bg-teal-50 text-teal-700 px-2 font-mono font-bold uppercase rounded font-sans">Universal</span>
              </div>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans mt-1">
                <strong>Mechanism:</strong> Attenuates cortisol release and buffers the autonomic system against sustained cognitive load to prevent late-day energy collapse.
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (tabId === 'sleep') {
    contentEl.innerHTML = `
      <div class="space-y-4 font-sans">
        <div class="bg-white p-4 border border-surface-border rounded-xl shadow-sm">
          <h3 class="font-bold text-navy text-xs uppercase border-b pb-2 mb-3">Entrainment & Sleep Protocol</h3>
          <p class="text-[11px] text-grayText-secondary leading-relaxed mb-4 font-sans">
            How Case 1's map dictates schedule-derived entrainment and active sleep restoration:
          </p>

          <div class="space-y-3">
            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <strong class="text-navy text-xs block mb-1">1. Pre-Sleep Isochronic Auditory Ramp-Down</strong>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans mb-2">
                Designed to calm high-frequency beta tension (Z = +1.5) before sleeping. Listen using stereo headphones for 20 minutes in a dark room:
              </p>
              <div class="flex items-center justify-between text-[9px] font-mono text-navy bg-slate-200/50 p-1.5 rounded text-center">
                <div class="flex-1"><strong>0-7m:</strong> 10 Hz (Alpha)</div>
                <div class="text-slate-400 shrink-0">→</div>
                <div class="flex-1"><strong>7-14m:</strong> 6 Hz (Theta)</div>
                <div class="text-slate-400 shrink-0">→</div>
                <div class="flex-1"><strong>14-20m:</strong> 3 Hz (Delta)</div>
              </div>
            </div>

            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <strong class="text-navy text-xs block mb-1">2. 10 Hz Isochronic Evening Entrainment (20 min)</strong>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans">
                Acts as a neural pacemaker to pull visual occipital centers out of the Z = -2.2 deficit, stabilizing posterior alpha waves for visual system recovery.
              </p>
            </div>

            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <strong class="text-navy text-xs block mb-1">3. 40 Hz Isochronic Morning Entrainment (10 min)</strong>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans">
                Triggers cortical binding to clear waking frontal delta waves (Z = +2.1), maximizing morning decision-making speed and visual tracking focus.
              </p>
            </div>

            <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <strong class="text-navy text-xs block mb-1">4. Vagal Tuning & Sleep Locks</strong>
              <p class="text-[10px] text-grayText-secondary leading-relaxed font-sans">
                Integrates a strict 7-hour overnight window, diaphragmatic breathing paces (4s inhale, 6s exhale) to trigger vagal tone, and caffeine suspension 8 hours before bed.
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

function goBackFromExplorer() {
  if (l2_state.playbookSections) {
    navigateToL2('screen-l2-home');
  } else {
    navigateToL2('screen-discovery-4');
  }
}

function checkUploadedScans() {
  // Check Eyes Open PDF
  fetch('Brain_Map_Eyes_Open.pdf', { method: 'HEAD' })
    .then(res => {
      if (res.ok) {
        document.getElementById('pdf-container-eyes-open').classList.remove('hidden');
        document.getElementById('pdf-container-eyes-open').classList.add('flex');
        document.getElementById('placeholder-eyes-open').classList.add('hidden');
        document.getElementById('img-eyes-open').classList.add('hidden');
      } else {
        checkEyesOpenPng();
      }
    })
    .catch(() => checkEyesOpenPng());

  // Check Eyes Closed PDF
  fetch('Brain_Map_Eyes_Closed.pdf', { method: 'HEAD' })
    .then(res => {
      if (res.ok) {
        document.getElementById('pdf-container-eyes-closed').classList.remove('hidden');
        document.getElementById('pdf-container-eyes-closed').classList.add('flex');
        document.getElementById('placeholder-eyes-closed').classList.add('hidden');
        document.getElementById('img-eyes-closed').classList.add('hidden');
      } else {
        checkEyesClosedPng();
      }
    })
    .catch(() => checkEyesClosedPng());
}

function checkEyesOpenPng() {
  const img = document.getElementById('img-eyes-open');
  if (!img) return;
  img.src = 'eyes_open_map.png';
  img.onload = () => {
    img.classList.remove('hidden');
    document.getElementById('placeholder-eyes-open').classList.add('hidden');
    document.getElementById('pdf-container-eyes-open').classList.add('hidden');
  };
  img.onerror = () => {
    img.classList.add('hidden');
    document.getElementById('placeholder-eyes-open').classList.remove('hidden');
  };
}

function checkEyesClosedPng() {
  const img = document.getElementById('img-eyes-closed');
  if (!img) return;
  img.src = 'eyes_closed_map.png';
  img.onload = () => {
    img.classList.remove('hidden');
    document.getElementById('placeholder-eyes-closed').classList.add('hidden');
    document.getElementById('pdf-container-eyes-closed').classList.add('hidden');
  };
  img.onerror = () => {
    img.classList.add('hidden');
    document.getElementById('placeholder-eyes-closed').classList.remove('hidden');
  };
}
