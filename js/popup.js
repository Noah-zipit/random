function initPopup() {
    const popup = document.getElementById('welcome-popup');
    
    // Create fireworks in popup
    createFireworks();
    
    // Close popup after 8 seconds
    setTimeout(function() {
        popup.style.opacity = 0;
        
        // After fade out, remove from DOM and dispatch event
        setTimeout(function() {
            popup.style.display = 'none';
            document.dispatchEvent(new CustomEvent('popupClosed'));
        }, 1000);
    }, 8000);
}