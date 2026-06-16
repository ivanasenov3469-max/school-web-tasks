// Base data
const usernames = [
    'ShadowX', 'PixelPro', 'CyberWolf', 'NeonGhost', 'LunaBlaze',
    'Phoenix', 'VortexKing', 'SilverSaber', 'ThunderStrike', 'EchoKnight',
    'NovaStar', 'ZephyrWind', 'InfernoFury', 'FrostByte', 'VoidWalker'
];

const messages = [
    'Amazing stream! 🔥🔥🔥',
    'This is so cool! 😎✨',
    'Love this content ❤️💯',
    'Great quality 👍👌',
    'So entertaining 😂😂😂',
    'Keep going! 🚀🎯',
    'This is fire 🔥🔥🔥',
    'Absolutely love it 😍😍',
    'Top tier content 🎯👑',
    'Never seen anything like this 🤯✨',
    'You are the best 👑💪',
    'This made my day 😄🌟',
    'Incredible 🌟⭐️✨',
    'Awesome streaming 📹🎮',
    'Best chat ever 💯💯'
];

const emojis = ['🔥', '😎', '❤️', '👍', '😂', '🚀', '💯', '✨', '🎯', '👑', '🤯', '😍', '🌟', '⭐️', '💪'];

const donations = [
    { username: 'ShadowX', amount: 100 },
    { username: 'PixelPro', amount: 50 },
    { username: 'CyberWolf', amount: 500 },
    { username: 'NeonGhost', amount: 25 },
    { username: 'LunaBlaze', amount: 200 },
    { username: 'Phoenix', amount: 75 },
    { username: 'VortexKing', amount: 150 },
    { username: 'SilverSaber', amount: 300 },
    { username: 'ThunderStrike', amount: 1000 },
    { username: 'EchoKnight', amount: 120 }
];

const moderators = ['SilverSaber', 'VortexKing', 'EchoKnight'];

const bannedWords = ['spam', 'hate', 'troll'];
const bannedUsers = [];

const colors = ['#ff0000', '#00ffff', '#00ff00', '#ffa500'];

// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const viewerCount = document.getElementById('viewerCount');

// State
let isRunning = false;
let messageInterval = null;
let viewerCountValue = 0;
let totalDonationsAmount = 0;
let goalTarget = 5000;

// Get random element from array
function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Get random username
function getRandomUsername() {
    return getRandomElement(usernames);
}

// Get random message
function getRandomMessage() {
    return getRandomElement(messages);
}

// Get random color
function getRandomColor() {
    return getRandomElement(colors);
}

// Generate avatar
function generateAvatar(username) {
    const initials = username.substring(0, 2).toUpperCase();
    const avatarColors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#ff6b6b'];
    const bgColor = getRandomElement(avatarColors);
    
    // Generate a simple pattern for profile picture
    const patterns = ['👨‍💼', '👩‍💻', '🧑‍🎨', '👨‍🎮', '👩‍🎤', '🧑‍🔬', '👨‍⚕️', '👩‍🏫', '🧑‍🍳', '👨‍✈️'];
    const pattern = getRandomElement(patterns);
    
    return { initials, bgColor, pattern };
}

// Check if message contains banned words
function checkBannedContent(text) {
    return bannedWords.some(word => text.toLowerCase().includes(word));
}

// Show banned message alert
function showBannedMessage(username) {
    const banDiv = document.createElement('div');
    banDiv.classList.add('message', 'banned-message');
    banDiv.textContent = `⛔ ${username} was banned for inappropriate content`;
    chatMessages.appendChild(banDiv);
    
    setTimeout(() => {
        banDiv.remove();
    }, 3000);
}

