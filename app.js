/*
=====================================================
SCROLL VR - SPECULATIVE DESIGN LOGIC
=====================================================
*/

// =====================================================
// 1. CONFIGURATION
// =====================================================

const CONFIG = {
    totalVideos: 7,         // Total number of video pairs you have
    timeInterval: 10000,    // 10 seconds real time = 1 hour fake time
    popupDuration: 5000     // How long the notification stays visible
};

const state = {
    currentVideo: 1,
    activeMode: null,       // 'desktop' or 'vr'
    fakeHours: 0,
    timerId: null
};

const elements = {
    // Containers
    scene: null,
    startScreen: null,
    flatContainer: null,
    socialUI: null,
    
    // Media Elements
    videoSphere: null,
    flatPlayer: null,
    
    // UI - Time Notifications
    timePopup: null,
    timeMessage: null,
    vrTimeText: null,
    
    // UI - Buttons & Nav
    desktopBtn: null,
    vrBtn: null,
    prevArrow: null,
    nextArrow: null
};

// =====================================================
// 2. INITIALIZATION
// =====================================================

document.addEventListener('DOMContentLoaded', init);

function init() {
    console.log('Scroll VR: Initializing...');
    
    // Get DOM references
    elements.scene = document.querySelector('a-scene');
    elements.startScreen = document.getElementById('startScreen');
    elements.flatContainer = document.getElementById('flatVideoContainer');
    elements.socialUI = document.getElementById('social-ui');
    
    elements.videoSphere = document.getElementById('videoSphere');
    elements.flatPlayer = document.getElementById('flatPlayer');
    
    elements.timePopup = document.getElementById('timePopup');
    elements.timeMessage = document.getElementById('timeMessage');
    elements.vrTimeText = document.getElementById('vrTimeText');
    
    elements.desktopBtn = document.getElementById('startDesktop');
    elements.vrBtn = document.getElementById('startVR');
    elements.prevArrow = document.getElementById('prevArrow');
    elements.nextArrow = document.getElementById('nextArrow');

    setupListeners();
}

function setupListeners() {
    // Mode Selection Buttons
    elements.desktopBtn.addEventListener('click', () => startGame('desktop'));
    elements.vrBtn.addEventListener('click', () => startGame('vr'));

    // Navigation Buttons
    elements.prevArrow.addEventListener('click', () => changeVideo(-1));
    elements.nextArrow.addEventListener('click', () => changeVideo(1));
    
    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changeVideo(1);
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') changeVideo(-1);
    });
}

// =====================================================
// 3. START LOGIC
// =====================================================

function startGame(mode) {
    console.log(`Starting in ${mode} mode`);
    state.activeMode = mode;
    
    // Hide Start Screen
    elements.startScreen.classList.add('hidden');
    
    // Apply Mode Class to Body (Controls visibility via CSS)
    document.body.classList.add(`mode-${mode}`);

    // Initial Video Play
    playVideo(state.currentVideo);

    // Start the Time Distortion Timer
    startDistortionTimer();
}

// =====================================================
// 4. VIDEO CONTROL
// =====================================================

function changeVideo(direction) {
    state.currentVideo += direction;
    
    // Loop Logic
    if(state.currentVideo > CONFIG.totalVideos) state.currentVideo = 1;
    if(state.currentVideo < 1) state.currentVideo = CONFIG.totalVideos;

    playVideo(state.currentVideo);
}

function playVideo(index) {
    console.log(`Playing video ${index} in ${state.activeMode} mode`);

    if (state.activeMode === 'desktop') {
        // --- DESKTOP MODE ---
        const desktopPath = `videos_vr/video${index}.mp4`; 
        
        elements.flatContainer.classList.remove('hidden');
        elements.flatPlayer.src = desktopPath;
        elements.flatPlayer.play().catch(e => console.log("Auto-play blocked:", e));
        
        // Ensure VR sphere is hidden
        if(elements.videoSphere) elements.videoSphere.setAttribute('visible', false);

    } else {
        // --- VR MODE ---
        // A-Frame uses Assets. We switch the source of the Sphere to the asset ID.
        // We assume asset IDs are named "video1_asset", "video2_asset" etc.
        const assetId = `#video${index}_asset`;
        
        elements.videoSphere.setAttribute('src', assetId);
        elements.videoSphere.setAttribute('visible', true);
        
        // Find the actual <video> tag in <a-assets> and play it
        const videoElement = document.querySelector(assetId);
        if (videoElement) {
            videoElement.currentTime = 0;
            videoElement.play();
        }
    }
}

// =====================================================
// 5. TIME DISTORTION NOTIFICATIONS
// =====================================================

function startDistortionTimer() {
    // Every 10 seconds (CONFIG.timeInterval), add 1 hour to fake time
    state.timerId = setInterval(() => {
        state.fakeHours++;
        triggerNotification(state.fakeHours);
    }, CONFIG.timeInterval);
}

function triggerNotification(hours) {
    const timeString = `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    const message = `You have been scrolling for ${timeString}.`;
    const subMessage = "\nKeep going, you're doing great!";

    console.log(`Time Distortion: ${timeString}`);

    if (state.activeMode === 'desktop') {
        // 1. Show HTML Popup
        elements.timeMessage.textContent = message;
        elements.timePopup.classList.add('active');
        
        // Hide after duration
        setTimeout(() => {
            elements.timePopup.classList.remove('active');
        }, CONFIG.popupDuration);

    } else {
        // 2. Show VR Heads-Up Display
        // Note: \n creates a new line in A-Frame
        elements.vrTimeText.setAttribute('value', message + subMessage);
        elements.vrTimeText.setAttribute('visible', true);

        // Hide after duration
        setTimeout(() => {
            elements.vrTimeText.setAttribute('visible', false);
        }, CONFIG.popupDuration);
    }
}