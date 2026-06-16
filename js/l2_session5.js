// Session 5: Processing Lag Protocol

function openProcessingLag() {
    // Hide all other screens
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    
    // Hide persistent elements if they exist
    const navBar = document.getElementById('bottom-navigation-bar');
    if (navBar) navBar.classList.add('hidden');
    
    // Show Processing Lag screen
    const screen = document.getElementById('screen-processing-lag');
    if (screen) {
        screen.classList.remove('hidden');
        screen.classList.add('flex');
    }
}

function closeProcessingLag() {
    // Hide Processing Lag screen
    const screen = document.getElementById('screen-processing-lag');
    if (screen) {
        screen.classList.add('hidden');
        screen.classList.remove('flex');
    }
    
    // Return to Red Zone Reset if it was active, else go to Home
    const rzScreen = document.getElementById('screen-l2-red-zone-reset');
    if (rzScreen && window.redZoneActive) {
        rzScreen.classList.remove('hidden');
        rzScreen.classList.add('flex');
    } else {
        navigateTo('screen-home');
    }
}
