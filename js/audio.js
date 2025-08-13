function initAudio() {
    const audio = document.getElementById('background-music');
    
    // Set volume to maximum
    audio.volume = 1.0;
    
    // Start playing as soon as possible
    audio.play().catch(error => {
        console.error('Audio playback failed:', error);
        // Try again when user interacts with the page
        document.addEventListener('click', function audioPlayHandler() {
            audio.play();
            document.removeEventListener('click', audioPlayHandler);
        }, { once: true });
    });
    
    // Ensure audio keeps playing
    audio.addEventListener('ended', function() {
        audio.currentTime = 0;
        audio.play();
    });
}