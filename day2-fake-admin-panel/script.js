// Correct credentials
const CORRECT_USERNAME = 'admin';
const CORRECT_PASSWORD = '1234';
const MAX_ATTEMPTS = 3;

// Random security messages for failed attempts
const SECURITY_MESSAGES = [
    'BIOMETRIC FAILED',
    'FIREWALL ACTIVE',
    'IP TRACKED'
];

// Get DOM elements
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const resultDiv = document.getElementById('result');

// Track failed attempts
let failedAttempts = 0;

// Function to get random security message
function getRandomSecurityMessage() {
    return SECURITY_MESSAGES[Math.floor(Math.random() * SECURITY_MESSAGES.length)];
}

// Function to generate random IP address
function generateRandomIP() {
    return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
}

// Function to play click sound effect
function playClickSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Login function
function login() {
    try {
        playClickSound();
    } catch (e) {
        // Audio context might fail, continue anyway
    }

    // Check if system is locked
    if (failedAttempts >= MAX_ATTEMPTS) {
        const randomIP = generateRandomIP();
        resultDiv.textContent = `SYSTEM LOCKED - IP ${randomIP} TRACKED`;
        resultDiv.classList.add('show', 'denied');
        return;
    }

    const username = usernameInput.value;
    const password = passwordInput.value;

    // Clear previous result
    resultDiv.textContent = '';
    resultDiv.classList.remove('show', 'success', 'denied');

    if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
        resultDiv.textContent = 'ACCESS GRANTED';
        resultDiv.classList.add('show', 'success');
        failedAttempts = 0; // Reset on successful login
    } else {
        failedAttempts++;
        const randomMessage = getRandomSecurityMessage();
        const randomIP = generateRandomIP();
        resultDiv.textContent = `${randomMessage} [IP: ${randomIP}] - Attempt ${failedAttempts}/${MAX_ATTEMPTS}`;
        resultDiv.classList.add('show', 'denied');

        // Lock system after 3 failed attempts
        if (failedAttempts >= MAX_ATTEMPTS) {
            loginBtn.disabled = true;
            loginBtn.style.opacity = '0.5';
            loginBtn.style.cursor = 'not-allowed';
            const lockIP = generateRandomIP();
            resultDiv.textContent = `SYSTEM LOCKED - IP ${lockIP} TRACKED AND REPORTED`;
        }
    }
}

// Event listeners
loginBtn.addEventListener('click', login);

// Allow Enter key to submit
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        login();
    }
});
