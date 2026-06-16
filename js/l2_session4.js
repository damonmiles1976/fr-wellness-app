    // ── SESSION 4: RED ZONE EMERGENCY RESET ───────────────────────────────

    let rzCurrentStep = 0;
    let rzTimer = null;
    let rzTimeLeft = 0;

    const RZ_STEPS = [
      {
        id: 1,
        name: "Physical Reset",
        render: () => `
          <div class="text-center space-y-6 animate-fade-in">
            <i class="ti ti-droplet-filled text-6xl text-blue-400"></i>
            <h3 class="font-display font-bold text-2xl text-white">Cold Water Exposure</h3>
            <p class="text-white/70 text-sm px-4">Submerge face or splash cold water directly onto eyes and cheeks to trigger mammalian dive reflex and rapid parasympathetic shift.</p>
            <div class="text-5xl font-mono font-bold text-white tracking-widest my-8">\${formatTime(rzTimeLeft)}</div>
            <button id="rz-btn-1" onclick="startRzTimer(30)" class="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors">Start 30s Timer</button>
          </div>
        `
      },
      {
        id: 2,
        name: "Gamma Shift",
        render: () => `
          <div class="text-center space-y-6 animate-fade-in">
            <i class="ti ti-headphones-filled text-6xl text-purple-400"></i>
            <h3 class="font-display font-bold text-2xl text-white">40 Hz Isochronic</h3>
            <p class="text-white/70 text-sm px-4">Put on headphones. Keep eyes open. Let the 40 Hz gamma frequency disrupt the acute stress loop.</p>
            <div class="text-5xl font-mono font-bold text-white tracking-widest my-8">\${formatTime(rzTimeLeft)}</div>
            
            <div class="bg-zinc-800 p-4 rounded-xl border border-white/10 mb-6">
              <p class="text-xs text-white/50 mb-2 uppercase tracking-wider font-bold">Audio Source Active</p>
              <div class="flex items-center justify-between">
                <span class="text-sm font-bold text-purple-400">myNoise 40 Hz Generator</span>
                <div class="flex gap-1 h-3">
                  <div class="w-1 bg-purple-500 animate-[bounce_1s_infinite]"></div>
                  <div class="w-1 bg-purple-500 animate-[bounce_1s_infinite_0.2s]"></div>
                  <div class="w-1 bg-purple-500 animate-[bounce_1s_infinite_0.4s]"></div>
                </div>
              </div>
            </div>

            <button id="rz-btn-2" onclick="startRzTimer(300)" class="w-full bg-purple-600 text-white font-bold py-4 rounded-xl hover:bg-purple-700 transition-colors">Start 5m Entrainment</button>
          </div>
        `
      },
      {
        id: 3,
        name: "Autonomic Reset",
        render: () => `
          <div class="text-center space-y-6 animate-fade-in">
            <i class="ti ti-wind text-6xl text-teal-400"></i>
            <h3 class="font-display font-bold text-2xl text-white">Box Breathing</h3>
            <p class="text-white/70 text-sm px-4">Follow the visual pacer. 4 seconds per phase. 4 complete cycles.</p>
            
            <!-- Breathing Animation Container -->
            <div class="relative w-48 h-48 mx-auto my-8 flex items-center justify-center">
              <div id="vagal-box" class="absolute inset-0 border-4 border-teal-500/30 rounded-2xl transition-all duration-[4000ms] ease-linear"></div>
              <div id="vagal-instruction" class="text-xl font-bold text-teal-400 font-display">READY</div>
            </div>

            <p class="text-white/50 font-bold tracking-widest uppercase text-xs mb-4">Cycles Remaining: <span id="vagal-cycles" class="text-white">4</span></p>

            <button id="rz-btn-3" onclick="startVagalTuning()" class="w-full bg-teal-600 text-white font-bold py-4 rounded-xl hover:bg-teal-700 transition-colors">Start Pacer</button>
          </div>
        `
      },
      {
        id: 4,
        name: "Decision Check",
        render: () => `
          <div class="text-left space-y-6 animate-fade-in w-full max-w-sm mx-auto">
            <i class="ti ti-shield-check-filled text-5xl text-coral block text-center mb-2"></i>
            <h3 class="font-display font-bold text-2xl text-white text-center">Protocol Complete</h3>
            <p class="text-white/70 text-sm text-center mb-6">To proceed with an operational decision, you must articulate three specific reasons. Otherwise, defer the decision.</p>
            
            <div class="space-y-4">
              <div>
                <label class="text-xs font-bold text-white/50 uppercase tracking-widest mb-1 block">Reason 1</label>
                <input type="text" class="rz-reason-input w-full bg-zinc-800 border border-white/10 rounded-lg p-3 text-white text-sm focus:border-coral focus:ring-1 focus:ring-coral transition-colors outline-none" placeholder="Enter reason...">
              </div>
              <div>
                <label class="text-xs font-bold text-white/50 uppercase tracking-widest mb-1 block">Reason 2</label>
                <input type="text" class="rz-reason-input w-full bg-zinc-800 border border-white/10 rounded-lg p-3 text-white text-sm focus:border-coral focus:ring-1 focus:ring-coral transition-colors outline-none" placeholder="Enter reason...">
              </div>
              <div>
                <label class="text-xs font-bold text-white/50 uppercase tracking-widest mb-1 block">Reason 3</label>
                <input type="text" class="rz-reason-input w-full bg-zinc-800 border border-white/10 rounded-lg p-3 text-white text-sm focus:border-coral focus:ring-1 focus:ring-coral transition-colors outline-none" placeholder="Enter reason...">
              </div>
            </div>

            <button onclick="submitRzDecision()" class="w-full bg-white text-zinc-900 font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors mt-8">Evaluate Readiness</button>
          </div>
        `
      }
    ];

    function startRedZoneReset() {
      // Hide home/ops brief if necessary, show Red Zone modal
      document.getElementById('screen-l2-red-zone-reset').classList.remove('hidden');
      
      rzCurrentStep = 0;
      rzTimeLeft = 0;
      clearInterval(rzTimer);
      
      // Stop background audio if any
      stopBinaural();
      
      renderRzStep();
    }

    function cancelRedZoneReset() {
      if (confirm("Cancel Emergency Reset sequence?")) {
        clearInterval(rzTimer);
        document.getElementById('screen-l2-red-zone-reset').classList.add('hidden');
      }
    }

    function renderRzStep() {
      const step = RZ_STEPS[rzCurrentStep];
      const container = document.getElementById('rz-step-container');
      
      // Update header/progress
      document.getElementById('rz-step-label').innerText = \`Step \${step.id} of 4\`;
      document.getElementById('rz-step-name').innerText = step.name;
      
      // Progress dots
      for(let i=1; i<=4; i++) {
        const dot = document.getElementById(\`rz-prog-\${i}\`);
        if (i <= step.id) {
          dot.className = \`h-1.5 flex-1 rounded-full transition-all \${i === step.id ? 'bg-red-500' : 'bg-white/30'}\`;
        } else {
          dot.className = "h-1.5 flex-1 bg-white/10 rounded-full transition-all";
        }
      }

      // Render content
      container.innerHTML = step.render();
      
      // Reset cancel button
      document.getElementById('rz-cancel-btn').classList.remove('hidden');
      if (rzCurrentStep === 3) {
        document.getElementById('rz-cancel-btn').classList.add('hidden'); // Cannot easily cancel the final check without input
      }
    }

    function formatTime(seconds) {
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      return \`\${m}:\${s.toString().padStart(2, '0')}\`;
    }

    function startRzTimer(seconds) {
      const btn = document.getElementById(\`rz-btn-\${rzCurrentStep + 1}\`);
      btn.disabled = true;
      btn.classList.add('opacity-50', 'cursor-not-allowed');
      btn.innerText = "Running Protocol...";
      
      document.getElementById('rz-cancel-btn').classList.add('hidden'); // Cannot cancel during active timer
      
      rzTimeLeft = seconds;
      renderRzTimerDisplay();
      
      rzTimer = setInterval(() => {
        rzTimeLeft--;
        renderRzTimerDisplay();
        
        if (rzTimeLeft <= 0) {
          clearInterval(rzTimer);
          completeRzStep();
        }
      }, 1000);
    }

    function renderRzTimerDisplay() {
      const display = document.querySelector('#rz-step-container .font-mono');
      if (display) {
        display.innerText = formatTime(rzTimeLeft);
      }
    }

    function startVagalTuning() {
      const btn = document.getElementById('rz-btn-3');
      btn.disabled = true;
      btn.classList.add('hidden');
      
      document.getElementById('rz-cancel-btn').classList.add('hidden');
      
      const box = document.getElementById('vagal-box');
      const text = document.getElementById('vagal-instruction');
      const cyclesDisplay = document.getElementById('vagal-cycles');
      
      let cycle = 4;
      let phase = 0; // 0: Inhale, 1: Hold, 2: Exhale, 3: Hold
      
      const phases = [
        { name: "INHALE", bg: "border-teal-400 bg-teal-500/20 scale-110", duration: 4000 },
        { name: "HOLD", bg: "border-teal-400 bg-teal-500/20 scale-110", duration: 4000 },
        { name: "EXHALE", bg: "border-teal-500/30 scale-100", duration: 4000 },
        { name: "HOLD", bg: "border-teal-500/30 scale-100", duration: 4000 }
      ];

      function runPhase() {
        if (cycle === 0) {
          completeRzStep();
          return;
        }

        const p = phases[phase];
        text.innerText = p.name;
        box.className = \`absolute inset-0 border-4 rounded-2xl transition-all duration-[4000ms] ease-linear \${p.bg}\`;
        
        setTimeout(() => {
          phase++;
          if (phase > 3) {
            phase = 0;
            cycle--;
            cyclesDisplay.innerText = cycle;
          }
          runPhase();
        }, p.duration);
      }

      runPhase();
    }

    function completeRzStep() {
      const container = document.getElementById('rz-step-container');
      container.innerHTML = \`
        <div class="text-center space-y-6 animate-fade-in">
          <i class="ti ti-check text-6xl text-green-400 bg-green-400/10 p-4 rounded-full"></i>
          <h3 class="font-display font-bold text-2xl text-white">Phase Complete</h3>
          <button onclick="nextRzStep()" class="w-full bg-white text-zinc-900 font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors mt-8">Proceed to Next Phase</button>
        </div>
      \`;
    }

    function nextRzStep() {
      rzCurrentStep++;
      if (rzCurrentStep >= RZ_STEPS.length) {
        // Complete sequence
        document.getElementById('screen-l2-red-zone-reset').classList.add('hidden');
      } else {
        renderRzStep();
      }
    }

    function submitRzDecision() {
      const inputs = document.querySelectorAll('.rz-reason-input');
      let validCount = 0;
      
      inputs.forEach(input => {
        if (input.value.trim().length > 3) validCount++;
      });
      
      if (validCount < 3) {
        alert("Not ready. Decision deferred.");
        document.getElementById('screen-l2-red-zone-reset').classList.add('hidden');
        // Reset inputs
        inputs.forEach(i => i.value = '');
      } else {
        alert("Decision Check Passed. You are cleared to proceed.");
        document.getElementById('screen-l2-red-zone-reset').classList.add('hidden');
      }
    }
