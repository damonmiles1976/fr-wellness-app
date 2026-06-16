    // ── TIMER FORMAT HELPERS ──────────────────────────────────────────────────
    function formatTime(seconds) {
      const min = Math.floor(seconds / 60);
      const sec = seconds % 60;
      return `${min}:${sec.toString().padStart(2, '0')}`;
    }

    // Dynamic Clock update
    function updateClock() {
      const clock = document.getElementById('phone-clock');
      if (clock) {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // 0 should be 12
        clock.textContent = `${hours.toString().padStart(2, '0')}:${minutes} ${ampm}`;
      }
    }

    function syncDevPanelInfo() {
      const statusText = document.getElementById('dev-conflict-status');
      if (statusText) statusText.textContent = state.conflictStatus;
    }

    // App Initialization
    window.addEventListener('DOMContentLoaded', () => {
      // Run Clock timer
      updateClock();
      setInterval(updateClock, 1000 * 60);

      // Set default department selections list
      renderDepartmentsList(DEPARTMENTS);

      // Pre-select Detective watch in shift screen automatically as per brief
      selectRole('Detective');

      // Restore state if available, otherwise default onboarding
      const loaded = loadState();
      if (loaded) {
        syncStateUI();
      } else {
        navigateTo('screen-login');
        syncDevPanelInfo();
      }

      // Register PWA Service Worker
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
          .then(reg => console.log('Service Worker registered successfully', reg))
          .catch(err => console.error('Service Worker registration failed', err));
      }
    });

  

