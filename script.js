/* ============================================
   JS 1.0 - INITIALIZATION
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    console.log('💕 I Love You Rodela - Story Mode');
    document.body.classList.add('loaded');
});

/* ============================================
   JS 1.1 - LOADING SCREEN
   ============================================ */
window.addEventListener('load', () => {
    setTimeout(() => {
        const loading = document.getElementById('loadingScreen');
        if (loading) loading.classList.add('hide');
    }, 5000);
});

/* ============================================
   JS 1.2 - PASSWORD SYSTEM
   ============================================ */
const PASSWORD = '040210';
const passwordInput = document.getElementById('password');
const unlockButton = document.getElementById('unlockButton');
const passwordError = document.getElementById('passwordError');
const musicBtn = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');

let isUnlocking = false;

if (unlockButton) {
    unlockButton.addEventListener('click', handleUnlock);
    passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleUnlock();
    });
}

function handleUnlock() {
    if (isUnlocking) return;
    
    const entered = passwordInput.value.trim();
    
    if (entered === PASSWORD) {
        isUnlocking = true;
        passwordError.textContent = '💕 Unlocked! Welcome, Rodela.';
        passwordError.style.color = '#ffd700';
        passwordError.classList.add('show');
        
        document.querySelector('.password-icon').style.animation = 'none';
        setTimeout(() => {
            document.querySelector('.password-icon').style.animation = 'float 4s ease-in-out infinite';
        }, 100);
        
        setTimeout(() => {
            document.getElementById('passwordScreen').style.display = 'none';
            document.getElementById('prologueSection').classList.remove('hidden');
            musicBtn.classList.remove('hidden');
            startTypewriter();
            playMusic();
            initTouchStars();
            isUnlocking = false;
        }, 800);
    } else {
        passwordError.textContent = '💔 Hmm... Try the special date.';
        passwordError.classList.add('show');
        passwordInput.classList.add('error');
        passwordInput.value = '';
        setTimeout(() => {
            passwordInput.classList.remove('error');
        }, 500);
    }
}

/* ============================================
   JS 1.3 - TYPEWRITER EFFECT
   ============================================ */
const lines = [
    'Hi, Rodela.',
    'This little world exists because you do.',
    'I\'ve waited almost a year to say this...',
    'So here I am.',
    'Finally telling you what my heart has been saying all along.'
];

let lineIndex = 0;
let charIndex = 0;
let typewriterComplete = false;

function startTypewriter() {
    if (lineIndex < lines.length) {
        const lineElement = document.getElementById(`line${lineIndex + 1}`);
        if (!lineElement) return;
        
        lineElement.classList.add('show');
        charIndex = 0;
        lineElement.textContent = '';
        
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        lineElement.appendChild(cursor);
        
        typeNextChar(lineElement);
    }
}

function typeNextChar(element) {
    const text = lines[lineIndex];
    
    if (charIndex < text.length) {
        const cursor = element.querySelector('.cursor');
        if (cursor) cursor.remove();
        
        element.textContent = text.substring(0, charIndex + 1);
        const newCursor = document.createElement('span');
        newCursor.className = 'cursor';
        element.appendChild(newCursor);
        
        charIndex++;
        
        const delay = 50 + Math.random() * 30;
        setTimeout(() => typeNextChar(element), delay);
    } else {
        const cursor = element.querySelector('.cursor');
        if (cursor) cursor.remove();
        
        lineIndex++;
        
        if (lineIndex < lines.length) {
            setTimeout(() => {
                startTypewriter();
            }, 800);
        } else {
            typewriterComplete = true;
            document.querySelector('.prologue-continue').classList.remove('hidden');
        }
    }
}

/* ============================================
   JS 1.4 - NAVIGATION
   ============================================ */
function goToStory() {
    document.getElementById('prologueSection').style.display = 'none';
    document.getElementById('storySection').classList.remove('hidden');
    document.getElementById('storySection').scrollIntoView({ behavior: 'smooth' });
}

function goToGallery() {
    document.getElementById('gallerySection').classList.remove('hidden');
    document.getElementById('gallerySection').scrollIntoView({ behavior: 'smooth' });
}

function goToReasons() {
    document.getElementById('reasonsSection').classList.remove('hidden');
    document.getElementById('reasonsSection').scrollIntoView({ behavior: 'smooth' });
}

function goToPromises() {
    document.getElementById('promisesSection').classList.remove('hidden');
    document.getElementById('promisesSection').scrollIntoView({ behavior: 'smooth' });
}

