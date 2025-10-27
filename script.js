// Confetti particles effect
function createConfetti() {
    const colors = ['#ff00c1', '#00ffff', '#9d4edd', '#c77dff', '#e0aaff'];
    const container = document.querySelector('.confetti');
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 3;
        const randomDuration = Math.random() * 2 + 2;
        
        confetti.style.position = 'absolute';
        confetti.style.left = randomLeft + '%';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = randomColor;
        confetti.style.animation = `confetti-fall ${randomDuration}s linear ${randomDelay}s infinite`;
        confetti.style.boxShadow = `0 0 20px ${randomColor}`;
        
        container.appendChild(confetti);
    }
}

// Balloons floating animation
function animateBalloons() {
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
        setInterval(() => {
            const randomY = Math.random() * 30;
            const randomRotate = Math.random() * 10 - 5;
            balloon.style.transform = `translateY(-${randomY}px) rotate(${randomRotate}deg)`;
            setTimeout(() => {
                balloon.style.transform = 'translateY(0) rotate(0deg)';
            }, 1000);
        }, 3000 + index * 500);
    });
}

// Galeri Modal Functions
const modal = document.getElementById('galleryModal');
const btn = document.querySelector('.party-btn');
const span = document.getElementsByClassName('close')[0];

// Buka modal ketika button diklik
btn.addEventListener('click', function() {
    // Create explosion effect
    const colors = ['#ff00c1', '#00ffff', '#9d4edd', '#c77dff'];
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.boxShadow = `0 0 20px ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = Math.random() * 10 + 5;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--x', x + 'px');
        particle.style.setProperty('--y', y + 'px');
        
        particle.style.animation = `explode 1s ease-out forwards`;
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
    
    // Add CSS animation for explode effect
    if (!document.getElementById('explode-style')) {
        const style = document.createElement('style');
        style.id = 'explode-style';
        style.textContent = `
            @keyframes explode {
                to {
                    transform: translate(var(--x), var(--y));
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Buka modal galeri
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent body scroll
});

// Tutup modal ketika X diklik
span.addEventListener('click', function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Tutup modal ketika diklik di luar modal
window.addEventListener('click', function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Lightbox untuk foto
const galleryItems = document.querySelectorAll('.gallery-item img');
galleryItems.forEach(img => {
    img.addEventListener('click', function() {
        // Create lightbox element
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.style.display = 'flex';
        
        const lightboxImg = document.createElement('img');
        lightboxImg.src = this.src;
        lightboxImg.alt = this.alt;
        
        lightbox.appendChild(lightboxImg);
        document.body.appendChild(lightbox);
        
        // Close lightbox on click
        lightbox.addEventListener('click', function() {
            if (lightbox.parentNode) {
                document.body.removeChild(lightbox);
            }
        });
        
        // Close lightbox on Escape key
        const escapeHandler = function(e) {
            if (e.key === 'Escape' && lightbox.parentNode) {
                document.body.removeChild(lightbox);
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    });
});

// Initialize animations
window.addEventListener('load', function() {
    createConfetti();
    animateBalloons();
});

// Add glowing effect to cursor trail
let cursorTrail = [];
let lastX = 0;
let lastY = 0;

document.addEventListener('mousemove', function(e) {
    const trail = document.createElement('div');
    trail.style.position = 'fixed';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    trail.style.width = '5px';
    trail.style.height = '5px';
    trail.style.background = '#9d4edd';
    trail.style.borderRadius = '50%';
    trail.style.pointerEvents = 'none';
    trail.style.boxShadow = '0 0 20px #9d4edd';
    trail.style.zIndex = '9999';
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.style.opacity = '0';
        trail.style.transition = 'opacity 0.5s ease-out';
        setTimeout(() => trail.remove(), 500);
    }, 100);
});

