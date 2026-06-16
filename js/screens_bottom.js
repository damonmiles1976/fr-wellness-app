    function generatePlaybook() {
      const postZ = document.getElementById('q-post-alpha-z').value;
      const apfPost = document.getElementById('q-apf-post').value;
      const apfFront = document.getElementById('q-apf-front').value;
      const deltaZ = document.getElementById('q-delta-z').value;
      const betaZ = document.getElementById('q-beta-z').value;
      const tbi = document.getElementById('q-tbi').value;

      if (!postZ || !apfPost || !apfFront || !deltaZ || !betaZ || !tbi) {
        alert("Please fill out all clinical qEEG metrics to calibrate your playbook.");
        return;
      }

      state.l2_qEEG = {
        posteriorAlphaZ: parseFloat(postZ),
        posteriorAlphaPeakFreq: parseFloat(apfPost),
        frontalAlphaPeakFreq: parseFloat(apfFront),
        frontalDeltaZ: parseFloat(deltaZ),
        betaRegulationZ: parseFloat(betaZ),
        tbiSeverityIndex: parseFloat(tbi)
      };
      saveState();

      // Show generating overlay
      document.getElementById('l2-generating-overlay').classList.remove('hidden');
      const logContainer = document.getElementById('l2-gen-log');
      logContainer.innerHTML = '';

      // Simulation sequence
      const sequence = [
        { msg: "SYSTEM: Validating Force Protection protocols...", delay: 800 },
        { msg: "SYSTEM: Constructing prompt with profile parameters [Z=-2.2, Family Operator, Rotating]...", delay: 1500 },
        { msg: "API: Generating Section 01 (Brain Profile)...", delay: 2500 },
        { msg: "API: Generating Section 02 (Shift Day Protocol)...", delay: 1800 },
        { msg: "API: Generating Section 03 (Call Management)...", delay: 2000 },
        { msg: "API: Generating Section 04 (Multi-Day Deployment)...", delay: 1500 },
        { msg: "API: Generating Section 05 (Occupational Life)...", delay: 1600 },
        { msg: "API: Generating Section 06 (Auditory Entrainment)...", delay: 1200 },
        { msg: "API: Generating Section 07 (7-Day Meal Program)...", delay: 1700 },
        { msg: "API: Generating Section 08 (Fatigue Warning System)...", delay: 1400 },
        { msg: "API: Generating Section 09 (Quick Reference)...", delay: 1200 },
        { msg: "SYSTEM: Compiling playbook structure... DONE.", delay: 800 }
      ];

      let totalDelay = 0;
      sequence.forEach((step, index) => {
        totalDelay += step.delay;
        setTimeout(() => {
          const p = document.createElement('div');
          p.className = step.msg.startsWith("API:") ? "text-teal-700 font-semibold" : "text-grayText-secondary";
          p.innerText = step.msg;
          logContainer.appendChild(p);
          logContainer.scrollTop = logContainer.scrollHeight;

          // Transition to playbook
          if (index === sequence.length - 1) {
            setTimeout(() => {
              document.getElementById('l2-generating-overlay').classList.add('hidden');
              initPlaybook();
              navigateTo('screen-l2-playbook');
            }, 1200);
          }
        }, totalDelay);
      });
    }

    // ── PLAYBOOK RENDERING LOGIC ────────────────────────────────────────

    let currentPlaybookTab = 0;

    function initPlaybook() {
      currentPlaybookTab = 0;
      renderPlaybookTabs();
      renderPlaybookContent(0);
    }

    function renderPlaybookTabs() {
      const container = document.getElementById('playbook-tabs');
      container.innerHTML = '';
      
      L2_MOCK_PLAYBOOK.forEach((section, index) => {
        const btn = document.createElement('button');
        const isActive = index === currentPlaybookTab;
        
        btn.className = `flex-shrink-0 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${isActive ? 'border-coral text-coral' : 'border-transparent text-grayText-secondary hover:text-navy'}`;
        btn.innerText = `${section.id} ${section.title}`;
        btn.onclick = () => {
          currentPlaybookTab = index;
          renderPlaybookTabs();
          renderPlaybookContent(index);
        };
        container.appendChild(btn);
      });
    }

    function renderPlaybookContent(index) {
      const section = L2_MOCK_PLAYBOOK[index];
      const container = document.getElementById('playbook-content-area');
      
      container.innerHTML = `
        <div class="mb-2 flex items-center gap-2">
          <span class="bg-coral text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">Section ${section.id}</span>
        </div>
        <div class="bg-white rounded-xl border border-surface-border p-5 shadow-sm">
          ${section.content}
        </div>
      `;
    }

    // ── SESSION 3: DAILY OPS BRIEF ───────────────────────────────────────

    let opsBriefSelectedZone = null;
    let opsBriefSelectedHazards = new Set();
    let isOpsBriefFormOpen = false;

    function renderDailyOpsBrief() {
      const container = document.getElementById('daily-ops-brief-module');
      if (!container) return;

      const status = state.dailyOpsBrief.status;

      if (status === 'completed') {
        container.classList.add('hidden');
        return;
      }

      container.classList.remove('hidden');

      if (status === 'active') {
        container.innerHTML = \`
          <div class="bg-navy p-3 text-white flex justify-between items-center">
            <h4 class="font-display font-bold text-sm tracking-wider uppercase">Active Required Multiplier</h4>
          </div>
          <div class="p-4 space-y-3">
            <p class="text-sm font-bold text-grayText-primary">\${state.dailyOpsBrief.activeMultiplier}</p>
            <button onclick="dismissDailyOpsBrief()" class="w-full py-3 bg-slate-100 text-grayText-secondary text-xs font-bold rounded-lg hover:bg-slate-200 transition-colors mt-2">
              Complete & Dismiss
            </button>
          </div>
        \`;
        return;
      }

      if (status === 'pending' && !isOpsBriefFormOpen) {
        container.innerHTML = \`
          <div onclick="openOpsBriefForm()" class="bg-brandPurple-bg/50 p-4 flex items-center justify-between cursor-pointer hover:bg-brandPurple-bg transition-colors">
            <div>
              <h4 class="font-display font-bold text-brandPurple-text text-sm mb-0.5">Start Daily Ops Brief</h4>
              <p class="text-[10px] text-grayText-secondary">Required 60-second start-of-shift check-in.</p>
            </div>
            <i class="ti ti-chevron-right text-brandPurple-text"></i>
          </div>
        \`;
        return;
      }

      if (isOpsBriefFormOpen) {
        // Hazards
        const hazardsList = ['Court', 'Shift fatigue', 'Conflict', 'Major incident', 'Sleep deficit', 'Mandatory OT', 'Personal situation'];
        const hazardsHtml = hazardsList.map(h => {
          const active = opsBriefSelectedHazards.has(h);
          return \`<button onclick="toggleOpsBriefHazard('\${h}')" class="px-3 py-1.5 rounded-full text-[10px] font-bold transition-colors \${active ? 'bg-navy text-white' : 'bg-slate-100 text-grayText-secondary hover:bg-slate-200'}">\${h}</button>\`;
        }).join('');

        container.innerHTML = \`
          <div class="bg-brandPurple-text p-3 text-white flex justify-between items-center">
            <h4 class="font-display font-bold text-sm">Daily Ops Brief</h4>
            <button onclick="closeOpsBriefForm()" class="text-white/80 hover:text-white"><i class="ti ti-x"></i></button>
          </div>
          <div class="p-4 space-y-4">
            <div>
              <label class="block text-[10px] font-bold text-grayText-secondary uppercase mb-2">1. Current Zone</label>
              <div class="grid grid-cols-3 gap-2">
                <button onclick="selectOpsBriefZone('Green')" class="py-2 px-1 rounded-lg border-2 text-[10px] font-bold \${opsBriefSelectedZone === 'Green' ? 'border-green-500 bg-green-50 text-green-700' : 'border-surface-border text-grayText-secondary hover:border-gray-300'}">GREEN<br><span class="font-normal text-[9px]">Locked In</span></button>
                <button onclick="selectOpsBriefZone('Yellow')" class="py-2 px-1 rounded-lg border-2 text-[10px] font-bold \${opsBriefSelectedZone === 'Yellow' ? 'border-yellow-500 bg-yellow-50 text-yellow-700' : 'border-surface-border text-grayText-secondary hover:border-gray-300'}">YELLOW<br><span class="font-normal text-[9px]">Early Fade</span></button>
                <button onclick="selectOpsBriefZone('Red')" class="py-2 px-1 rounded-lg border-2 text-[10px] font-bold \${opsBriefSelectedZone === 'Red' ? 'border-red-500 bg-red-50 text-red-700' : 'border-surface-border text-grayText-secondary hover:border-gray-300'}">RED<br><span class="font-normal text-[9px]">Depleted</span></button>
              </div>
            </div>

            <div>
              <label class="block text-[10px] font-bold text-grayText-secondary uppercase mb-2">2. Active Hazards</label>
              <div class="flex flex-wrap gap-2">
                \${hazardsHtml}
              </div>
            </div>

            <button onclick="generateOpsBriefMultiplier()" class="w-full py-3 bg-navy text-white text-xs font-bold rounded-xl hover:bg-navy-hover transition-colors shadow">
              Generate Required Multiplier
            </button>
          </div>
        \`;
      }
    }

    function openOpsBriefForm() {
      isOpsBriefFormOpen = true;
      opsBriefSelectedZone = null;
      opsBriefSelectedHazards.clear();
      renderDailyOpsBrief();
    }

    function closeOpsBriefForm() {
      isOpsBriefFormOpen = false;
      renderDailyOpsBrief();
    }

    function selectOpsBriefZone(zone) {
      opsBriefSelectedZone = zone;
      renderDailyOpsBrief();
    }

    function toggleOpsBriefHazard(hazard) {
      if (opsBriefSelectedHazards.has(hazard)) {
        opsBriefSelectedHazards.delete(hazard);
      } else {
        opsBriefSelectedHazards.add(hazard);
      }
      renderDailyOpsBrief();
    }

    function generateOpsBriefMultiplier() {
      if (!opsBriefSelectedZone) {
        alert("Please select a Current Zone.");
        return;
      }

      const has = (h) => opsBriefSelectedHazards.has(h);
      let multiplier = "";

      // Required Multiplier Logic Matrix (UX Module A)
      if (opsBriefSelectedZone === 'Red') {
        multiplier = "15-min recovery before shift; notify partner/supervisor; run Red Zone Reset.";
      } else if (opsBriefSelectedZone === 'Yellow' && has('Shift fatigue')) {
        multiplier = "5-min 10 Hz before shift; hydrate 500ml; simplify first-hour approach.";
      } else if (opsBriefSelectedZone === 'Yellow' && has('Court')) {
        multiplier = "10-min pre-event priming; no complex analytical tasks before court.";
      } else if (opsBriefSelectedZone === 'Green' && has('Major incident')) {
        multiplier = "Standard protocol; front-load complex calls in first 3 hours.";
      } else {
        // Fallback
        multiplier = \`Standard \${opsBriefSelectedZone} zone protocol. Maintain awareness of active hazards.\`;
      }

      state.dailyOpsBrief.status = 'active';
      state.dailyOpsBrief.activeMultiplier = multiplier;
      state.dailyOpsBrief.zone = opsBriefSelectedZone;
      state.dailyOpsBrief.hazards = Array.from(opsBriefSelectedHazards);
      saveState();

      isOpsBriefFormOpen = false;
      renderDailyOpsBrief();
    }

    function dismissDailyOpsBrief() {
      state.dailyOpsBrief.status = 'completed';
      saveState();
      renderDailyOpsBrief();
    }

    // Initialize on load
    window.addEventListener('DOMContentLoaded', () => {
      if (typeof renderDailyOpsBrief === 'function') renderDailyOpsBrief();
    });
