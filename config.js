// ===== CONFIGURATION =====
// Edit these values to customize your site

const CONFIG = {
    // Personal Information
    name: 'YOUR NAME',
    role: 'YOUR ROLE',

    // Social Links
    social: {
        steam: 'https://steamcommunity.com/id/yourprofile',
        spotify: 'https://open.spotify.com/user/yourusername',
        discordProfile: 'https://discord.com/users/youruserid',
        discordServer: 'https://discord.gg/yourserver'
    },

    // Music Settings
    music: {
        file: 'music.mp3', // Path to your music file
        autoplay: false,   // Set to true for autoplay (requires user interaction first)
        volume: 0.3        // Volume level (0.0 to 1.0)
    },

    // Particle System Settings
    particles: {
        count: 80,                    // Number of particles
        maxDistance: 120,             // Max distance for connections
        speed: 0.3,                   // Movement speed
        particleColor: 'rgba(255, 255, 255, 0.6)', // Particle color
        lineColor: 'rgba(255, 255, 255, 0.08)'     // Connection line color
    },

    // Color Theme (optional override)
    colors: {
        background: '#0a0a0a',
        text: '#e0e0e0',
        accent: '#ffffff'
    }
};

// Apply custom configuration
document.addEventListener('DOMContentLoaded', () => {
    // Set name and role
    const nameElement = document.querySelector('.name');
    const roleElement = document.querySelector('.role');
    if (nameElement) nameElement.textContent = CONFIG.name;
    if (roleElement) roleElement.textContent = CONFIG.role;

    // Set social links
    const socialLinks = document.querySelectorAll('.icon');
    if (socialLinks[0]) socialLinks[0].href = CONFIG.social.steam;
    if (socialLinks[1]) socialLinks[1].href = CONFIG.social.spotify;
    if (socialLinks[2]) socialLinks[2].href = CONFIG.social.discordProfile;
    if (socialLinks[3]) socialLinks[3].href = CONFIG.social.discordServer;

    // Set music file and volume
    const audio = document.getElementById('bgMusic');
    if (audio) {
        audio.src = CONFIG.music.file;
        audio.volume = CONFIG.music.volume;
    }
});
