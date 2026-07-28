/* ============================================
   LOVE DOG INTERNATIONAL — Gothic Underground Terminal
   Digital Corruption Effects — 10% accent on 90% stable UI
   Black + Blood Red + Bone White + Acid Green
   ============================================ */

(function () {
    'use strict';

    /* ============================================
       1. SUBTLE GLITCH — Text corruption on hover
       Only affects [data-glitch] elements, rare & brief
       ============================================ */
    function initSubtleGlitch() {
        var glitchElements = document.querySelectorAll('[data-glitch]');
        if (!glitchElements.length) return;

        var glitchChars = '░▒▓█▀▄■□◆◇│║╣╗╔╚╝▲▼01';
        var originalTexts = [];

        glitchElements.forEach(function(el, i) {
            originalTexts[i] = el.getAttribute('data-glitch') || el.textContent;
        });

        function randomGlitch() {
            var idx = Math.floor(Math.random() * glitchElements.length);
            var el = glitchElements[idx];
            var original = originalTexts[idx];
            if (!el || !original) return;

            var lines = el.querySelectorAll('.hero-title-line');
            if (!lines.length) return;

            var targetLine = lines[Math.floor(Math.random() * lines.length)];
            var targetText = targetLine.textContent;
            var corrupted = '';
            for (var i = 0; i < targetText.length; i++) {
                if (Math.random() > 0.85) {
                    corrupted += glitchChars[Math.floor(Math.random() * glitchChars.length)];
                } else {
                    corrupted += targetText[i];
                }
            }
            targetLine.textContent = corrupted;
            targetLine.style.color = '#B11226';

            setTimeout(function() {
                targetLine.textContent = targetText;
                targetLine.style.color = '';
            }, 80);
        }

        setInterval(function() {
            if (Math.random() > 0.6) {
                randomGlitch();
            }
        }, 8000 + Math.random() * 7000);
    }

    /* ============================================
       2. DATA GHOSTS — Rare terminal messages
       Appears once every 20-30 seconds, very brief
       ============================================ */
    function initDataGhosts() {
        var messages = [
            '> SIGNAL RECOVERED',
            '> NODE 07 ACTIVE',
            '> CREATURE DETECTED',
            '> ARCHIVE SYNCED',
            '> DATA INTEGRITY: 63%',
            '> SCANNING...',
            '> MEMORY OK',
            '> DATABASE CONNECTED',
            '> LD-OS RUNNING',
            '> WARNING: SIGNAL DEGRADED'
        ];

        function createGhost() {
            if (document.hidden) return;

            var ghost = document.createElement('div');
            ghost.style.cssText = 'position:fixed;bottom:20px;left:20px;font-family:JetBrains Mono,monospace;font-size:10px;color:#333333;letter-spacing:0.15em;z-index:8500;pointer-events:none;opacity:0;transition:opacity 1s ease;text-transform:uppercase;';
            ghost.textContent = messages[Math.floor(Math.random() * messages.length)];
            document.body.appendChild(ghost);

            requestAnimationFrame(function() {
                ghost.style.opacity = '0.5';
            });

            setTimeout(function() {
                ghost.style.opacity = '0';
                setTimeout(function() {
                    ghost.remove();
                }, 1000);
            }, 2500);
        }

        setInterval(function() {
            if (Math.random() > 0.5) {
                createGhost();
            }
        }, 18000 + Math.random() * 12000);
    }

    /* ============================================
       3. CORRUPTED FRAME — Subtle border flicker
       On hover, card borders shift to blood red briefly
       ============================================ */
    function initCorruptedFrame() {
        var cards = document.querySelectorAll('.creature-card, .mission-card, .class-card, .kennel-channel');

        cards.forEach(function(card) {
            card.addEventListener('mouseenter', function() {
                if (Math.random() > 0.7) {
                    this.style.borderColor = '#B11226';
                    var self = this;
                    setTimeout(function() {
                        self.style.borderColor = '';
                    }, 200);
                }
            });
        });
    }

    /* ============================================
       4. SCAN LINE EFFECT — On card hover
       A brief scan line passes over hovered cards
       ============================================ */
    function initScanLine() {
        var cards = document.querySelectorAll('.creature-card, .mission-card');

        cards.forEach(function(card) {
            card.addEventListener('mouseenter', function() {
                var scan = document.createElement('div');
                scan.style.cssText = 'position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#B11226,transparent);opacity:0;pointer-events:none;transition:top 0.6s ease,opacity 0.3s ease;z-index:5;';
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(scan);

                requestAnimationFrame(function() {
                    scan.style.opacity = '0.4';
                    scan.style.top = '100%';
                });

                var self = this;
                setTimeout(function() {
                    scan.remove();
                }, 600);
            });
        });
    }

    /* ============================================
       5. INIT — Only after main site is visible
       ============================================ */
    function init() {
        var checkVisible = setInterval(function() {
            var mainSite = document.getElementById('main-site');
            if (mainSite && !mainSite.classList.contains('hidden')) {
                clearInterval(checkVisible);
                initSubtleGlitch();
                initDataGhosts();
                initCorruptedFrame();
                initScanLine();
            }
        }, 200);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
