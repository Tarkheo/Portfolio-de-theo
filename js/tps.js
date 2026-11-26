// ========================================
// CATÉGORIES DES TPs (ordre d'affichage)
// ========================================

const categories = [
    { id: "reseau",   label: "Réseau",              desc: "Cisco Packet Tracer, VLAN, routage inter-VLAN, VLSM et ACL" },
    { id: "systemes", label: "Systèmes & Serveurs", desc: "Proxmox VE, Active Directory, Apache2, virtualisation et droits NTFS" },
    { id: "securite", label: "Sécurité",            desc: "Reconnaissance réseau Nmap et pare-feu pfSense" },
    { id: "linux",    label: "Linux & Bash",        desc: "Administration Debian/Ubuntu, gestion des utilisateurs et scripts Bash" },
    { id: "windows",  label: "CMD & PowerShell",    desc: "Invite de commandes Windows, scripts batch et automatisation PowerShell" }
];

// ========================================
// LISTE DES TPs & LABS
// ========================================

const tpsList = [
    {
        numero: 1,
        categorie: "windows",
        niveau: "1ʳᵉ année",
        titre: "TP 1 — Commandes CMD",
        description: "Premiers pas avec l'invite de commandes Windows : navigation, arborescence et manipulation de fichiers.",
        pdfPath: "images/TP3.pdf",
        imagePath: "images/images_tp/tp1.png",
        disponible: true
    },
    {
        numero: 2,
        categorie: "windows",
        niveau: "1ʳᵉ année",
        titre: "TP 2 — CMD Avancé & Batch",
        description: "Commandes système avancées, redirections de flux et écriture de scripts batch automatisés.",
        pdfPath: "images/TP4.pdf",
        imagePath: "images/images_tp/lab2.png",
        disponible: true
    },
    {
        numero: 3,
        categorie: "linux",
        niveau: "1ʳᵉ année",
        titre: "TP — Scripting Bash",
        description: "Automatisation de tâches d'administration système et réseau sous environnement Linux.",
        pdfPath: "images/TP4.2.pdf",
        imagePath: "images/images_tp/tpbash.png",
        disponible: true
    },
    {
        numero: 4,
        categorie: "windows",
        niveau: "1ʳᵉ année",
        titre: "TP — Initiation PowerShell",
        description: "Découverte des cmdlets PowerShell, pipeline d'objets et administration système Windows.",
        pdfPath: "images/TP5.pdf",
        imagePath: "images/images_tp/tppowershell.png",
        disponible: true
    },
    {
        numero: 5,
        categorie: "windows",
        niveau: "1ʳᵉ année",
        titre: "TP 6.1 — Diagnostic CMD",
        description: "Exercices pratiques de diagnostic réseau et système en ligne de commande Windows.",
        pdfPath: "images/TP6.1.pdf",
        imagePath: "images/images_tp/cmdtp61.png",
        disponible: true
    },
    {
        numero: 6,
        categorie: "linux",
        niveau: "1ʳᵉ année",
        titre: "TP — Utilisateurs & Droits Linux",
        description: "Création de comptes, gestion des groupes et attribution des permissions chmod / chown.",
        pdfPath: "images/Linux_utilisateurs.pdf",
        imagePath: "images/images_tp/tplinuxusers.png",
        disponible: true
    },
    {
        numero: 7,
        categorie: "systemes",
        niveau: "1ʳᵉ année",
        titre: "TP — Serveur Web Apache2",
        description: "Installation, configuration d'hôtes virtuels (VirtualHosts) et déploiement d'un serveur HTTP.",
        pdfPath: "images/TP8.pdf",
        imagePath: "images/images_tp/tpapache2.png",
        disponible: true
    },
    {
        numero: 8,
        categorie: "systemes",
        niveau: "1ʳᵉ année",
        titre: "Guide Dual Boot Windows & Linux",
        description: "Partitionnement disque, installation conjointe Windows / Linux Mint et configuration du chargeur GRUB.",
        pdfPath: "images/Guide Ultime Dual Boot Windows & Linux.pdf",
        imagePath: "images/images_tp/logowmint.png",
        disponible: true
    },
    {
        numero: 9,
        categorie: "systemes",
        niveau: "1ʳᵉ année",
        titre: "Permissions Utilisateurs Windows",
        description: "Gestion des ACL NTFS et attribution des droits d'accès Élèves et Administrateurs.",
        pdfPath: "images/permissionsWindows.pdf",
        imagePath: "images/images_tp/winpermusers.png",
        disponible: true
    },
    {
        numero: 10,
        categorie: "reseau",
        niveau: "1ʳᵉ année",
        titre: "TP Packet Tracer — Switch & Wi-Fi",
        description: "Interconnexion d'équipements, paramétrage d'un commutateur et déploiement d'un point d'accès sans fil.",
        pdfPath: "images/TP_Cisco.pdf",
        imagePath: "images/images_tp/tpswifi.jpg",
        disponible: true
    },
    {
        numero: 11,
        categorie: "reseau",
        niveau: "1ʳᵉ année",
        titre: "TD VLSM — Découpage de sous-réseaux",
        description: "Calcul de masques de sous-réseaux à longueur variable (VLSM) et validation sous Packet Tracer.",
        pdfPath: "images/TD_VLSM.pdf",
        imagePath: "images/images_tp/exovslm.jpg",
        disponible: true
    },
    {
        numero: 12,
        categorie: "reseau",
        niveau: "1ʳᵉ année",
        titre: "Configuration Switch Cisco IOS",
        description: "Prise en main de l'interface CLI Cisco IOS, sécurisation des accès console/VTY et configuration de base.",
        pdfPath: "images/switch_cisco.pdf",
        imagePath: "images/images_tp/confswitch.jpg",
        disponible: true
    },
    {
        numero: 13,
        categorie: "systemes",
        niveau: "1ʳᵉ année",
        titre: "Déploiement de Machine Virtuelle",
        description: "Étapes complètes de création, paramétrage matériel virtuel et installation d'un OS invité.",
        pdfPath: "images/Etape_diapo.pdf",
        imagePath: "images/images_tp/vm.jpg",
        disponible: true
    },
    {
        numero: 14,
        categorie: "linux",
        niveau: "1ʳᵉ année",
        titre: "Mémo — Commandes Linux essentielles",
        description: "Fiche de référence des commandes indispensables pour l'administration quotidienne sous Linux.",
        pdfPath: "images/commandes.pdf",
        imagePath: "images/images_tp/commandeslinux.jpg",
        disponible: true
    },
    {
        numero: 15,
        categorie: "reseau",
        niveau: "2ᵉ année",
        titre: "LAB 1 — Configuration Switch & VLAN",
        description: "Premier lab Cisco BTS SIO 2 : segmentation logique du réseau local par création de VLANs.",
        pdfPath: "images/lab1.pdf",
        imagePath: "images/images_tp/lab1.png",
        disponible: true
    },
    {
        numero: 16,
        categorie: "linux",
        niveau: "2ᵉ année",
        titre: "LAB 1 — Révision Commandes Linux",
        description: "Consolidation des acquis système, arborescence, filtres texte et gestion des processus.",
        pdfPath: "images/LAB1_linux.pdf",
        imagePath: "images/images_tp/lab1linux.png",
        disponible: true
    },
    {
        numero: 17,
        categorie: "systemes",
        niveau: "2ᵉ année",
        titre: "LAB — Virtualisation Proxmox VE",
        description: "Déploiement d'une machine virtuelle sous Proxmox, création d'un conteneur LXC et gestion des droits admin.",
        pdfPath: "images/lab_proxmox.pdf",
        imagePath: "images/images_tp/proxmox.png",
        disponible: true
    },
    {
        numero: 18,
        categorie: "linux",
        niveau: "2ᵉ année",
        titre: "LAB — Politique Utilisateurs Linux",
        description: "Création et suppression de comptes, expiration des mots de passe (chage) et verrouillage d'accès.",
        pdfPath: "images/lab_userslinux.pdf",
        imagePath: "images/images_tp/user.png",
        disponible: true
    },
    {
        numero: 19,
        categorie: "reseau",
        niveau: "2ᵉ année",
        titre: "LAB 2 — Infrastructure 4 VLANs & Trunk",
        description: "Architecture à 4 VLANs avec liens trunk 802.1Q et routage inter-VLAN (Router-on-a-Stick).",
        pdfPath: "images/LAB2_InfrastructureVlans.pdf",
        imagePath: "images/images_tp/ciscovlan.png",
        disponible: true
    },
    {
        numero: 20,
        categorie: "reseau",
        niveau: "2ᵉ année",
        titre: "LAB — Listes de contrôle d'accès (ACL)",
        description: "Filtrage de trafic sur routeur Cisco : autorisation sélective des requêtes ICMP (ping) par poste.",
        pdfPath: "images/LAB2_InfrastructureVlans.pdf",
        imagePath: "images/acl.png",
        disponible: true
    },
    {
        numero: 21,
        categorie: "securite",
        niveau: "2ᵉ année",
        titre: "LAB — Reconnaissance réseau Nmap",
        description: "Cartographie d'hôtes actifs, détection de ports ouverts et identification de services sur Windows et Debian.",
        pdfPath: "images/LAB2_InfrastructureVlans.pdf",
        imagePath: "images/nmap.png",
        disponible: true
    },
    {
        numero: 22,
        categorie: "securite",
        niveau: "2ᵉ année",
        titre: "LAB — Pare-feu pfSense",
        description: "Installation, configuration des interfaces WAN/LAN et mise en place des premières règles de filtrage.",
        pdfPath: "images/pfsense.pdf",
        imagePath: "images/pfsense.png",
        disponible: true
    },
    {
        numero: 23,
        categorie: "systemes",
        niveau: "2ᵉ année",
        titre: "LAB — Active Directory (AD DS)",
        description: "Promotion d'un contrôleur de domaine Windows Server, création d'OU, groupes et utilisateurs.",
        pdfPath: "images/active_directory.pdf",
        imagePath: "images/active_directory.png",
        disponible: true
    }
];

