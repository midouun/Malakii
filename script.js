// Game variables
let gameActive = false;
let playerRole = null; // 'milo' or 'mawima'
let score = 0;
let gameAreaWidth = 800;
let gameAreaHeight = 500;
let miloPosition = { x: 100, y: 220 };
let mawimaPosition = { x: 640, y: 220 }; // 800 - 100 - 60 (character width)
let miloSpeed = 5;
let mawimaSpeed = 4;
let keys = {};

// DOM Elements
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const endScreen = document.getElementById('endScreen');
const miloElement = document.getElementById('milo');
const mawimaElement = document.getElementById('mawima');
const scoreValue = document.getElementById('scoreValue');
const resultMessage = document.getElementById('resultMessage');
const backgroundMusic = document.getElementById('backgroundMusic');

// Character selection
document.getElementById('selectMilo').addEventListener('click', () => startGame('milo'));
document.getElementById('selectMawima').addEventListener('click', () => startGame('mawima'));
document.getElementById('restartButton').addEventListener('click', restartGame);

// Keyboard controls
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Touch controls for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    
    // Determine swipe direction
    if (Math.abs(diffX) > Math.abs(diffY)) {
        // Horizontal swipe
        if (diffX > 0) {
            keys['ArrowRight'] = true;
            setTimeout(() => keys['ArrowRight'] = false, 100);
        } else {
            keys['ArrowLeft'] = true;
            setTimeout(() => keys['ArrowLeft'] = false, 100);
        }
    } else {
        // Vertical swipe
        if (diffY > 0) {
            keys['ArrowDown'] = true;
            setTimeout(() => keys['ArrowDown'] = false, 100);
        } else {
            keys['ArrowUp'] = true;
            setTimeout(() => keys['ArrowUp'] = false, 100);
        }
    }
});

// Start the game with selected character
function startGame(role) {
    playerRole = role;
    gameActive = true;
    
    // Hide start screen and show game screen
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    // Start game loop
    gameLoop();
    
    // Play background music
    // backgroundMusic.play(); // Uncomment when music file is available
}

// Main game loop
function gameLoop() {
    if (!gameActive) return;
    
    updatePositions();
    updateUI();
    checkCollision();
    
    requestAnimationFrame(gameLoop);
}

// Update character positions based on input
function updatePositions() {
    // Player controls
    if (playerRole === 'milo') {
        if (keys['ArrowLeft'] && miloPosition.x > 0) miloPosition.x -= miloSpeed;
        if (keys['ArrowRight'] && miloPosition.x < gameAreaWidth - 60) miloPosition.x += miloSpeed;
        if (keys['ArrowUp'] && miloPosition.y > 0) miloPosition.y -= miloSpeed;
        if (keys['ArrowDown'] && miloPosition.y < gameAreaHeight - 60) miloPosition.y += miloSpeed;
    } else {
        if (keys['ArrowLeft'] && mawimaPosition.x > 0) mawimaPosition.x -= mawimaSpeed;
        if (keys['ArrowRight'] && mawimaPosition.x < gameAreaWidth - 60) mawimaPosition.x += mawimaSpeed;
        if (keys['ArrowUp'] && mawimaPosition.y > 0) mawimaPosition.y -= mawimaSpeed;
        if (keys['ArrowDown'] && mawimaPosition.y < gameAreaHeight - 60) mawimaPosition.y += mawimaSpeed;
    }
    
    // AI for non-player character
    if (playerRole === 'milo') {
        // Mawima runs away from Milo
        const dx = mawimaPosition.x - miloPosition.x;
        const dy = mawimaPosition.y - miloPosition.y;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) {
                mawimaPosition.x += mawimaSpeed;
            } else {
                mawimaPosition.x -= mawimaSpeed;
            }
        } else {
            if (dy > 0) {
                mawimaPosition.y += mawimaSpeed;
            } else {
                mawimaPosition.y -= mawimaSpeed;
            }
        }
        
        // Keep Mawima in bounds
        mawimaPosition.x = Math.max(0, Math.min(gameAreaWidth - 60, mawimaPosition.x));
        mawimaPosition.y = Math.max(0, Math.min(gameAreaHeight - 60, mawimaPosition.y));
    } else {
        // Milo chases Mawima
        const dx = mawimaPosition.x - miloPosition.x;
        const dy = mawimaPosition.y - miloPosition.y;
        
        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) {
                miloPosition.x += miloSpeed;
            } else {
                miloPosition.x -= miloSpeed;
            }
        } else {
            if (dy > 0) {
                miloPosition.y += miloSpeed;
            } else {
                miloPosition.y -= miloSpeed;
            }
        }
        
        // Keep Milo in bounds
        miloPosition.x = Math.max(0, Math.min(gameAreaWidth - 60, miloPosition.x));
        miloPosition.y = Math.max(0, Math.min(gameAreaHeight - 60, miloPosition.y));
    }
    
    // Increase score over time
    score += 1;
}

// Update UI elements
function updateUI() {
    miloElement.style.left = miloPosition.x + 'px';
    miloElement.style.top = miloPosition.y + 'px';
    
    mawimaElement.style.left = mawimaPosition.x + 'px';
    mawimaElement.style.top = mawimaPosition.y + 'px';
    
    scoreValue.textContent = score;
}

// Check for collision between characters
function checkCollision() {
    const dx = Math.abs(miloPosition.x - mawimaPosition.x);
    const dy = Math.abs(miloPosition.y - mawimaPosition.y);
    
    // Collision detection with 30px threshold
    if (dx < 30 && dy < 30) {
        endGame();
    }
}

// End the game
function endGame() {
    gameActive = false;
    
    // Hide game screen and show end screen
    gameScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    
    // Display result message
    if (playerRole === 'milo') {
        resultMessage.textContent = 'مبروك! لقد أمسكت بمويمة';
    } else {
        resultMessage.textContent = 'لقد أمسك بك ميلو!';
    }
    
    // Stop background music
    // backgroundMusic.pause(); // Uncomment when music file is available
}

// Restart the game
function restartGame() {
    // Reset positions
    miloPosition = { x: 100, y: 220 };
    mawimaPosition = { x: 640, y: 220 };
    
    // Reset score
    score = 0;
    
    // Hide end screen and show start screen
    endScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}