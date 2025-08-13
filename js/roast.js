function initRoasts() {
    // Initialize the infiltration counter with random number
    initInfiltrationCounter();
    
    // Add random roasts that appear occasionally
    initRandomRoasts();
}

function initInfiltrationCounter() {
    const counter = document.getElementById('infiltration-counter');
    if (!counter) return;
    
    // Start with a high number
    let count = Math.floor(Math.random() * 500) + 1000;
    counter.textContent = count;
    
    // Increment counter randomly
    setInterval(() => {
        if (Math.random() > 0.7) {
            count += Math.floor(Math.random() * 5) + 1;
            counter.textContent = count;
            
            // Add flash effect when counter changes
            counter.style.color = '#ff0000';
            counter.style.transform = 'scale(1.2)';
            
            setTimeout(() => {
                counter.style.color = '#ff6b6b';
                counter.style.transform = 'scale(1)';
            }, 300);
        }
    }, 2000);
}

function initRandomRoasts() {
    const roasts = [
        "India's military budget: 90% corruption, 10% actual defense!",
        "Their pilots eject faster than their politicians make promises!",
        "They spend more on Bollywood than on actual military training!",
        "Their tanks break down more often than their cricket team's batting order!",
        "They're still using maps from the British era to plan their strategies!",
        "Their navy gets lost in bathtubs!",
        "Their special forces' most successful mission was a movie premiere!",
        "They confuse military strategy with dance choreography!",
        "Their missiles have the same accuracy as their weather forecasts!",
        "They're still trying to figure out which end of the gun to hold!"
    ];
    
    // Create a floating roast element that appears randomly
    const body = document.body;
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            const roastElement = document.createElement('div');
            roastElement.classList.add('random-roast');
            
            // Random position
            const top = Math.random() * 70 + 15;
            const left = Math.random() * 70 + 15;
            
            // Random roast
            const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];
            
            roastElement.style.top = `${top}%`;
            roastElement.style.left = `${left}%`;
            roastElement.textContent = randomRoast;
            
            body.appendChild(roastElement);
            
            // Add animation
            setTimeout(() => {
                roastElement.style.opacity = 1;
                roastElement.style.transform = 'translateY(0) scale(1)';
            }, 100);
            
            // Remove after a few seconds
            setTimeout(() => {
                roastElement.style.opacity = 0;
                roastElement.style.transform = 'translateY(-20px) scale(0.8)';
                
                setTimeout(() => {
                    roastElement.remove();
                }, 1000);
            }, 4000);
        }
    }, 10000);
    
    // Add this style to the document
    const style = document.createElement('style');
    style.textContent = `
        .random-roast {
            position: fixed;
            background-color: rgba(139, 0, 0, 0.8);
            color: white;
            padding: 15px;
            border-radius: 8px;
            max-width: 300px;
            z-index: 1000;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
            opacity: 0;
            transform: translateY(20px) scale(0.8);
            transition: opacity 0.5s ease, transform 0.5s ease;
            font-weight: bold;
            text-align: center;
            border: 1px solid var(--gold);
        }
    `;
    document.head.appendChild(style);
}