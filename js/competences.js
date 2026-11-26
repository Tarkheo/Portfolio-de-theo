/* ============================================
   FICHIER JAVASCRIPT - EFFETS DE FOND
   Nom du fichier : competences.js (effets de fond uniquement)
   Emplacement : js/competences.js
   ============================================ */

// ========================================
// ### ANIMATION ICÔNES DORÉES (MANETTES/CLAVIERS) ###
// ========================================

const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Liste des objets qui vont flotter en arrière-plan
const floatingIcons = [];
const iconList = ['🎮', '⌨️'];

function drawIcons() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ajout aléatoire d'une icône (fréquence très faible pour ne pas surcharger)
    // Environ 1 à 2% de chance par frame qu'une icône apparaisse
    if (Math.random() < 0.015) { 
        floatingIcons.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            icon: iconList[Math.random() > 0.5 ? 1 : 0],
            life: 0,
            maxLife: 150 + Math.random() * 150, // Durée de vie aléatoire
            size: 25 + Math.random() * 35, // Taille entre 25px et 60px
            speedY: -0.1 - Math.random() * 0.4 // Mouvement lent vers le haut
        });
    }

    for (let i = floatingIcons.length - 1; i >= 0; i--) {
        const item = floatingIcons[i];
        item.life++;
        item.y += item.speedY;

        // Effet d'apparition (fade in) et disparition (fade out)
        let opacity = 0;
        const fadeTime = 40; // Nombre de frames pour le fondu
        if (item.life < fadeTime) {
            opacity = item.life / fadeTime;
        } else if (item.life > item.maxLife - fadeTime) {
            opacity = (item.maxLife - item.life) / fadeTime;
        } else {
            opacity = 1;
        }
        
        // Opacité globale réduite pour rester discret et pro en arrière-plan
        opacity *= 0.25;

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.font = item.size + 'px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Teinte dorée via filtre CSS et ombre
        ctx.filter = "sepia(1) saturate(5) hue-rotate(-30deg) brightness(1.2)";
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 20;
        
        ctx.fillText(item.icon, item.x, item.y);
        ctx.restore();

        // Supprimer l'icône une fois sa durée de vie écoulée
        if (item.life >= item.maxLife) {
            floatingIcons.splice(i, 1);
        }
    }
    
    requestAnimationFrame(drawIcons);
}

// Lancer l'animation
drawIcons();

// Redimensionnement du canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ========================================
// ### PARTICULES GLOBALES FLOTTANTES ###
// ========================================

const particlesCanvas = document.getElementById('particlesCanvas');
const pCtx = particlesCanvas.getContext('2d');

particlesCanvas.width = window.innerWidth;
particlesCanvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * particlesCanvas.width;
        this.y = Math.random() * particlesCanvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
        
        // Couleurs dorées pour les particules
        const colors = ['#fbbf24', '#f59e0b', '#fcd34d', '#fef3c7', '#d97706'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > particlesCanvas.width) {
            this.speedX *= -1;
        }
        if (this.y < 0 || this.y > particlesCanvas.height) {
            this.speedY *= -1;
        }
    }

    draw() {
        pCtx.save();
        pCtx.globalAlpha = this.opacity;
        pCtx.fillStyle = this.color;
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        pCtx.fill();
        
        pCtx.shadowBlur = 15;
        pCtx.shadowColor = this.color;
        pCtx.fill();
        
        pCtx.restore();
    }
}

const globalParticles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
    globalParticles.push(new Particle());
}

function animateGlobalParticles() {
    pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    
    globalParticles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateGlobalParticles);
}

animateGlobalParticles();

window.addEventListener('resize', () => {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
});

// ========================================
// ### EFFET DE CURSEUR PERSONNALISÉ ###
// ========================================

document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.style.position = 'fixed';
    trail.style.width = '8px';
    trail.style.height = '8px';
    trail.style.borderRadius = '50%';
    trail.style.background = 'rgba(251, 191, 36, 0.6)';
    trail.style.pointerEvents = 'none';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    trail.style.transform = 'translate(-50%, -50%)';
    trail.style.zIndex = '9999';
    trail.style.boxShadow = '0 0 15px rgba(251, 191, 36, 0.8)';
    trail.style.transition = 'all 0.5s ease-out';
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.style.opacity = '0';
        trail.style.width = '20px';
        trail.style.height = '20px';
    }, 10);
    
    setTimeout(() => {
        trail.remove();
    }, 500);
});

