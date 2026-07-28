/* ============================================
   LOVE DOG INTERNATIONAL
   Main Script — Entry Sequence + Interactions
   ============================================ */

(function() {
    'use strict';

    /* ===== ENTRY SEQUENCE (Boot handled by wasteland.js) ===== */
    const overlay = document.getElementById('entry-overlay');
    const mainSite = document.getElementById('main-site');
    const enterBtn = document.getElementById('boot-enter');

    const hasGSAP = typeof gsap !== 'undefined';

    // Enter button click handler — pixel disintegration transition
    function enterSite() {
        // Show pixel dog briefly
        var pixelDog = document.getElementById('boot-pixel-dog');
        var bootTerm = document.getElementById('boot-terminal');
        var glitchArea = document.getElementById('boot-glitch-area');

        if (hasGSAP) {
            const tl = gsap.timeline();

            // Glitch everything
            tl.to(bootTerm, { opacity: 0, filter: 'blur(10px)', duration: 0.2 })
              .to(glitchArea, { opacity: 0, scale: 1.2, filter: 'blur(8px)', duration: 0.3 }, '-=0.15')
              .to(enterBtn, { opacity: 0, y: 20, duration: 0.2 }, '-=0.2');

            // Pixel disintegrate overlay
            tl.to(overlay, {
                filter: 'brightness(3) contrast(3) hue-rotate(90deg)',
                duration: 0.1
            })
            .to(overlay, {
                scale: 1.05,
                opacity: 0,
                filter: 'brightness(0) blur(20px) hue-rotate(180deg)',
                duration: 0.5,
                ease: 'power2.in',
                onComplete: function() {
                    overlay.style.display = 'none';
                    mainSite.classList.remove('hidden');
                    initMainSite();
                }
            });
        } else {
            overlay.style.transition = 'opacity 0.5s, transform 0.5s, filter 0.5s';
            overlay.style.opacity = '0';
            overlay.style.transform = 'scale(1.05)';
            overlay.style.filter = 'blur(10px) brightness(0)';
            setTimeout(() => {
                overlay.style.display = 'none';
                mainSite.classList.remove('hidden');
                initMainSite();
            }, 500);
        }
    }

    if (enterBtn) {
        enterBtn.addEventListener('click', enterSite);
    }

    /* ===== MAIN SITE INIT ===== */
    function initMainSite() {

        /* --- Lenis Smooth Scroll --- */
        let lenis = null;
        if (typeof Lenis !== 'undefined') {
            lenis = new Lenis({
                duration: 1.2,
                easing: function(t) {
                    return Math.min(1, 1.001 - Math.pow(2, -10 * t));
                },
                smoothWheel: true,
                smoothTouch: false,
            });

            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);

            // GSAP ScrollTrigger integration
            if (typeof ScrollTrigger !== 'undefined') {
                lenis.on('scroll', ScrollTrigger.update);
                gsap.ticker.add(function(time) {
                    lenis.raf(time * 1000);
                });
                gsap.ticker.lagSmoothing(0);
            }
        }

        /* --- Nav link smooth scroll --- */
        document.querySelectorAll('[data-nav]').forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(targetId);
                    if (target) {
                        if (lenis) {
                            lenis.scrollTo(target, { offset: -64 });
                        } else {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                }
            });
        });

        /* --- Nav bar entrance --- */
        const nav = document.getElementById('main-nav');
        if (nav && hasGSAP) {
            gsap.to(nav, {
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                delay: 0.3
            });
        } else if (nav) {
            nav.style.transform = 'translateY(0)';
            nav.style.transition = 'transform 0.8s ease';
        }

        /* --- Hero entrance animation --- */
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && hasGSAP) {
            const heroTl = gsap.timeline({ delay: 0.5 });
            const heroTag = document.querySelector('.hero-tag');
            const heroTitle = document.querySelector('.hero-title');
            const heroSubtitle = document.querySelector('.hero-subtitle');
            const heroYear = document.querySelector('.hero-year');
            const heroDesc = document.querySelector('.hero-desc');
            const heroCta = document.querySelector('.hero-cta-group');
            const heroScroll = document.querySelector('.hero-scroll-hint');

            heroTl
                .to(heroTag, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', from: { y: 20 } })
                .fromTo(heroTitle, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
                .to(heroSubtitle, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3')
                .fromTo(heroYear, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }, '-=0.2')
                .to(heroDesc, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', from: { y: 20 } }, '-=0.3')
                .to(heroCta, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', from: { y: 20 } }, '-=0.2')
                .to(heroScroll, { opacity: 1, duration: 0.5 }, '+=0.3');
        }

        /* --- Scroll Reveal (data-reveal) --- */
        const revealElements = document.querySelectorAll('[data-reveal]');

        if (hasGSAP && typeof ScrollTrigger !== 'undefined') {
            revealElements.forEach(el => {
                ScrollTrigger.create({
                    trigger: el,
                    start: 'top 85%',
                    end: 'bottom 15%',
                    onEnter: function() {
                        el.classList.add('revealed');
                    },
                    once: true
                });
            });
        } else {
            // Fallback: IntersectionObserver
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15 });

            revealElements.forEach(el => observer.observe(el));
        }

        /* --- DNA Bar Fill Animation --- */
        const dnaBars = document.querySelectorAll('.dt-bar-fill');
        if (dnaBars.length > 0) {
            const dnaObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const bar = entry.target;
                        const fillValue = bar.getAttribute('data-fill');
                        setTimeout(() => {
                            bar.style.width = fillValue + '%';
                        }, 200);
                        dnaObserver.unobserve(bar);
                    }
                });
            }, { threshold: 0.3 });

            dnaBars.forEach(bar => dnaObserver.observe(bar));
        }

        /* --- Creature card scan effect on hover --- */
        document.querySelectorAll('[data-creature]').forEach(card => {
            card.addEventListener('mouseenter', function() {
                const portrait = this.querySelector('.cc-portrait');
                if (portrait && hasGSAP) {
                    gsap.fromTo(portrait,
                        { boxShadow: '0 0 0 rgba(139, 0, 0, 0)' },
                        { boxShadow: '0 0 20px rgba(139, 0, 0, 0.3)', duration: 0.3 }
                    );
                }
            });
            card.addEventListener('mouseleave', function() {
                const portrait = this.querySelector('.cc-portrait');
                if (portrait && hasGSAP) {
                    gsap.to(portrait, { boxShadow: '0 0 0 rgba(139, 0, 0, 0)', duration: 0.3 });
                }
            });
        });

        /* --- Terminal typing effect for section titles --- */
        function typeEffect(element, text, speed) {
            speed = speed || 50;
            element.textContent = '';
            let i = 0;
            const interval = setInterval(function() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(interval);
                }
            }, speed);
        }

        /* --- Glitch effect on hero title (random intervals) --- */
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && hasGSAP) {
            setInterval(function() {
                if (Math.random() > 0.7) {
                    gsap.fromTo(heroTitle,
                        { x: -3, filter: 'hue-rotate(20deg)' },
                        { x: 0, filter: 'hue-rotate(0deg)', duration: 0.1, repeat: 2, yoyo: true }
                    );
                }
            }, 3000);
        }

        /* --- Nav active state on scroll --- */
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a[data-nav]');

        function updateNavActive() {
            let current = '';
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                if (scrollPos >= top && scrollPos < top + height) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === '#' + current) {
                    link.style.color = 'var(--c-bone)';
                } else {
                    link.style.color = '';
                }
            });
        }

        window.addEventListener('scroll', updateNavActive, { passive: true });

        /* --- Parallax effect on hero grid --- */
        const heroGrid = document.querySelector('.hero-grid-bg');
        if (heroGrid) {
            window.addEventListener('scroll', function() {
                const scrolled = window.scrollY;
                if (scrolled < window.innerHeight) {
                    heroGrid.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
                }
            }, { passive: true });
        }

        /* --- Random "system messages" in nav status --- */
        const navStatusText = document.querySelector('.nav-status-text');
        if (navStatusText) {
            const messages = [
                'SYS: ONLINE',
                'SCAN: ACTIVE',
                'NET: SECURE',
                'LD: MONITORING'
            ];
            let msgIndex = 0;
            setInterval(function() {
                msgIndex = (msgIndex + 1) % messages.length;
                navStatusText.style.opacity = '0';
                setTimeout(function() {
                    navStatusText.textContent = messages[msgIndex];
                    navStatusText.style.opacity = '1';
                }, 300);
            }, 4000);
        }

        /* --- Mission card hover scan effect --- */
        document.querySelectorAll('.mission-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                if (hasGSAP) {
                    const border = this.style;
                    gsap.fromTo(this,
                        { boxShadow: '0 0 0 rgba(139, 0, 0, 0)' },
                        { boxShadow: '0 0 30px rgba(139, 0, 0, 0.2)', duration: 0.3 }
                    );
                }
            });
            card.addEventListener('mouseleave', function() {
                if (hasGSAP) {
                    gsap.to(this, { boxShadow: '0 0 0 rgba(139, 0, 0, 0)', duration: 0.3 });
                }
            });
        });

        /* --- Keyboard easter egg: type "DOG" --- */
        let keySequence = '';
        document.addEventListener('keydown', function(e) {
            keySequence += e.key.toUpperCase();
            if (keySequence.length > 3) {
                keySequence = keySequence.slice(-3);
            }
            if (keySequence === 'DOG') {
                triggerDogMode();
                keySequence = '';
            }
        });

        function triggerDogMode() {
            const flash = document.createElement('div');
            flash.style.cssText = 'position:fixed;inset:0;background:rgba(139,0,0,0.15);z-index:9999;pointer-events:none;animation:dogFlash 0.5s ease-out forwards;';
            const style = document.createElement('style');
            style.textContent = '@keyframes dogFlash{0%{opacity:1}100%{opacity:0}}';
            document.head.appendChild(style);
            document.body.appendChild(flash);

            const msg = document.createElement('div');
            msg.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:10000;font-family:Cinzel,serif;font-size:48px;color:#9B111E;text-shadow:0 0 30px rgba(155,17,30,0.5);pointer-events:none;letter-spacing:0.1em;';
            msg.textContent = '⚑ GOOD DOG';
            document.body.appendChild(msg);

            if (hasGSAP) {
                gsap.fromTo(msg, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' });
                gsap.to(msg, { opacity: 0, scale: 1.2, duration: 0.5, delay: 1.5, ease: 'power2.in', onComplete: function() { msg.remove(); } });
                gsap.to(flash, { opacity: 0, duration: 0.5, delay: 1.5, onComplete: function() { flash.remove(); } });
            } else {
                setTimeout(() => { msg.remove(); flash.remove(); }, 2000);
            }
        }

        /* --- Refresh ScrollTrigger after images/fonts load --- */
        if (typeof ScrollTrigger !== 'undefined') {
            window.addEventListener('load', function() {
                ScrollTrigger.refresh();
            });
            // Also refresh after a delay for font loading
            setTimeout(function() {
                ScrollTrigger.refresh();
            }, 1000);
        }

        /* ============================================
           DOGMA 100 — Cultural Initiation System
           ============================================ */

        const dogmaStorageKey = 'lovedog_dogma_completed';

        // Load completed items from localStorage
        function loadDogmaState() {
            try {
                const saved = localStorage.getItem(dogmaStorageKey);
                return saved ? JSON.parse(saved) : {};
            } catch(e) {
                return {};
            }
        }

        // Save completed items to localStorage
        function saveDogmaState(state) {
            try {
                localStorage.setItem(dogmaStorageKey, JSON.stringify(state));
            } catch(e) {}
        }

        let dogmaState = loadDogmaState();

        // Categorize each item by its data-id prefix
        function getCategoryFromId(id) {
            if (id.startsWith('b')) return 'books';
            if (id.startsWith('m')) return 'music';
            if (id.startsWith('v')) return 'movies';
            if (id.startsWith('e')) return 'experiences';
            return null;
        }

        // Apply saved state to all items
        function applyDogmaState() {
            document.querySelectorAll('.dogma-item').forEach(item => {
                const id = item.getAttribute('data-id');
                if (dogmaState[id]) {
                    item.classList.add('completed');
                } else {
                    item.classList.remove('completed');
                }
            });
            updateDogmaProgress();
        }

        // Calculate and update all progress displays
        function updateDogmaProgress() {
            const categories = { books: 0, music: 0, movies: 0, experiences: 0 };
            const totals = { books: 0, music: 0, movies: 0, experiences: 0 };

            // Count completed and total per category
            document.querySelectorAll('.dogma-item').forEach(item => {
                const id = item.getAttribute('data-id');
                const cat = getCategoryFromId(id);
                if (cat) {
                    totals[cat]++;
                    if (dogmaState[id]) categories[cat]++;
                }
            });

            let grandTotal = 0;
            let grandAll = 0;

            // Update each category
            Object.keys(categories).forEach(cat => {
                const completed = categories[cat];
                const total = totals[cat];
                const pct = total > 0 ? (completed / total) * 100 : 0;
                grandTotal += completed;
                grandAll += total;

                // Update dashboard numbers
                const numEl = document.getElementById('dd-num-' + cat);
                if (numEl) numEl.textContent = completed;

                // Update dashboard fill bars
                const fillEl = document.getElementById('dd-fill-' + cat);
                if (fillEl) fillEl.style.width = pct + '%';

                // Update tab counts
                const tabEl = document.getElementById('tab-count-' + cat);
                if (tabEl) tabEl.textContent = completed + '/' + total;
            });

            // Update overall number
            const totalEl = document.getElementById('dd-total');
            if (totalEl) totalEl.textContent = grandTotal;

            // Update ring progress
            const ringEl = document.getElementById('dd-ring');
            if (ringEl) {
                const ringCircumference = 326.7; // 2 * PI * 52
                const ringPct = grandAll > 0 ? grandTotal / grandAll : 0;
                const offset = ringCircumference * (1 - ringPct);
                ringEl.style.strokeDashoffset = offset;
            }

            return { categories, totals, grandTotal, grandAll };
        }

        // Toggle item completion
        function toggleDogmaItem(item) {
            const id = item.getAttribute('data-id');
            if (dogmaState[id]) {
                delete dogmaState[id];
                item.classList.remove('completed');
            } else {
                dogmaState[id] = true;
                item.classList.add('completed');
                // Visual feedback
                if (hasGSAP) {
                    gsap.fromTo(item,
                        { backgroundColor: 'rgba(139, 0, 0, 0.2)' },
                        { backgroundColor: 'rgba(139, 0, 0, 0.05)', duration: 0.5 }
                    );
                }
            }
            saveDogmaState(dogmaState);
            updateDogmaProgress();
        }

        // Attach click handlers to all ritual items
        document.querySelectorAll('.dogma-item').forEach(item => {
            item.addEventListener('click', function() {
                toggleDogmaItem(this);
            });
        });

        // Tab switching
        document.querySelectorAll('.dogma-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');

                // Remove active from all tabs
                document.querySelectorAll('.dogma-tab').forEach(t => t.classList.remove('active'));
                // Add active to clicked tab
                this.classList.add('active');

                // Hide all panels
                document.querySelectorAll('.dogma-panel').forEach(p => p.classList.remove('active'));
                // Show target panel
                const targetPanel = document.getElementById('panel-' + targetTab);
                if (targetPanel) targetPanel.classList.add('active');

                // Refresh ScrollTrigger if available
                if (typeof ScrollTrigger !== 'undefined') {
                    setTimeout(function() { ScrollTrigger.refresh(); }, 100);
                }
            });
        });

        // Apply saved state on init
        applyDogmaState();

        /* --- Culture DNA Analysis --- */

        // Archetype definitions based on completion patterns
        const dogmaArchetypes = [
            {
                name: 'THE INDUSTRIAL ROMANTIC',
                cn: '工业浪漫主义者',
                test: function(stats) {
                    return stats.booksPct > 40 && stats.musicPct > 40;
                },
                traits: function(stats) {
                    return [
                        { name: 'ENGINEER', val: Math.round(35 + stats.moviesPct * 0.2) },
                        { name: 'ROMANTIC', val: Math.round(30 + stats.musicPct * 0.2) },
                        { name: 'REBEL', val: Math.round(20 + stats.experiencesPct * 0.15) },
                        { name: 'OBSERVER', val: Math.round(15 + stats.booksPct * 0.15) }
                    ];
                },
                recs: [
                    { glyph: '🎬', action: 'WATCH', name: '银翼杀手2049 / Blade Runner 2049' },
                    { glyph: '🎵', action: 'LISTEN', name: 'Nine Inch Nails — The Fragile' },
                    { glyph: '📚', action: 'READ', name: '神经漫游者 / Neuromancer' }
                ]
            },
            {
                name: 'THE GOTHIC ASCETIC',
                cn: '哥特苦行者',
                test: function(stats) {
                    return stats.moviesPct > 40 || stats.booksPct > 40;
                },
                traits: function(stats) {
                    return [
                        { name: 'DARKNESS', val: Math.round(40 + stats.moviesPct * 0.2) },
                        { name: 'INTELLECT', val: Math.round(30 + stats.booksPct * 0.2) },
                        { name: 'ISOLATION', val: Math.round(20 + stats.experiencesPct * 0.1) },
                        { name: 'SENSITIVITY', val: Math.round(10 + stats.musicPct * 0.15) }
                    ];
                },
                recs: [
                    { glyph: '🎬', action: 'WATCH', name: '圣鹿之死 / The Killing of a Sacred Deer' },
                    { glyph: '📚', action: 'READ', name: '道林·格雷的画像 / The Picture of Dorian Gray' },
                    { glyph: '🩸', action: 'DO', name: '收藏一个奇怪物件 / Collect a strange object' }
                ]
            },
            {
                name: 'THE NOCTURNAL CREATOR',
                cn: '夜行创造者',
                test: function(stats) {
                    return stats.musicPct > 30 || stats.experiencesPct > 30;
                },
                traits: function(stats) {
                    return [
                        { name: 'CREATIVITY', val: Math.round(35 + stats.experiencesPct * 0.2) },
                        { name: 'FREQUENCY', val: Math.round(30 + stats.musicPct * 0.2) },
                        { name: 'INTUITION', val: Math.round(20 + stats.moviesPct * 0.1) },
                        { name: 'DEFIANCE', val: Math.round(15 + stats.booksPct * 0.15) }
                    ];
                },
                recs: [
                    { glyph: '🎵', action: 'LISTEN', name: 'The Cure — Disintegration' },
                    { glyph: '🎨', action: 'DO', name: '制作一个短片 / Make a short film' },
                    { glyph: '🎬', action: 'WATCH', name: '穆赫兰道 / Mulholland Drive' }
                ]
            },
            {
                name: 'THE UNCLASSIFIED',
                cn: '无法归类者',
                test: function() { return true; },
                traits: function(stats) {
                    return [
                        { name: 'CURIOSITY', val: Math.round(25 + stats.grandPct * 0.15) },
                        { name: 'POTENTIAL', val: Math.round(30 + stats.grandPct * 0.1) },
                        { name: 'CHAOS', val: Math.round(20 + stats.experiencesPct * 0.1) },
                        { name: 'DEPTH', val: Math.round(25 + stats.booksPct * 0.1) }
                    ];
                },
                recs: [
                    { glyph: '📚', action: 'READ', name: '局外人 / The Stranger — Camus' },
                    { glyph: '🎵', action: 'LISTEN', name: 'Joy Division — Unknown Pleasures' },
                    { glyph: '🩸', action: 'DO', name: '凌晨三点独自走路听完整张专辑' }
                ]
            }
        ];

        function analyzeCultureDNA() {
            const progress = updateDogmaProgress();
            const stats = {
                booksPct: progress.totals.books > 0 ? (progress.categories.books / progress.totals.books) * 100 : 0,
                musicPct: progress.totals.music > 0 ? (progress.categories.music / progress.totals.music) * 100 : 0,
                moviesPct: progress.totals.movies > 0 ? (progress.categories.movies / progress.totals.movies) * 100 : 0,
                experiencesPct: progress.totals.experiences > 0 ? (progress.categories.experiences / progress.totals.experiences) * 100 : 0,
                grandPct: progress.grandAll > 0 ? (progress.grandTotal / progress.grandAll) * 100 : 0
            };

            // Find matching archetype
            let archetype = dogmaArchetypes[dogmaArchetypes.length - 1]; // default = unclassified
            for (let i = 0; i < dogmaArchetypes.length - 1; i++) {
                if (dogmaArchetypes[i].test(stats)) {
                    archetype = dogmaArchetypes[i];
                    break;
                }
            }

            const traits = archetype.traits(stats);

            // Populate result
            const resultEl = document.getElementById('dogma-dna-result');
            const archetypeNameEl = document.getElementById('ddr-archetype');
            const archetypeCnEl = document.getElementById('ddr-archetype-cn');
            const traitsEl = document.getElementById('ddr-traits');
            const recsEl = document.getElementById('ddr-recs');

            if (archetypeNameEl) archetypeNameEl.textContent = archetype.name;
            if (archetypeCnEl) archetypeCnEl.textContent = archetype.cn;

            // Build traits HTML
            if (traitsEl) {
                traitsEl.innerHTML = '';
                traits.forEach(function(trait) {
                    const traitEl = document.createElement('div');
                    traitEl.className = 'ddr-trait';
                    traitEl.innerHTML =
                        '<div class="ddr-trait-header">' +
                            '<span class="ddr-trait-name">' + trait.name + '</span>' +
                            '<span class="ddr-trait-val">' + trait.val + '%</span>' +
                        '</div>' +
                        '<div class="ddr-trait-bar"><div class="ddr-trait-fill" data-fill="' + trait.val + '"></div></div>';
                    traitsEl.appendChild(traitEl);
                });

                // Animate trait bars
                setTimeout(function() {
                    traitsEl.querySelectorAll('.ddr-trait-fill').forEach(function(fill) {
                        fill.style.width = fill.getAttribute('data-fill') + '%';
                    });
                }, 100);
            }

            // Build recommendations HTML
            if (recsEl) {
                recsEl.innerHTML = '';
                archetype.recs.forEach(function(rec) {
                    const recEl = document.createElement('div');
                    recEl.className = 'ddr-rec-item';
                    recEl.innerHTML =
                        '<span class="ddr-rec-glyph">' + rec.glyph + '</span>' +
                        '<div class="ddr-rec-text">' +
                            '<div class="ddr-rec-name">' + rec.name + '</div>' +
                            '<div class="ddr-rec-action">' + rec.action + ' →</div>' +
                        '</div>';
                    recsEl.appendChild(recEl);
                });
            }

            // Show result
            if (resultEl) {
                resultEl.classList.remove('hidden');
                if (hasGSAP) {
                    gsap.fromTo(resultEl,
                        { opacity: 0, y: 20 },
                        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
                    );
                }
                // Smooth scroll to result
                if (lenis) {
                    lenis.scrollTo(resultEl, { offset: -80 });
                } else {
                    resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }

            // Console easter egg
            console.log('%c🧬 CULTURE DNA ANALYZED', 'color: #39FF14; font-size: 14px; font-weight: bold;');
            console.log('%cArchetype: ' + archetype.name, 'color: #9B111E; font-size: 12px;');
            console.log('%cCompletion: ' + progress.grandTotal + '/' + progress.grandAll, 'color: #D8D2C4; font-size: 11px;');
        }

        // Attach analyze button handler
        const analyzeBtn = document.getElementById('dogma-analyze-btn');
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', analyzeCultureDNA);
        }

        /* --- Update section list for nav active state --- */
        // The sections variable was already defined above, but DOGMA is new
        // We need to make sure it's included. The updateNavActive function
        // queries all section[id] elements, so DOGMA is automatically included.

        console.log('%c⚑ LOVE DOG INTERNATIONAL', 'color: #9B111E; font-size: 20px; font-weight: bold; font-family: monospace;');
        console.log('%cThe world loves standard answers. We collect the wrong ones.', 'color: #D8D2C4; font-size: 12px; font-family: monospace;');
        console.log('%cHint: type "DOG" on your keyboard...', 'color: #39FF14; font-size: 11px; font-family: monospace;');
    }

})();
