function initEffects() {
    // Create fireworks for popup
    createFireworks();
}

function createFireworks() {
    const container = document.getElementById('popup-fireworks');
    
    // Create fireworks at intervals
    const interval = setInterval(function() {
        const firework = document.createElement('div');
        firework.classList.add('firework');
        
        // Random position and size
        const x = Math.random() * 100;
        const initialY = 80 + Math.random() * 20;
        const finalY = 20 + Math.random() * 60;
        const size = Math.random() * 300 + 100;
        
        firework.style.setProperty('--x', `${x}%`);
        firework.style.setProperty('--initialY', `${initialY}%`);
        firework.style.setProperty('--finalY', `${finalY}%`);
        firework.style.setProperty('--size', `${size}px`);
        
        // Random color - Pakistan flag colors and gold
        const colors = ['#01411C', '#ffffff', '#FFD700'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        firework.style.backgroundColor = color;
        firework.style.boxShadow = `0 0 ${size/10}px ${size/15}px ${color}`;
        
        container.appendChild(firework);
        
        // Remove firework after animation completes
        setTimeout(() => {
            firework.remove();
        }, 1000);
    }, 300);
    
    // Stop creating fireworks after popup closes
    document.addEventListener('popupClosed', function() {
        clearInterval(interval);
    });
}