// ========================================
// ÉTAT DES FILTRES
// ========================================

let activeCategory = 'all';
let searchQuery = '';

function normalizeText(str) {
    return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

// ========================================
// CONSTRUCTION DU DOM
// ========================================

function renderHeaderStats() {
    const statsEl = document.getElementById('tpStats');
    if (!statsEl) return;

    const total = tpsList.length;
    const dispo = tpsList.filter(t => t.disponible).length;
    const cats = categories.length;

    statsEl.innerHTML = `
        <span class="tp-stat-pill"><strong>${total}</strong> supports</span>
        <span class="tp-stat-pill"><strong>${cats}</strong> domaines SISR</span>
        <span class="tp-stat-pill"><strong>${dispo}</strong> PDF disponibles</span>
    `;
}

function buildTPCard(tp, categoryLabel, index) {
    const card = document.createElement('article');
    card.className = 'tp-card';
    card.dataset.tp = tp.numero;
    card.dataset.search = normalizeText(`${tp.titre} ${tp.description} ${categoryLabel} ${tp.niveau || ''}`);

    card.style.animation = 'cardEntrance 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    card.style.animationDelay = `${Math.min(index * 0.05, 0.4)}s`;

    const statusClass = tp.disponible ? 'available' : 'locked';
    const statusText = tp.disponible
        ? `${ICON('check', 14)} Disponible`
        : `${ICON('lock', 14)} Bientôt disponible`;

    const mediaContent = tp.imagePath
        ? `<img src="${tp.imagePath}" alt="${tp.titre}" loading="lazy" class="tp-image ${tp.disponible ? '' : 'locked'}">`
        : `<div class="tp-icon">${ICON(tp.disponible ? 'file-text' : 'lock', 40)}</div>`;

    const safeTitle = tp.titre.trim().replace(/'/g, "\\'");

    card.innerHTML = `
        <div class="card-glow"></div>
        <div class="particle-container"></div>
        <div class="tp-content">
            <div class="tp-media">
                ${mediaContent}
                <div class="tp-badges">
                    <span class="tp-badge tp-badge-cat">${categoryLabel}</span>
                    ${tp.niveau ? `<span class="tp-badge tp-badge-year">${tp.niveau}</span>` : ''}
                </div>
            </div>

            <h3>${tp.titre.trim()}</h3>
            <p>${tp.description.trim()}</p>

            <div class="tp-footer">
                <span class="tp-status ${statusClass}">${statusText}</span>
                <div class="tp-actions">
                    <button type="button" class="btn-view" onclick="viewPDF('${tp.pdfPath}', '${safeTitle}')" ${tp.disponible ? '' : 'disabled'}>
                        ${ICON('eye', 15)} Visualiser
                    </button>
                    <a href="${tp.pdfPath}" download class="btn-download" ${tp.disponible ? '' : 'aria-disabled="true" tabindex="-1"'}>
                        ${ICON('download', 15)} Télécharger
                    </a>
                </div>
            </div>
        </div>
    `;

    return card;
}

function generateTPCards() {
    const grid = document.getElementById('tpGrid');
    const filters = document.getElementById('tpFilters');
    const searchIcon = document.getElementById('searchIcon');

    if (searchIcon) searchIcon.innerHTML = ICON('search', 18);
    renderHeaderStats();

    const groups = categories.map(c => ({ ...c, items: [] }));
    const others = { id: 'autres', label: 'Autres', desc: '', items: [] };

    tpsList.forEach(tp => {
        const group = groups.find(c => c.id === tp.categorie) || others;
        group.items.push(tp);
    });

    if (others.items.length) groups.push(others);
    const visibleGroups = groups.filter(g => g.items.length);

    visibleGroups.forEach(group => {
        const section = document.createElement('section');
        section.className = 'tp-section';
        section.dataset.cat = group.id;
        section.innerHTML = `
            <div class="tp-section-head">
                <h2 class="tp-section-title">${group.label} <span class="tp-count">${group.items.length}</span></h2>
                ${group.desc ? `<p class="tp-section-desc">${group.desc}</p>` : ''}
            </div>
            <div class="tp-section-grid"></div>
        `;

        const innerGrid = section.querySelector('.tp-section-grid');
        group.items.forEach((tp, idx) => {
            innerGrid.appendChild(buildTPCard(tp, group.label, idx));
        });

        grid.appendChild(section);
    });

    if (filters) {
        const makeBtn = (id, label, count) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tp-filter' + (id === 'all' ? ' active' : '');
            btn.dataset.filter = id;
            btn.innerHTML = `${label} <span class="tp-count">${count}</span>`;
            btn.addEventListener('click', () => {
                activeCategory = id;
                updateDisplayedTPs();
            });
            filters.appendChild(btn);
        };

        makeBtn('all', 'Tous', tpsList.length);
        visibleGroups.forEach(g => makeBtn(g.id, g.label, g.items.length));
    }

    setupSearchAndReset();
    initializeCardEffects();
}

function updateDisplayedTPs() {
    document.querySelectorAll('.tp-filter').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === activeCategory);
    });

    const query = normalizeText(searchQuery.trim());
    let totalVisibleCards = 0;

    document.querySelectorAll('.tp-section').forEach(section => {
        const matchesCategory = activeCategory === 'all' || section.dataset.cat === activeCategory;
        let visibleInSection = 0;

        section.querySelectorAll('.tp-card').forEach(card => {
            const matchesSearch = !query || card.dataset.search.includes(query);
            const showCard = matchesCategory && matchesSearch;
            card.hidden = !showCard;
            if (showCard) {
                visibleInSection++;
                totalVisibleCards++;
            }
        });

        section.hidden = visibleInSection === 0;
        const countBadge = section.querySelector('.tp-section-title .tp-count');
        if (countBadge) countBadge.textContent = visibleInSection;
    });

    const emptyState = document.getElementById('tpEmpty');
    if (emptyState) emptyState.hidden = totalVisibleCards > 0;
}

