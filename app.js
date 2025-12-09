/*
=====================================================
SCROLL VR - SPECULATIVE DESIGN LOGIC
=====================================================
*/

const CONFIG = {
    totalVideos: 7,         
    timeInterval: 10000,    // 10 sec real time = 1 hour fake
    popupDuration: 5000,     
    scrollCooldown: 1000    // Wait 1s between scrolls to prevent skipping
};

const state = {
    currentVideo: 1,
    activeMode: null,       // 'desktop' or 'vr'
    fakeHours: 0,
    timerId: null,
    isScrolling: false      // Lock to prevent rapid scrolling
};

const elements = {
    scene: null,
    startScreen: null,
    flatContainer: null,
    socialUI: null,
    videoSphere: null,
    flatPlayer: null,
    timePopup: null,
    timeMessage: null,
    vrTimeText: null,
    desktopBtn: null,
    vrBtn: null
};

// =====================================================
// INITIALIZATION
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

    setupListeners();
}

function setupListeners() {
    // Mode Selection
    elements.desktopBtn.addEventListener('click', () => startGame('desktop'));
    elements.vrBtn.addEventListener('click', () => startGame('vr'));

    // --- NEW: Scroll & Swipe Logic ---

    // 1. Mouse Wheel (Desktop)
    window.addEventListener('wheel', handleWheelScroll, { passive: false });

    // 2. Touch Swipe (Mobile)
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: false });

    window.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].screenY;
        handleSwipe(touchStartY, touchEndY);
    }, { passive: false });

    // 3. Keyboard (Arrows)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') changeVideo(1);
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') changeVideo(-1);
    });
}

// =====================================================
// SCROLL HANDLERS
// =====================================================

function handleWheelScroll(e) {
    if (state.activeMode !== 'desktop') return;
    
    // Lock check
    if (state.isScrolling) return;

    // Detect direction (Positive Y = Scrolling Down = Next Video)
    if (Math.abs(e.deltaY) > 20) {
        state.isScrolling = true;
        
        const direction = e.deltaY > 0 ? 1 : -1;
        changeVideo(direction);

        // Cooldown reset
        setTimeout(() => {
            state.isScrolling = false;
        }, CONFIG.scrollCooldown);
    }
}

function handleSwipe(start, end) {
    if (state.activeMode !== 'desktop') return;
    
    const threshold = 50; 
    const distance = start - end; // + is swipe up (like scrolling down)

    if (Math.abs(distance) > threshold) {
        if (distance > 0) {
            changeVideo(1); // Swipe Up -> Next Video
        } else {
            changeVideo(-1); // Swipe Down -> Prev Video
        }
    }
}

// =====================================================
// START LOGIC
// =====================================================

function startGame(mode) {
    console.log(`Starting in ${mode} mode`);
    state.activeMode = mode;
    
    elements.startScreen.classList.add('hidden');
    document.body.classList.add(`mode-${mode}`);

    playVideo(state.currentVideo);
    startDistortionTimer();
}

// =====================================================
// VIDEO CONTROL
// =====================================================

function changeVideo(direction) {
    state.currentVideo += direction;
    
    // Loop Logic
    if(state.currentVideo > CONFIG.totalVideos) state.currentVideo = 1;
    if(state.currentVideo < 1) state.currentVideo = CONFIG.totalVideos;

    playVideo(state.currentVideo);
}

function playVideo(index) {
    console.log(`Playing video ${index}`);

    if (state.activeMode === 'desktop') {
        // Desktop Mode
        const desktopPath = `videos_vr/video${index}.mp4`; 
        elements.flatContainer.classList.remove('hidden');
        elements.flatPlayer.src = desktopPath;
        elements.flatPlayer.play().catch(e => console.log("Auto-play blocked:", e));
        
        if(elements.videoSphere) elements.videoSphere.setAttribute('visible', false);

    } else {
        // VR Mode
        const assetId = `#video${index}_asset`;
        elements.videoSphere.setAttribute('src', assetId);
        elements.videoSphere.setAttribute('visible', true);
        
        const videoElement = document.querySelector(assetId);
        if (videoElement) {
            videoElement.currentTime = 0;
            videoElement.play();
        }
    }
}

// =====================================================
// TIME DISTORTION
// =====================================================

function startDistortionTimer() {
    state.timerId = setInterval(() => {
        state.fakeHours++;
        triggerNotification(state.fakeHours);
    }, CONFIG.timeInterval);
}

function triggerNotification(hours) {
    const timeString = `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    const message = `You have been scrolling for ${timeString}.`;
    const subMessage = "\nKeep going, you're doing great!";

    if (state.activeMode === 'desktop') {
        elements.timeMessage.textContent = message;
        elements.timePopup.classList.add('active');
        
        setTimeout(() => {
            elements.timePopup.classList.remove('active');
        }, CONFIG.popupDuration);

    } else {
        elements.vrTimeText.setAttribute('value', message + subMessage);
        elements.vrTimeText.setAttribute('visible', true);

        setTimeout(() => {
            elements.vrTimeText.setAttribute('visible', false);
        }, CONFIG.popupDuration);
    }
}