// Create a message element
function createMessageElement(username, text, color = '#ffffff', isDonation = false, isSubscriber = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    
    if (isDonation) {
        messageDiv.classList.add('donation-message');
    }
    if (isSubscriber) {
        messageDiv.classList.add('subscriber-message');
    }
    
    // Create avatar with profile picture
    const { initials, bgColor, pattern } = generateAvatar(username);
    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('avatar');
    avatarDiv.innerHTML = pattern;
    avatarDiv.style.backgroundColor = bgColor;
    if (moderators.includes(username)) {
        avatarDiv.style.border = '2px solid #ff6b6b';
        avatarDiv.title = 'Moderator';
    }
    messageDiv.appendChild(avatarDiv);
    
    const usernameSpan = document.createElement('span');
    usernameSpan.classList.add('message-username');
    const modBadge = moderators.includes(username) ? ' 🛡️' : '';
    const subBadge = isSubscriber ? ' ✓' : '';
    usernameSpan.textContent = username + modBadge + subBadge + ':';
    usernameSpan.style.color = isDonation ? '#ffd700' : (isSubscriber ? '#00ff88' : color);
    
    const textSpan = document.createElement('span');
    textSpan.classList.add('message-text');
    textSpan.textContent = text;
    
    messageDiv.appendChild(usernameSpan);
    messageDiv.appendChild(textSpan);
    
    return messageDiv;
}

// Add message to chat
function addMessage() {
    if (!isRunning) return;
    
    const rand = Math.random();
    
    // 20% chance of donation
    if (rand < 0.20) {
        const donation = getRandomElement(donations);
        const donationText = `💰 donated $${donation.amount}`;
        totalDonationsAmount += donation.amount;
        updateGoalProgress();
        const messageElement = createMessageElement(donation.username, donationText, null, true, false);
        chatMessages.appendChild(messageElement);
    } 
    // 5% chance of subscriber
    else if (rand < 0.25) {
        const username = getRandomUsername();
        const subText = `🎉 just subscribed!`;
        const messageElement = createMessageElement(username, subText, null, false, true);
        chatMessages.appendChild(messageElement);
    }
    // 2% chance of ban message
    else if (rand < 0.27 && Math.random() > 0.8) {
        const username = getRandomUsername();
        if (!bannedUsers.includes(username)) {
            bannedUsers.push(username);
            showBannedMessage(username);
        }
    }
    // Regular messages
    else {
        const username = getRandomUsername();
        let text = getRandomMessage();
        
        // 5% chance message contains banned content
        if (Math.random() < 0.05 && moderators.includes(username)) {
            text = 'This is spam content spam spam';
            showBannedMessage(username);
        } else {
            const color = getRandomColor();
            const messageElement = createMessageElement(username, text, color, false, false);
            chatMessages.appendChild(messageElement);
        }
    }
    
    // Auto scroll to bottom
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 0);
}

// Update goal progress
function updateGoalProgress() {
    const progressPercent = (totalDonationsAmount / goalTarget) * 100;
    const goalProgressBar = document.getElementById('goalProgress');
    goalProgressBar.style.width = Math.min(progressPercent, 100) + '%';
    
    const totalDonationsSpan = document.getElementById('totalDonations');
    totalDonationsSpan.textContent = '$' + totalDonationsAmount;
}

// Start chat
function startChat() {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    chatMessages.innerHTML = '';
    totalDonationsAmount = 0;
    updateGoalProgress();
    viewerCountValue = Math.floor(Math.random() * 1000) + 100;
    updateViewerCount();
    
    // Add messages periodically
    messageInterval = setInterval(() => {
        addMessage();
    }, 1500);
}

// Stop chat
function stopChat() {
    isRunning = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    
    if (messageInterval) {
        clearInterval(messageInterval);
        messageInterval = null;
    }
}

// Update viewer count
function updateViewerCount() {
    if (isRunning) {
        // Random fluctuations (±5 to ±15)
        const change = Math.floor(Math.random() * 20) - 10;
        viewerCountValue += change;
        viewerCountValue = Math.max(0, viewerCountValue);
        
        // Occasional spike
        if (Math.random() > 0.9) {
            viewerCountValue += Math.floor(Math.random() * 50) + 20;
        }
        
        // Occasional drop
        if (Math.random() > 0.95) {
            viewerCountValue = Math.max(0, viewerCountValue - Math.floor(Math.random() * 50));
        }
        
        viewerCount.textContent = viewerCountValue.toLocaleString();
        
        // Update every 3-5 seconds with some variation
        const delay = Math.floor(Math.random() * 2000) + 3000;
        setTimeout(updateViewerCount, delay);
    }
}

// Event listeners
startBtn.addEventListener('click', startChat);
stopBtn.addEventListener('click', stopChat);
