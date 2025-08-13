function initAnimations() {
    // Create floating elements
    createFloatingElements();
}

function createFloatingElements() {
    const container = document.getElementById('floating-elements');
    const elements = [
        'assets/images/elements/crescent.png',
        'assets/images/elements/star.png',
        'assets/images/elements/flag-small.png',
        'assets/images/elements/monument.png',
        'assets/images/elements/jet-silhouette.png'
    ];
    
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-element');
        
        // Random image
        const randomImage = elements[Math.floor(Math.random() * elements.length)];
        element.style.backgroundImage = `url(${randomImage})`;
        
        // Random size
        const size = Math.random() * 50 + 30;
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        
        // Random position
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;
        
        // Random animation delay
        element.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(element);
    }
}