function setupSearchAndReset() {
    const searchInput = document.getElementById('tpSearch');
    const clearBtn = document.getElementById('clearSearch');
    const resetBtn = document.getElementById('resetFiltersBtn');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            if (clearBtn) clearBtn.hidden = searchQuery.length === 0;
            updateDisplayedTPs();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchQuery = '';
            searchInput.value = '';
            clearBtn.hidden = true;
            searchInput.focus();
            updateDisplayedTPs();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            activeCategory = 'all';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            if (clearBtn) clearBtn.hidden = true;
            updateDisplayedTPs();
        });
    }
}

// ========================================
// EFFETS DE PARTICULES AU SURVOL DES CARTES
// ========================================

class LocalParticle {
    constructor(container) {
        this.container = container;
        this.element = document.createElement('div');
        this.element.style.position = 'absolute';
        this.element.style.borderRadius = '50%';
        this.element.style.pointerEvents = 'none';
        this.reset();
        this.container.appendChild(this.element);
    }

    reset() {
        this.x = Math.random() * 100;
        this.y = 0;
        this.size = Math.random() * 2.5 + 1;
        this.speedY = Math.random() * 1.4 + 0.5;
        this.opacity = Math.random() * 0.6 + 0.25;

        const colors = ['#D4AF37', '#F3E5AB', '#7c3aed', '#a78bfa'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.update();
    }

    update() {
        this.y += this.speedY;
        this.opacity -= 0.012;

        this.element.style.left = `${this.x}%`;
        this.element.style.bottom = `${this.y}px`;
        this.element.style.width = `${this.size}px`;
        this.element.style.height = `${this.size}px`;
        this.element.style.backgroundColor = this.color;
        this.element.style.opacity = Math.max(this.opacity, 0);
        this.element.style.boxShadow = `0 0 8px ${this.color}`;

        if (this.y > 240 || this.opacity <= 0) {
            this.reset();
        }
    }
}

function initializeCardEffects() {
    document.querySelectorAll('.tp-card').forEach(card => {
        const container = card.querySelector('.particle-container');
        const particles = Array.from({ length: 12 }, () => new LocalParticle(container));

        card.addEventListener('mouseenter', () => {
            if (!card.particleInterval) {
                card.particleInterval = setInterval(() => {
                    particles.forEach(p => p.update());
                }, 35);
            }
        });

        card.addEventListener('mouseleave', () => {
            clearInterval(card.particleInterval);
            card.particleInterval = null;
        });
    });
}

// ========================================
// ANIMATION MATRIX (VIOLET & OR)
// ========================================

const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '0101011010100101XYZABCDEFGHIJKLMNOPQRSTUVWｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ'.split('');
const fontSize = 16;
let drops = Array.from({ length: Math.ceil(canvas.width / fontSize) }, () => Math.random() * -100);

function drawMatrix() {
    ctx.fillStyle = 'rgba(8, 3, 20, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const brightness = Math.random();

        if (brightness > 0.94) {
            ctx.fillStyle = '#F3E5AB'; // Or clair
        } else if (brightness > 0.78) {
            ctx.fillStyle = '#D4AF37'; // Or
        } else if (brightness > 0.5) {
            ctx.fillStyle = '#a78bfa'; // Violet lavande
        } else {
            ctx.fillStyle = '#5b21b6'; // Violet profond
        }

        const x = i * fontSize;
        const y = drops[i] * fontSize;
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 55);

// ========================================
// PARTICULES GLOBALES FLOTTANTES (VIOLET & OR)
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
        this.size = Math.random() * 2 + 0.8;
        this.speedX = Math.random() * 0.35 - 0.175;
        this.speedY = Math.random() * 0.35 - 0.175;
        this.opacity = Math.random() * 0.45 + 0.1;

