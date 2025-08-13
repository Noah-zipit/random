document.addEventListener('DOMContentLoaded', function() {
    // Initialize everything
    initAudio();
    initAnimations();
    initEffects();
    loadAchievements();
    initPopup();
    initRoasts();
    
    // Show main content after popup is closed
    document.addEventListener('popupClosed', function() {
        document.getElementById('main-content').style.opacity = 1;
    });
});