function goToFuture() {
    document.getElementById('futureSection').classList.remove('hidden');
    document.getElementById('futureSection').scrollIntoView({ behavior: 'smooth' });
}

function goToMusic() {
    document.getElementById('musicSection').classList.remove('hidden');
    document.getElementById('musicSection').scrollIntoView({ behavior: 'smooth' });
}

function goToLetter() {
    document.getElementById('letterSection').classList.remove('hidden');
    document.getElementById('letterSection').scrollIntoView({ behavior: 'smooth' });
}

function goToFinal() {
    document.getElementById('letterSection').style.display = 'none';
    document.getElementById('finaleSection').classList.remove('hidden');
    document.getElementById('finaleSection').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================
   JS 1.5 - REASONS (Flip Cards)
   ============================================ */
function flipReason(card) {
    card.classList.toggle('flipped');
}

/* ============================================
   JS 1.6 - MUSIC
   ============================================ */
let musicPlaying = false;

function playMusic() {
    if (bgMusic) {
        bgMusic.volume = 0.3;
        bgMusic.play()
            .then(() => {
                musicPlaying = true;
                musicBtn.classList.add('playing');
                musicBtn.textContent = '🔊';
            })
            .catch(() => {
                console.log('Music needs user interaction');
            });
    }
}

function toggleMusic() {
    if (!bgMusic) return;
    
    if (musicPlaying) {
        bgMusic.pause();
        musicPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.textContent = '🎵';
    } else {
        bgMusic.play()
            .then(() => {
                musicPlaying = true;
                musicBtn.classList.add('playing');
                musicBtn.textContent = '🔊';
            })
            .catch(() => {});
    }
}

let songPlaying = false;

function toggleSong() {
    const icon = document.getElementById('playIcon');
    if (!songPlaying) {
        songPlaying = true;
        icon.textContent = '⏸';
        document.querySelector('.music-play-btn').innerHTML = '<span id="playIcon">⏸</span> Playing';
        if (bgMusic) {
            bgMusic.currentTime = 0;
            bgMusic.play().catch(() => {});
        }
    } else {
        songPlaying = false;
        icon.textContent = '▶';
        document.querySelector('.music-play-btn').innerHTML = '<span id="playIcon">▶</span> Play';
        if (bgMusic) {
            bgMusic.pause();
        }
    }
}

/* ============================================
   JS 1.7 - FINALE (Understanding & Patience)
   ============================================ */
let finaleHearts = false;

function sheUnderstands() {
    const response = document.getElementById('finaleResponse');
    const message = document.getElementById('responseMessage');
    
    response.classList.remove('hidden');
    message.textContent = '💕 Thank you for understanding. That means everything.';
    message.style.color = '#ffd700';
    
    createFinaleHearts();
}

function sheStays() {
    const response = document.getElementById('finaleResponse');
    const message = document.getElementById('responseMessage');
    const explosion = document.getElementById('stayExplosion');
    
    response.classList.remove('hidden');
    message.textContent = '🤍 That\'s all I needed to hear. I\'ll be here. Always.';
    message.style.color = '#ff6b9d';
    
    setTimeout(() => {
        explosion.classList.remove('hidden');
        createFinaleHearts();
    }, 1000);
}

function createFinaleHearts() {
    const container = document.getElementById('finaleHearts');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '✨', '🤍', '💫'];
    
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'finale-heart-particle';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (1 + Math.random() * 2.5) + 'rem';
            heart.style.animationDuration = (4 + Math.random() * 3) + 's';
            container.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 7000);
        }, i * 100);
    }
}

/* ============================================
   JS 1.8 - TOUCH STARS EFFECT
   ============================================ */
function initTouchStars() {
    const stars = ['✨', '⭐', '🌟', '💫'];
    
    document.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        createTouchStar(touch.clientX, touch.clientY);
    });
    
    document.addEventListener('click', (e) => {
        createTouchStar(e.clientX, e.clientY);
    });
    
    function createTouchStar(x, y) {
        const star = document.createElement('div');
        star.className = 'touch-star';
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.left = (x - 20) + 'px';
        star.style.top = (y - 20) + 'px';
        document.body.appendChild(star);
        
        setTimeout(() => {
            star.remove();
        }, 1000);
    }
}

/* ============================================
   JS 1.9 - KEYBOARD SHORTCUTS
   ============================================ */
document.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M') {
        if (!musicBtn.classList.contains('hidden')) {
            toggleMusic();
        }
    }
});

console.log('💕 I Love You Rodela - Story Ready!');