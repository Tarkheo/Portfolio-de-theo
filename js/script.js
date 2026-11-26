/**
 * RÉSEAU MAILLÉ LÉGER + LECTEUR AUDIO + ANIMATIONS SYSTÈME
 * Optimisé 60 FPS (pause auto hors focus, zéro dégradé lourd en boucle)
 */

// ===== 1. FOND RÉSEAU MAILLÉ INTERACTIF (SISR) =====
class NetworkBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            this.canvas = document.createElement('canvas');
            this.canvas.id = canvasId;
            this.canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;';
            document.body.insertBefore(this.canvas, document.body.firstChild);
        }

        this.ctx = this.canvas.getContext('2d');
        this.nodes = [];
        this.isRunning = false;
        this.rafId = null;
        this.mouse = { x: -9999, y: -9999 };

        this.resize();
        this.initNodes();

        window.addEventListener('resize', () => {
            this.resize();
            this.initNodes();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        }, { passive: true });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) this.stop();
            else this.start();
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initNodes() {
        const isMobile = window.innerWidth < 768;
        const count = isMobile ? 18 : 34;
        this.nodes = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            r: i % 4 === 0 ? 2.2 : 1.5,
            isGold: i % 3 === 0
        }));
    }

    animate() {
        if (!this.isRunning) return;

        const { ctx, canvas, nodes, mouse } = this;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const maxDist = 145;
        const maxDistSq = maxDist * maxDist;

        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            a.x += a.vx;
            a.y += a.vy;

            if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
            if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

            // Connexions entre nœuds proches
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dSq = dx * dx + dy * dy;

                if (dSq < maxDistSq) {
                    const alpha = (1 - dSq / maxDistSq) * 0.22;
                    ctx.strokeStyle = a.isGold
                        ? `rgba(212, 175, 55, ${alpha})`
                        : `rgba(124, 58, 237, ${alpha * 1.2})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }

            // Liaison discrète vers le curseur
            const mdx = a.x - mouse.x;
            const mdy = a.y - mouse.y;
            const mdSq = mdx * mdx + mdy * mdy;
            if (mdSq < 22500) {
                const mAlpha = (1 - mdSq / 22500) * 0.35;
                ctx.strokeStyle = `rgba(212, 175, 55, ${mAlpha})`;
                ctx.lineWidth = 0.9;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }

            // Point du nœud
            ctx.fillStyle = a.isGold ? 'rgba(212, 175, 55, 0.7)' : 'rgba(167, 139, 250, 0.55)';
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            ctx.fill();
        }

        this.rafId = requestAnimationFrame(() => this.animate());
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.animate();
        }
    }

    stop() {
        this.isRunning = false;
        if (this.rafId) cancelAnimationFrame(this.rafId);
    }
}

// ===== 2. PLAYLIST & LECTEUR AUDIO =====
const MINECRAFT_PLAYLIST = [
    { title: "C418 - Aria Math", src: "audio/minecraft/Aria Math.mp3" },
    { title: "C418 - Haggstrom", src: "audio/minecraft/Haggstrom.mp3" },
    { title: "C418 - Mice On Venus", src: "audio/minecraft/Mice On Venus.mp3" },
    { title: "C418 - Subwoofer Lullaby", src: "audio/minecraft/Subwoofer Lullaby.mp3" },
    { title: "C418 - Sweden", src: "audio/minecraft/Sweden.mp3" }
];
window.MINECRAFT_PLAYLIST = MINECRAFT_PLAYLIST;

function initAudioPlayer() {
    const audio = document.getElementById('backgroundMusic');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playIcon = document.getElementById('playIcon');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeIcon = document.getElementById('volumeIcon');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const trackInfo = document.getElementById('trackInfo');
    const trackNumber = document.getElementById('trackNumber');
    const vinylRecord = document.getElementById('vinylRecord');

    if (!audio || !playPauseBtn || !playIcon || !volumeSlider || !volumeIcon || !prevBtn || !nextBtn || !trackInfo || !trackNumber) return;

    const getIcon = (name, size) => (typeof ICON === 'function' ? ICON(name, size) : '');
    let currentTrack = 0;
    let previousVolume = 0.7;

    prevBtn.innerHTML = getIcon('skip-back', 17);
    nextBtn.innerHTML = getIcon('skip-forward', 17);
    playIcon.innerHTML = getIcon('play', 20);

    function updateVolumeIcon(vol) {
        if (vol === 0) volumeIcon.innerHTML = getIcon('volume-x', 17);
        else if (vol < 0.5) volumeIcon.innerHTML = getIcon('volume-1', 17);
        else volumeIcon.innerHTML = getIcon('volume-2', 17);
    }

    function loadTrack(index) {
        const track = MINECRAFT_PLAYLIST[index];
        if (!track) return;
        const wasPlaying = !audio.paused;
        audio.src = track.src;
        audio.load();
        trackInfo.textContent = track.title;
        trackNumber.textContent = `${index + 1}/${MINECRAFT_PLAYLIST.length}`;

        if (wasPlaying) {
            audio.play().then(() => {
                playIcon.innerHTML = getIcon('pause', 20);
                vinylRecord?.classList.add('playing');
            }).catch(() => {
                playIcon.innerHTML = getIcon('play', 20);
            });
        }
    }

    audio.volume = 0.7;
    updateVolumeIcon(0.7);
    loadTrack(0);

    playPauseBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(() => {
                playIcon.innerHTML = getIcon('pause', 20);
                vinylRecord?.classList.add('playing');
            }).catch(() => {});
        } else {
            audio.pause();
            playIcon.innerHTML = getIcon('play', 20);
            vinylRecord?.classList.remove('playing');
        }
    });

    prevBtn.addEventListener('click', () => {
        currentTrack = (currentTrack - 1 + MINECRAFT_PLAYLIST.length) % MINECRAFT_PLAYLIST.length;
        loadTrack(currentTrack);
    });

    nextBtn.addEventListener('click', () => {
        currentTrack = (currentTrack + 1) % MINECRAFT_PLAYLIST.length;
        loadTrack(currentTrack);
    });

    audio.addEventListener('ended', () => nextBtn.click());

    volumeSlider.addEventListener('input', (e) => {
        const vol = e.target.value / 100;
        audio.volume = vol;
        if (vol > 0) previousVolume = vol;
        updateVolumeIcon(vol);
    });

    volumeIcon.addEventListener('click', () => {
        if (audio.volume > 0) {
            previousVolume = audio.volume;
            audio.volume = 0;
            volumeSlider.value = 0;
            updateVolumeIcon(0);
        } else {
            audio.volume = previousVolume;
            volumeSlider.value = previousVolume * 100;
            updateVolumeIcon(previousVolume);
        }
    });
}

// ===== 3. TILT 3D AVATAR =====
function initAvatarTilt() {
    const av = document.querySelector('.about-avatar .avatar');
    if (!av) return;
    const MAX = 12;

    av.addEventListener('mousemove', (e) => {
        const r = av.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        av.style.transform = `perspective(900px) rotateY(${px * MAX}deg) rotateX(${-py * MAX}deg) scale(1.04)`;
    });

    av.addEventListener('mouseleave', () => {
        av.style.transform = '';
    });
}

// ===== 4. DÉCODAGE TEXTE INFORMATIQUE (SCRAMBLE) =====
function scrambleElement(el) {
    if (!el || el.dataset.scrambled === 'true') return;
    el.dataset.scrambled = 'true';

    const originalText = el.dataset.originalText || el.textContent.trim();
    el.dataset.originalText = originalText;

    const glyphs = '01#/$%&*<>';
    const duration = 550;
    const start = performance.now();

    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const revealedCount = Math.floor(progress * originalText.length);

        let output = '';
        for (let i = 0; i < originalText.length; i++) {
            const ch = originalText[i];
            if (ch === ' ' || i < revealedCount) {
                output += ch;
            } else {
                output += glyphs[Math.floor(Math.random() * glyphs.length)];
            }
        }
        el.textContent = output;

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = originalText;
        }
    }

    requestAnimationFrame(step);
}

// ===== 5. NAVBAR : SCROLL EFFECT & LIEN ACTIF =====
function initNavbarEnhancements() {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    // Attendre brièvement que navbar.js injecte la navigation
    setTimeout(() => {
        const nav = document.querySelector('header nav');
        if (!nav) return;

        // Surligner la page courante
        nav.querySelectorAll('a[href]').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentFile || (currentFile === '' && href === 'index.html')) {
                link.classList.add('is-active');
            }
        });

        // Effet verre compact au défilement
        const onScroll = () => {
            nav.classList.toggle('is-scrolled', window.scrollY > 24);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }, 50);
}

// ===== 6. HALO SPOTLIGHT SUR LES CARTES =====
function initCardSpotlight() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.querySelectorAll('.spotlight-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }, { passive: true });
    });
}

// ===== 7. PRELOADER BOOT SYSTÈME =====
function triggerHeroAnimations() {
    document.querySelectorAll('.hero-stage .reveal-fade, .hero-stage .reveal-up')
        .forEach(el => el.classList.add('is-revealed'));

    const heroTitle = document.querySelector('.hero-stage [data-scramble]');
    if (heroTitle) scrambleElement(heroTitle);
}

function initPageLoader() {
    const loader = document.getElementById('siteLoader');
    const percentEl = document.getElementById('loaderPercent');
    const barEl = document.getElementById('loaderBarFill');
    const logsEl = document.getElementById('loaderLogs');

    const bootSteps = [
        '[OK] Mounting /dev/nvme0n1p2 (SISR)...',
        '[OK] Starting vlan-trunk.service...',
        '[OK] Loading firewall & hardening rules...',
        '[OK] Environment ready.'
    ];

    const finishLoader = () => {
        if (!loader || loader.classList.contains('is-done')) return;
        percentEl.textContent = '100%';
        if (barEl) barEl.style.width = '100%';
        if (logsEl) logsEl.textContent = bootSteps[3];
        loader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        triggerHeroAnimations();
    };

    if (!loader || !percentEl) {
        document.body.classList.remove('is-loading');
        triggerHeroAnimations();
        return;
    }

    const safetyTimer = setTimeout(finishLoader, 1300);

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 18) + 12;
        if (progress >= 100) {
            clearInterval(interval);
            clearTimeout(safetyTimer);
            percentEl.textContent = '100%';
            if (barEl) barEl.style.width = '100%';
            if (logsEl) logsEl.textContent = bootSteps[3];
            setTimeout(finishLoader, 180);
        } else {
            percentEl.textContent = `${progress}%`;
            if (barEl) barEl.style.width = `${progress}%`;
            if (logsEl) {
                const stepIdx = Math.min(Math.floor((progress / 100) * 3), 2);
                logsEl.textContent = bootSteps[stepIdx];
            }
        }
    }, 35);

    window.addEventListener('pageshow', finishLoader);
}

// ===== 8. RÉVÉLATIONS AU SCROLL & ACCORDÉON =====
function initScrollReveals() {
    const targets = document.querySelectorAll('.section-split-title, .reveal-strike, .reveal-fade, .reveal-up');
    if (!('IntersectionObserver' in window)) {
        targets.forEach(t => {
            t.classList.add('is-revealed');
            if (t.hasAttribute('data-scramble')) scrambleElement(t);
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                if (entry.target.hasAttribute('data-scramble')) {
                    scrambleElement(entry.target);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    targets.forEach(target => observer.observe(target));
}

function initAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    items.forEach(item => {
        const trigger = item.querySelector('.accordion-trigger');
        const panel = item.querySelector('.accordion-panel');
        if (!trigger || !panel) return;

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('is-open');

            items.forEach(other => {
                other.classList.remove('is-open');
                other.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', 'false');
                const otherPanel = other.querySelector('.accordion-panel');
                if (otherPanel) otherPanel.style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = `${panel.scrollHeight}px`;
            }
        });
    });
}

// ===== INITIALISATION GLOBALE =====
document.addEventListener('DOMContentLoaded', () => {
    window.networkBackground = new NetworkBackground('enderman-background');
    window.networkBackground.start();

    initNavbarEnhancements();
    initAudioPlayer();
    initAvatarTilt();
    initCardSpotlight();
    initScrollReveals();
    initAccordion();
    initPageLoader();
});