        const colors = ['#D4AF37', '#F3E5AB', '#7c3aed', '#a78bfa'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > particlesCanvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > particlesCanvas.height) this.speedY *= -1;
    }

    draw() {
        pCtx.save();
        pCtx.globalAlpha = this.opacity;
        pCtx.fillStyle = this.color;
        pCtx.shadowBlur = 8;
        pCtx.shadowColor = this.color;
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        pCtx.fill();
        pCtx.restore();
    }
}

const globalParticles = Array.from({ length: 50 }, () => new Particle());

function animateGlobalParticles() {
    pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    globalParticles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateGlobalParticles);
}

animateGlobalParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;

    const newCols = Math.ceil(canvas.width / fontSize);
    while (drops.length < newCols) drops.push(Math.random() * -100);
    drops.length = newCols;
});

// ========================================
// MODALE DE VISUALISATION PDF
// ========================================

function viewPDF(pdfPath, title = 'Aperçu du document') {
    const modal = document.getElementById('pdfModal');
    const viewer = document.getElementById('pdfViewer');
    const modalTitle = document.getElementById('modalTitle');
    const modalDownloadBtn = document.getElementById('modalDownloadBtn');

    viewer.src = pdfPath;
    if (modalTitle) modalTitle.textContent = title;
    if (modalDownloadBtn) modalDownloadBtn.href = pdfPath;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('pdfModal');
    const viewer = document.getElementById('pdfViewer');

    modal.style.display = 'none';
    viewer.src = '';
    document.body.style.overflow = '';
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('pdfModal');
    if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
});

// ========================================
// INITIALISATION
// ========================================

window.addEventListener('DOMContentLoaded', generateTPCards);