/* ============================================
   LOVE DOG INTERNATIONAL
   Functional Module — Button wiring + Mock flows
   No dead buttons. No fake pages.
   ============================================ */

(function () {
    'use strict';

    var hasGSAP = typeof gsap !== 'undefined';

    /* ============================================
       GENERIC TERMINAL MODAL
       Used for: COMING SOON, Creature detail, Contract detail
       ============================================ */

    var modalOverlay = null;
    var modalContent = null;

    function ensureModal() {
        if (modalOverlay) return;

        modalOverlay = document.createElement('div');
        modalOverlay.id = 'func-modal-overlay';
        modalOverlay.style.cssText =
            'position:fixed;inset:0;background:rgba(5,5,5,0.92);z-index:9500;' +
            'display:none;align-items:center;justify-content:center;' +
            'backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);';

        modalContent = document.createElement('div');
        modalContent.id = 'func-modal-content';
        modalContent.style.cssText =
            'background:#0A0A0A;border:1px solid #4A0A12;max-width:560px;width:90%;' +
            'max-height:80vh;overflow-y:auto;padding:0;position:relative;' +
            'box-shadow:0 0 40px rgba(177,18,38,0.15);';

        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);

        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay) closeModal();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modalOverlay.style.display === 'flex') {
                closeModal();
            }
        });
    }

    function openModal(html) {
        ensureModal();
        modalContent.innerHTML = html;
        modalOverlay.style.display = 'flex';

        if (hasGSAP) {
            gsap.fromTo(modalContent,
                { opacity: 0, scale: 0.95, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power2.out' }
            );
        }

        document.body.style.overflow = 'hidden';

        // Wire close buttons inside modal
        var closeBtns = modalContent.querySelectorAll('[data-modal-close]');
        closeBtns.forEach(function (btn) {
            btn.addEventListener('click', closeModal);
        });
    }

    function closeModal() {
        if (!modalOverlay || modalOverlay.style.display === 'none') return;

        if (hasGSAP) {
            gsap.to(modalContent, {
                opacity: 0, scale: 0.95, y: 10, duration: 0.25, ease: 'power2.in',
                onComplete: function () {
                    modalOverlay.style.display = 'none';
                    modalContent.innerHTML = '';
                }
            });
        } else {
            modalOverlay.style.display = 'none';
            modalContent.innerHTML = '';
        }
        document.body.style.overflow = '';
    }

    /* ============================================
       MODAL STYLES — injected once
       ============================================ */
    function injectModalStyles() {
        if (document.getElementById('func-modal-styles')) return;
        var style = document.createElement('style');
        style.id = 'func-modal-styles';
        style.textContent = [
            '.fm-header { background:#0D0D0D; border-bottom:1px solid #4A0A12; padding:16px 20px; display:flex; justify-content:space-between; align-items:center; }',
            '.fm-header-tag { font-family:JetBrains Mono,monospace; font-size:10px; color:#B11226; letter-spacing:0.2em; text-transform:uppercase; }',
            '.fm-header-id { font-family:JetBrains Mono,monospace; font-size:10px; color:#888880; letter-spacing:0.15em; }',
            '.fm-close { background:none; border:1px solid #1A1A1A; color:#888880; width:28px; height:28px; cursor:pointer; font-size:16px; font-family:monospace; transition:all 0.2s; display:flex; align-items:center; justify-content:center; }',
            '.fm-close:hover { border-color:#B11226; color:#B11226; }',
            '.fm-body { padding:24px 20px; }',
            '.fm-title { font-family:Cinzel,serif; font-size:24px; color:#F2F2F0; margin:0 0 4px 0; letter-spacing:0.05em; }',
            '.fm-subtitle { font-family:Bebas Neue,sans-serif; font-size:14px; color:#888880; letter-spacing:0.15em; margin:0 0 20px 0; }',
            '.fm-section { margin-bottom:20px; }',
            '.fm-section-label { font-family:JetBrains Mono,monospace; font-size:10px; color:#B11226; letter-spacing:0.2em; text-transform:uppercase; margin-bottom:8px; }',
            '.fm-data-row { display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #1A1A1A; font-family:JetBrains Mono,monospace; font-size:12px; }',
            '.fm-data-key { color:#888880; }',
            '.fm-data-val { color:#F2F2F0; }',
            '.fm-data-val.blood { color:#B11226; }',
            '.fm-data-val.green { color:#39FF14; }',
            '.fm-desc { font-family:Inter,sans-serif; font-size:13px; color:#888880; line-height:1.6; }',
            '.fm-tags { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }',
            '.fm-tag { font-family:JetBrains Mono,monospace; font-size:10px; color:#F2F2F0; border:1px solid #4A0A12; padding:3px 8px; letter-spacing:0.1em; }',
            '.fm-actions { display:flex; gap:10px; padding:16px 20px; border-top:1px solid #1A1A1A; background:#0D0D0D; }',
            '.fm-btn { flex:1; padding:10px 16px; font-family:Bebas Neue,sans-serif; font-size:14px; letter-spacing:0.15em; cursor:pointer; transition:all 0.2s; text-align:center; }',
            '.fm-btn-primary { background:#B11226; color:#F2F2F0; border:1px solid #B11226; }',
            '.fm-btn-primary:hover { background:#6A0A16; border-color:#6A0A16; }',
            '.fm-btn-secondary { background:transparent; color:#888880; border:1px solid #333333; }',
            '.fm-btn-secondary:hover { color:#F2F2F0; border-color:#888880; }',
            '.fm-coming-soon { text-align:center; padding:40px 20px; }',
            '.fm-cs-glyph { font-size:48px; color:#B11226; margin-bottom:16px; }',
            '.fm-cs-title { font-family:Cinzel,serif; font-size:20px; color:#F2F2F0; margin-bottom:8px; letter-spacing:0.05em; }',
            '.fm-cs-sub { font-family:JetBrains Mono,monospace; font-size:12px; color:#888880; line-height:1.8; }',
            '.fm-cs-status { font-family:Bebas Neue,sans-serif; font-size:16px; color:#39FF14; letter-spacing:0.2em; margin-top:16px; }',
            '.fm-success { text-align:center; padding:30px 20px; }',
            '.fm-success-glyph { font-size:36px; color:#39FF14; margin-bottom:12px; }',
            '.fm-success-text { font-family:Cinzel,serif; font-size:18px; color:#F2F2F0; margin-bottom:6px; }',
            '.fm-success-sub { font-family:JetBrains Mono,monospace; font-size:11px; color:#888880; }',
            '.fm-portrait { width:64px; height:64px; border:1px solid #4A0A12; display:flex; align-items:center; justify-content:center; font-size:28px; margin-bottom:16px; }',
            '@media (max-width:600px) { .fm-actions { flex-direction:column; } }'
        ].join('\n');
        document.head.appendChild(style);
    }

    /* ============================================
       CREATURE DETAIL MODAL
       ============================================ */

    var creatureData = [
        {
            id: 'LD-039281', name: 'KEMA', glyph: '\u2698',
            species: 'Industrial Designer', origin: 'China',
            class: 'Mechanical Dreamer', threat: 'Creative',
            status: 'Searching', statusClass: 'searching',
            blood: '247',
            desc: '> CREATURE ORIGINATES FROM INDUSTRIAL DESIGN BACKGROUND. SPECIALIZES IN DARK-INDUSTRIAL AESTHETICS. MECHANICAL SYSTEMS AND BRUTALIST FORM LANGUAGE. CURRENTLY SEEKING COLLABORATION.',
            abilities: ['Blender', 'Rhino', 'Keyshot', 'Fusion 360', '\u9ed1\u6697\u7f8e\u5b66'],
            contracts: 12, artifacts: 47, observers: 89
        },
        {
            id: 'LD-071604', name: 'NOCTURNE', glyph: '\uD83E\uDD87',
            species: 'Sound Architect', origin: 'Germany',
            class: 'Night Producer', threat: 'Volatile',
            status: 'On Mission', statusClass: 'active',
            blood: '1,892',
            desc: '> CREATURE CONSTRUCTS SONIC ENVIRONMENTS. DARKWAVE / INDUSTRIAL / AMBIENT. ACTIVE FROM 22:00-04:00. CURRENTLY ASSIGNED TO MISSION 00882. SOUND DESIGN FOR FUTURISTIC STREETWEAR CAMPAIGN.',
            abilities: ['Ableton', 'Max/MSP', 'Modular Synth', 'Sound Design', 'Goth Darkwave'],
            contracts: 34, artifacts: 128, observers: 412
        },
        {
            id: 'LD-020557', name: 'VOID-7', glyph: '\uD83E\uDDEC',
            species: 'AI Whisperer', origin: 'Unknown',
            class: 'Digital Alchemist', threat: 'Extreme',
            status: 'Dormant', statusClass: 'dormant',
            blood: '5,104',
            desc: '> CREATURE ORIGIN UNKNOWN. SUSPECTED AI-HYBRID. SPECIALIZES IN GENERATIVE ART, NEURAL STYLE TRANSFER, AND PROMPT ENGINEERING. LAST ACTIVITY: 47 DAYS AGO. THREAT LEVEL: EXTREME. PROCEED WITH CAUTION.',
            abilities: ['Stable Diffusion', 'Midjourney', 'Python', 'ComfyUI', 'LoRA Training'],
            contracts: 8, artifacts: 203, observers: 1024
        },
        {
            id: 'LD-054830', name: 'SCARLET', glyph: '\uD83E\uDE78',
            species: 'Visual Predator', origin: 'Japan',
            class: 'Blood Artist', threat: 'Creative',
            status: 'Searching', statusClass: 'searching',
            blood: '893',
            desc: '> CREATURE HUNTS VISUAL SIGNALS. PHOTOGRAPHY / COLLAGE / VISUAL IDENTITY. SPECIALIZES IN BLOOD AESTHETICS AND GOTHIC IMAGERY. SEEKING COLLABORATION FOR ALBUM COVER SERIES.',
            abilities: ['Photography', 'Photoshop', 'Collage', 'Visual Identity', '\u8840\u6db2\u7f8e\u5b66'],
            contracts: 19, artifacts: 76, observers: 234
        }
    ];

    function openCreatureDetail(creatureId) {
        var c = creatureData.find(function (d) { return d.id === creatureId; });
        if (!c) return;

        var statusColor = c.statusClass === 'searching' ? 'green' : (c.statusClass === 'active' ? 'blood' : '');

        var html =
            '<div class="fm-header">' +
                '<span class="fm-header-tag">CREATURE FILE</span>' +
                '<span class="fm-header-id">' + c.id + '</span>' +
                '<button class="fm-close" data-modal-close>\u00d7</button>' +
            '</div>' +
            '<div class="fm-body">' +
                '<div class="fm-portrait">' + c.glyph + '</div>' +
                '<h2 class="fm-title">' + c.name + '</h2>' +
                '<p class="fm-subtitle">' + c.species + ' / ' + c.origin + '</p>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> FILE DATA</div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">CREATURE ID</span><span class="fm-data-val">' + c.id + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">SPECIES</span><span class="fm-data-val">' + c.species + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">ORIGIN</span><span class="fm-data-val">' + c.origin + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">CLASS</span><span class="fm-data-val blood">' + c.class + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">THREAT LEVEL</span><span class="fm-data-val blood">' + c.threat + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">STATUS</span><span class="fm-data-val ' + statusColor + '">' + c.status.toUpperCase() + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">BLOOD ACCEPTED</span><span class="fm-data-val">' + c.blood + '</span></div>' +
                '</div>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> ACTIVITY LOG</div>' +
                    '<p class="fm-desc">' + c.desc + '</p>' +
                '</div>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> ABILITIES</div>' +
                    '<div class="fm-tags">' +
                        c.abilities.map(function (a) { return '<span class="fm-tag">' + a + '</span>'; }).join('') +
                    '</div>' +
                '</div>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> STATISTICS</div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">CONTRACTS COMPLETED</span><span class="fm-data-val">' + c.contracts + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">ARTIFACTS</span><span class="fm-data-val">' + c.artifacts + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">OBSERVERS</span><span class="fm-data-val">' + c.observers + '</span></div>' +
                '</div>' +
            '</div>' +
            '<div class="fm-actions">' +
                '<button class="fm-btn fm-btn-primary" id="fm-blood-accept">BLOOD ACCEPT \u2192</button>' +
                '<button class="fm-btn fm-btn-secondary" data-modal-close>CLOSE FILE</button>' +
            '</div>';

        openModal(html);

        // Wire blood accept
        var bloodBtn = document.getElementById('fm-blood-accept');
        if (bloodBtn) {
            bloodBtn.addEventListener('click', function () {
                bloodBtn.textContent = 'BLOOD ACCEPTED \u2713';
                bloodBtn.style.background = '#1E7D0A';
                bloodBtn.style.borderColor = '#1E7D0A';
                setTimeout(function () {
                    bloodBtn.textContent = 'BLOOD ACCEPT \u2192';
                    bloodBtn.style.background = '';
                    bloodBtn.style.borderColor = '';
                }, 2500);
            });
        }
    }

    /* ============================================
       CONTRACT DETAIL + ACCEPTANCE FLOW
       ============================================ */

    var contractStorageKey = 'lovedog_contracts';

    function loadContracts() {
        try {
            var s = localStorage.getItem(contractStorageKey);
            return s ? JSON.parse(s) : {};
        } catch (e) { return {}; }
    }

    function saveContracts(data) {
        try { localStorage.setItem(contractStorageKey, JSON.stringify(data)); } catch (e) {}
    }

    function openContractDetail(missionId, title, titleEn, danger, reward, skills, patron, status) {
        var contracts = loadContracts();
        var alreadyAccepted = contracts[missionId];

        var html =
            '<div class="fm-header">' +
                '<span class="fm-header-tag">CONTRACT FILE</span>' +
                '<span class="fm-header-id">' + missionId + '</span>' +
                '<button class="fm-close" data-modal-close>\u00d7</button>' +
            '</div>' +
            '<div class="fm-body">' +
                '<h2 class="fm-title">' + title + '</h2>' +
                '<p class="fm-subtitle">' + titleEn + '</p>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> CONTRACT DATA</div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">MISSION ID</span><span class="fm-data-val">' + missionId + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">STATUS</span><span class="fm-data-val ' + (status === 'URGENT' ? 'blood' : '') + '">' + status + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">DANGER LEVEL</span><span class="fm-data-val blood">' + danger + '/5</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">REWARD</span><span class="fm-data-val">' + reward + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">PATRON</span><span class="fm-data-val">' + patron + '</span></div>' +
                '</div>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> REQUIRED SKILLS</div>' +
                    '<div class="fm-tags">' +
                        skills.map(function (s) { return '<span class="fm-tag">' + s + '</span>'; }).join('') +
                    '</div>' +
                '</div>' +
                (alreadyAccepted ?
                    '<div class="fm-section">' +
                        '<div class="fm-section-label">> CONTRACT STATUS</div>' +
                        '<p class="fm-desc" style="color:#39FF14;">> CONTRACT ACCEPTED ON ' + alreadyAccepted.date + '</p>' +
                    '</div>' : ''
                ) +
            '</div>' +
            '<div class="fm-actions">' +
                (alreadyAccepted ?
                    '<button class="fm-btn fm-btn-secondary" data-modal-close>CONTRACT ACCEPTED \u2713</button>' :
                    '<button class="fm-btn fm-btn-primary" id="fm-accept-contract">ACCEPT CONTRACT \u2192</button>'
                ) +
                '<button class="fm-btn fm-btn-secondary" data-modal-close>CLOSE</button>' +
            '</div>';

        openModal(html);

        var acceptBtn = document.getElementById('fm-accept-contract');
        if (acceptBtn) {
            acceptBtn.addEventListener('click', function () {
                var contracts = loadContracts();
                var now = new Date();
                var dateStr = now.getFullYear() + '.' + String(now.getMonth() + 1).padStart(2, '0') + '.' + String(now.getDate()).padStart(2, '0');
                contracts[missionId] = { date: dateStr, title: title };
                saveContracts(contracts);

                // Show success
                modalContent.innerHTML =
                    '<div class="fm-success">' +
                        '<div class="fm-success-glyph">\u2713</div>' +
                        '<div class="fm-success-text">CONTRACT ACCEPTED</div>' +
                        '<div class="fm-success-sub">> ' + missionId + ' // LOGGED TO ARCHIVE</div>' +
                        '<div class="fm-success-sub">> PATRON NOTIFIED // ' + patron + '</div>' +
                        '<div class="fm-success-sub" style="color:#39FF14;margin-top:12px;">> STATUS: ACTIVE</div>' +
                    '</div>' +
                    '<div class="fm-actions">' +
                        '<button class="fm-btn fm-btn-secondary" data-modal-close>CLOSE</button>' +
                    '</div>';

                // Re-wire close
                modalContent.querySelectorAll('[data-modal-close]').forEach(function (btn) {
                    btn.addEventListener('click', closeModal);
                });

                // Update the card button on the page
                var cardBtn = document.querySelector('[data-mission="' + missionId + '"]');
                if (cardBtn) {
                    cardBtn.textContent = 'ACCEPTED \u2713';
                    cardBtn.style.color = '#39FF14';
                    cardBtn.style.borderColor = '#1E7D0A';
                    cardBtn.style.cursor = 'default';
                }
            });
        }
    }

    /* ============================================
       COMING SOON MODAL
       ============================================ */
    function openComingSoon(featureName, description) {
        var html =
            '<div class="fm-header">' +
                '<span class="fm-header-tag">SYSTEM NOTICE</span>' +
                '<span class="fm-header-id">LD-OS v7.92</span>' +
                '<button class="fm-close" data-modal-close>\u00d7</button>' +
            '</div>' +
            '<div class="fm-coming-soon">' +
                '<div class="fm-cs-glyph">\u26a0</div>' +
                '<div class="fm-cs-title">' + featureName + '</div>' +
                '<div class="fm-cs-sub">' + description + '</div>' +
                '<div class="fm-cs-status">> STATUS: COMING SOON</div>' +
                '<div class="fm-cs-sub" style="margin-top:8px;">> MODULE UNDER DEVELOPMENT</div>' +
            '</div>' +
            '<div class="fm-actions">' +
                '<button class="fm-btn fm-btn-secondary" data-modal-close>ACKNOWLEDGE</button>' +
            '</div>';

        openModal(html);
    }

    /* ============================================
       SPECIES CLASSIFICATION DETAIL
       ============================================ */
    var speciesData = {
        'THE BLOOD ARTIST': {
            cn: '\u8840\u6db2\u827a\u672f\u5bb6', glyph: '\uD83E\uDE78',
            desc: '> VISUAL PREDATORS. THEY HUNT WITH COLOR, COMPOSITION, AND SHOCK. SPECIALIZE IN PAINTING, PHOTOGRAPHY, AND VISUAL IDENTITY SYSTEMS.',
            abilities: ['Painting', 'Photography', 'Visual Identity', 'Collage', 'Blood Aesthetics'],
            count: 8421
        },
        'THE MACHINE WITCH': {
            cn: '\u673a\u68b0\u5973\u5deb', glyph: '\u2698',
            desc: '> HARDWARE ALCHEMISTS. THEY BREATHE LIFE INTO METAL AND CIRCUITRY. ROBOTICS, KINETIC SCULPTURE, AND MECHANICAL SYSTEMS ARE THEIR DOMAIN.',
            abilities: ['Hardware', 'Robotics', 'Engineering', 'Kinetic Art', '3D Printing'],
            count: 3204
        },
        'THE NIGHT PRODUCER': {
            cn: '\u591c\u884c\u5236\u9020\u8005', glyph: '\uD83E\uDD87',
            desc: '> SONIC ARCHITECTS. THEY BUILD WORLDS FROM SOUND. ACTIVE FROM DUSK TO DAWN. MUSIC PRODUCTION, SOUND DESIGN, AND AUDIOVISUAL PERFORMANCE.',
            abilities: ['Music Production', 'Sound Design', 'Video', 'DJ', 'Darkwave'],
            count: 11587
        },
        'THE DIGITAL ALCHEMIST': {
            cn: '\u6570\u5b57\u7091\u91d1\u672f\u58eb', glyph: '\uD83E\uDDEC',
            desc: '> CODE SHAMANS. THEY SUMMON ENTITIES FROM NEURAL NETWORKS. AI ART, GENERATIVE SYSTEMS, AND CREATIVE CODING ARE THEIR RITUALS.',
            abilities: ['AI Art', 'Creative Code', 'Generative Systems', 'Python', 'Shaders'],
            count: 6432
        },
        'THE STORY NECROMANCER': {
            cn: '\u6545\u4e8b\u4ea1\u7075\u6cd5\u5e08', glyph: '\uD83D\uDD6C',
            desc: '> NARRATIVE RESURRECTORS. THEY RAISE DEAD WORLDS FROM THE GRAVE OF IMAGINATION. FILM, FICTION, AND WORLDBUILDING ARE THEIR CRAFT.',
            abilities: ['Film', 'Fiction', 'Worldbuilding', 'Narrative Design', 'Lore'],
            count: 18647
        }
    };

    function openSpeciesDetail(className) {
        var s = speciesData[className];
        if (!s) return;

        var html =
            '<div class="fm-header">' +
                '<span class="fm-header-tag">SPECIES CLASSIFICATION</span>' +
                '<span class="fm-header-id">CLASS FILE</span>' +
                '<button class="fm-close" data-modal-close>\u00d7</button>' +
            '</div>' +
            '<div class="fm-body">' +
                '<div class="fm-portrait">' + s.glyph + '</div>' +
                '<h2 class="fm-title">' + className + '</h2>' +
                '<p class="fm-subtitle">' + s.cn + '</p>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> CLASS PROFILE</div>' +
                    '<p class="fm-desc">' + s.desc + '</p>' +
                '</div>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> TRAITS</div>' +
                    '<div class="fm-tags">' +
                        s.abilities.map(function (a) { return '<span class="fm-tag">' + a + '</span>'; }).join('') +
                    '</div>' +
                '</div>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> POPULATION</div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">REGISTERED CREATURES</span><span class="fm-data-val">' + s.count.toLocaleString() + '</span></div>' +
                '</div>' +
            '</div>' +
            '<div class="fm-actions">' +
                '<button class="fm-btn fm-btn-secondary" data-modal-close>CLOSE</button>' +
            '</div>';

        openModal(html);
    }

    /* ============================================
       CREATURE REGISTRATION
       ============================================ */
    function openRegistration() {
        // Check if user already has a soul scan
        var soulData = null;
        try {
            var raw = localStorage.getItem('lovedog_soul_scan');
            if (raw) soulData = JSON.parse(raw);
        } catch (e) {}

        if (!soulData || !soulData.card) {
            var html =
                '<div class="fm-header">' +
                    '<span class="fm-header-tag">CREATURE REGISTRATION</span>' +
                    '<span class="fm-header-id">REQUIREMENT CHECK</span>' +
                    '<button class="fm-close" data-modal-close>\u00d7</button>' +
                '</div>' +
                '<div class="fm-coming-soon">' +
                    '<div class="fm-cs-glyph">\u26a0</div>' +
                    '<div class="fm-cs-title">REGISTRATION LOCKED</div>' +
                    '<div class="fm-cs-sub">> SOUL SCAN REQUIRED BEFORE REGISTRATION</div>' +
                    '<div class="fm-cs-sub">> COMPLETE SOUL_SCANNER.exe TO GENERATE CREATURE ID</div>' +
                    '<div class="fm-cs-sub" style="margin-top:16px;">> PROTOCOL: SCAN \u2192 ARCHIVE \u2192 REGISTER</div>' +
                '</div>' +
                '<div class="fm-actions">' +
                    '<button class="fm-btn fm-btn-primary" id="fm-goto-soul">GO TO SOUL SCANNER \u2192</button>' +
                    '<button class="fm-btn fm-btn-secondary" data-modal-close>CLOSE</button>' +
                '</div>';

            openModal(html);

            var gotoBtn = document.getElementById('fm-goto-soul');
            if (gotoBtn) {
                gotoBtn.addEventListener('click', function () {
                    closeModal();
                    var soulSection = document.getElementById('soul');
                    if (soulSection) {
                        soulSection.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            }
            return;
        }

        // User has soul scan — show registration
        var card = soulData.card;
        var regKey = 'lovedog_creature_registered';
        var existing = null;
        try { existing = JSON.parse(localStorage.getItem(regKey) || 'null'); } catch (e) {}

        if (existing) {
            var html2 =
                '<div class="fm-header">' +
                    '<span class="fm-header-tag">CREATURE REGISTRATION</span>' +
                    '<span class="fm-header-id">ALREADY REGISTERED</span>' +
                    '<button class="fm-close" data-modal-close>\u00d7</button>' +
                '</div>' +
                '<div class="fm-success">' +
                    '<div class="fm-success-glyph">\u2713</div>' +
                    '<div class="fm-success-text">CREATURE ACTIVE</div>' +
                    '<div class="fm-success-sub">> ID: ' + existing.creatureId + '</div>' +
                    '<div class="fm-success-sub">> ARCHETYPE: ' + existing.archetype + '</div>' +
                    '<div class="fm-success-sub">> REGISTERED: ' + existing.date + '</div>' +
                    '<div class="fm-success-sub" style="color:#39FF14;margin-top:12px;">> STATUS: ONLINE</div>' +
                '</div>' +
                '<div class="fm-actions">' +
                    '<button class="fm-btn fm-btn-secondary" data-modal-close>CLOSE</button>' +
                '</div>';
            openModal(html2);
            return;
        }

        var now = new Date();
        var dateStr = now.getFullYear() + '.' + String(now.getMonth() + 1).padStart(2, '0') + '.' + String(now.getDate()).padStart(2, '0');

        var html3 =
            '<div class="fm-header">' +
                '<span class="fm-header-tag">CREATURE REGISTRATION</span>' +
                '<span class="fm-header-id">CONFIRMATION REQUIRED</span>' +
                '<button class="fm-close" data-modal-close>\u00d7</button>' +
            '</div>' +
            '<div class="fm-body">' +
                '<div class="fm-portrait">\u26a0</div>' +
                '<h2 class="fm-title">REGISTER CREATURE</h2>' +
                '<p class="fm-subtitle">Confirm your archive data</p>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> EXTRACTED FROM SOUL SCAN</div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">CREATURE ID</span><span class="fm-data-val">' + card.creatureId + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">ARCHETYPE</span><span class="fm-data-val blood">' + card.archetype.name + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">ARCHETYPE CN</span><span class="fm-data-val">' + card.archetype.nameCn + '</span></div>' +
                    '<div class="fm-data-row"><span class="fm-data-key">SCAN DATE</span><span class="fm-data-val">' + dateStr + '</span></div>' +
                '</div>' +
                '<div class="fm-section">' +
                    '<div class="fm-section-label">> REGISTRATION PROTOCOL</div>' +
                    '<p class="fm-desc">> REGISTRATION IS PERMANENT. YOUR CREATURE ID WILL BE LOGGED IN THE LD.INTL ARCHIVE. THIS ACTION CANNOT BE UNDONE.</p>' +
                '</div>' +
            '</div>' +
            '<div class="fm-actions">' +
                '<button class="fm-btn fm-btn-primary" id="fm-confirm-register">CONFIRM REGISTRATION \u2192</button>' +
                '<button class="fm-btn fm-btn-secondary" data-modal-close>CANCEL</button>' +
            '</div>';

        openModal(html3);

        var confirmBtn = document.getElementById('fm-confirm-register');
        if (confirmBtn) {
            confirmBtn.addEventListener('click', function () {
                var reg = {
                    creatureId: card.creatureId,
                    archetype: card.archetype.name,
                    date: dateStr
                };
                try { localStorage.setItem(regKey, JSON.stringify(reg)); } catch (e) {}

                modalContent.innerHTML =
                    '<div class="fm-success">' +
                        '<div class="fm-success-glyph">\u2713</div>' +
                        '<div class="fm-success-text">CREATURE REGISTERED</div>' +
                        '<div class="fm-success-sub">> ID: ' + card.creatureId + '</div>' +
                        '<div class="fm-success-sub">> ARCHETYPE: ' + card.archetype.name + '</div>' +
                        '<div class="fm-success-sub">> ARCHIVE: PERMANENTLY LOGGED</div>' +
                        '<div class="fm-success-sub" style="color:#39FF14;margin-top:12px;">> STATUS: ONLINE</div>' +
                    '</div>' +
                    '<div class="fm-actions">' +
                        '<button class="fm-btn fm-btn-secondary" data-modal-close>CLOSE</button>' +
                    '</div>';

                modalContent.querySelectorAll('[data-modal-close]').forEach(function (btn) {
                    btn.addEventListener('click', closeModal);
                });
            });
        }
    }

    /* ============================================
       WIRE ALL BUTTONS
       ============================================ */

    function wireButtons() {
        injectModalStyles();

        // 1. Creature "OBSERVE" buttons
        var creatureCards = document.querySelectorAll('[data-creature]');
        creatureCards.forEach(function (card, idx) {
            var btn = card.querySelector('.cc-btn');
            if (btn) {
                btn.addEventListener('click', function () {
                    var c = creatureData[idx];
                    if (c) openCreatureDetail(c.id);
                });
            }
        });

        // 2. Contract "ACCEPT CONTRACT" buttons
        var missionCards = document.querySelectorAll('.mission-card');
        missionCards.forEach(function (card) {
            var btn = card.querySelector('.mission-btn');
            if (!btn) return;

            var missionId = card.querySelector('.mission-id');
            var title = card.querySelector('.mission-title');
            var titleEn = card.querySelector('.mission-title-en');
            var dangerStars = card.querySelector('.mm-stars');
            var reward = card.querySelector('.mm-reward');
            var patron = card.querySelector('.mission-patron');
            var status = card.querySelector('.mission-status');

            var missionIdText = missionId ? missionId.textContent.trim() : 'UNKNOWN';
            var titleText = title ? title.textContent.trim() : 'Unknown Mission';
            var titleEnText = titleEn ? titleEn.textContent.trim() : '';
            var dangerText = dangerStars ? (dangerStars.textContent.match(/\u2605/g) || []).length.toString() : '0';
            var rewardText = reward ? reward.textContent.trim() : 'N/A';
            var patronText = patron ? patron.textContent.replace('PATRON: ', '').trim() : 'Unknown';
            var statusText = status ? status.textContent.trim() : 'OPEN';

            var skillTags = card.querySelectorAll('.req-tag');
            var skills = [];
            skillTags.forEach(function (t) { skills.push(t.textContent.trim()); });

            // Check if already accepted
            var contracts = loadContracts();
            if (contracts[missionIdText]) {
                btn.textContent = 'ACCEPTED \u2713';
                btn.style.color = '#39FF14';
                btn.style.borderColor = '#1E7D0A';
                btn.style.cursor = 'pointer';
            }
            btn.setAttribute('data-mission', missionIdText);
            btn.addEventListener('click', function () {
                openContractDetail(missionIdText, titleText, titleEnText, dangerText, rewardText, skills, patronText, statusText);
            });
        });

        // 3. "SACRIFICE ARTIFACT" button (DNA section)
        var dnaBtn = document.querySelector('.dna-btn');
        if (dnaBtn) {
            dnaBtn.addEventListener('click', function () {
                openComingSoon('ARTIFACT SACRIFICE', '> UPLOAD SYSTEM UNDER CONSTRUCTION\n> CREATURES WILL BE ABLE TO SACRIFICE ARTIFACTS\n> FOR NEURAL ANALYSIS AND ARCHIVE INTEGRATION');
            });
        }

        // 4. Artifact Room "OBSERVE" button
        var arBtn = document.querySelector('.ar-observe-btn');
        if (arBtn) {
            arBtn.addEventListener('click', function () {
                openCreatureDetail('LD-039281');
            });
        }

        // 5. Species Classification cards
        var classCards = document.querySelectorAll('.class-card');
        classCards.forEach(function (card) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function () {
                var nameEl = card.querySelector('.class-card-name');
                if (nameEl) openSpeciesDetail(nameEl.textContent.trim());
            });
        });

        // 6. Kennel channels
        var kennelChannels = document.querySelectorAll('.kennel-channel');
        var kennelNames = ['GRAVEYARD', 'LABORATORY', 'STAGE', 'BLACK MARKET'];
        var kennelDescs = [
            '> BURIAL PROTOCOL FOR FAILED WORKS\n> CREATURES DEPOSIT ABANDONED PROJECTS\n> ARCHIVE OF CREATIVE FAILURES',
            '> EXPERIMENTAL IDEAS IN DEVELOPMENT\n> UNFINISHED PROTOTYPES AND CONCEPTS\n> OPEN COLLABORATION NODE',
            '> LIVE BROADCAST CHANNEL\n> AUDIO / VIDEO PERFORMANCE STREAMS\n> SCHEDULED AND IMPROMPTU SESSIONS',
            '> TRADE NODE FOR ASSETS\n> MODELS / SOUNDS / MATERIALS / SCRIPTS\n> OPENS AT MIDNIGHT'
        ];
        kennelChannels.forEach(function (ch, idx) {
            ch.style.cursor = 'pointer';
            ch.addEventListener('click', function () {
                openComingSoon(kennelNames[idx] || 'CHANNEL', kennelDescs[idx] || '> CHANNEL UNDER CONSTRUCTION');
            });
        });

        // 7. Footer social links
        var footerLinks = document.querySelectorAll('.footer-col .fc-links a[href="#"]');
        var linkNames = ['TELEGRAM', 'DISCORD', 'SIGNAL'];
        footerLinks.forEach(function (link, idx) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                openComingSoon(linkNames[idx] || 'EXTERNAL NODE', '> EXTERNAL NETWORK NODE UNDER CONSTRUCTION\n> SECURE CHANNEL ESTABLISHMENT IN PROGRESS\n> CHECK BACK FOR UPDATES');
            });
        });

        // 8. Add "REGISTER" button to nav
        var navStatus = document.querySelector('.nav-status');
        if (navStatus && !document.getElementById('nav-register-btn')) {
            var regBtn = document.createElement('button');
            regBtn.id = 'nav-register-btn';
            regBtn.style.cssText =
                'background:transparent;border:1px solid #4A0A12;color:#B11226;' +
                'font-family:Bebas Neue,sans-serif;font-size:11px;letter-spacing:0.15em;' +
                'padding:4px 10px;cursor:pointer;transition:all 0.2s;margin-left:12px;';
            regBtn.textContent = 'REGISTER';

            // Check if already registered
            try {
                var existing = JSON.parse(localStorage.getItem('lovedog_creature_registered') || 'null');
                if (existing) {
                    regBtn.textContent = 'LD-' + existing.creatureId.replace('LD-', '');
                    regBtn.style.color = '#39FF14';
                    regBtn.style.borderColor = '#1E7D0A';
                }
            } catch (e) {}

            regBtn.addEventListener('mouseenter', function () {
                if (regBtn.style.color !== 'rgb(57, 255, 20)') {
                    regBtn.style.background = '#B11226';
                    regBtn.style.color = '#F2F2F0';
                }
            });
            regBtn.addEventListener('mouseleave', function () {
                if (regBtn.style.color !== 'rgb(57, 255, 20)') {
                    regBtn.style.background = 'transparent';
                    regBtn.style.color = '#B11226';
                }
            });
            regBtn.addEventListener('click', openRegistration);

            navStatus.appendChild(regBtn);
        }

        // 9. Hero "REGISTER" button
        var heroRegBtn = document.getElementById('hero-register-btn');
        if (heroRegBtn) {
            heroRegBtn.addEventListener('click', openRegistration);
        }

        console.log('%c\u25a3 FUNCTIONAL MODULE — ALL BUTTONS WIRED', 'color: #39FF14; font-size: 11px; font-family: monospace;');
    }

    /* ============================================
       INIT — Wait for main site to be visible
       ============================================ */
    function init() {
        var checkVisible = setInterval(function () {
            var mainSite = document.getElementById('main-site');
            if (mainSite && !mainSite.classList.contains('hidden')) {
                clearInterval(checkVisible);
                wireButtons();
            }
        }, 200);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
