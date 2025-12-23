// ===== MAIN SCRIPT =====
// Handles music player and user interactions

class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.toggle = document.getElementById('musicToggle');
        this.isPlaying = false;
        this.hasInteracted = false;

        this.init();
    }

    init() {
        // Add click listener
        this.toggle.addEventListener('click', () => this.toggleMusic());

        // Handle autoplay after user interaction
        document.addEventListener('click', () => this.handleFirstInteraction(), { once: true });

        // Handle audio errors
        this.audio.addEventListener('error', (e) => {
            console.warn('Audio file could not be loaded. Please check the music.mp3 file exists.');
        });
    }

    handleFirstInteraction() {
        this.hasInteracted = true;

        // Try autoplay if configured
        if (CONFIG.music.autoplay) {
            this.play();
        }
    }

    toggleMusic() {
        if (!this.hasInteracted) {
            this.hasInteracted = true;
        }

        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        const playPromise = this.audio.play();

        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    this.isPlaying = true;
                    this.toggle.classList.add('playing');
                })
                .catch((error) => {
                    console.warn('Autoplay was prevented:', error);
                    this.isPlaying = false;
                    this.toggle.classList.remove('playing');
                });
        }
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.toggle.classList.remove('playing');
    }
}

// Initialize music player when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
});

// Add subtle noise texture overlay (optional enhancement)
function addNoiseTexture() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 200;
    canvas.height = 200;

    const imageData = ctx.createImageData(canvas.width, canvas.height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
        const noise = Math.random() * 10;
        data[i] = noise;
        data[i + 1] = noise;
        data[i + 2] = noise;
        data[i + 3] = 5;
    }

    ctx.putImageData(imageData, 0, 0);

    document.body.style.backgroundImage = `url(${canvas.toDataURL()})`;
    document.body.style.backgroundRepeat = 'repeat';
}

// Uncomment to add noise texture
// addNoiseTexture();
