/* ============================================
   LOVE DOG INTERNATIONAL — WASTELAND ENGINE
   Digital Decay × Binary Rain × Glitch × Ghosts
   ============================================ */

(function () {
    'use strict';

    /* ============================================
       1. BINARY RAIN — Canvas background
       ============================================ */
    function initBinaryRain() {
        var canvas = document.createElement('canvas');
        canvas.id = 'binary-rain';
        canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0.12;';
        document.body.appendChild(canvas);

        var ctx = canvas.getContext('2d');
        var fontSize = 14;
        var columns, drops, chars;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            columns = Math.floor(canvas.width / fontSize);
            drops = [];
            for (var i = 0; i < columns; i++) {
                drops[i] = Math.random() * -100;
            }
        }
        resize();
        window.addEventListener('resize', resize);

        var binaryChars = '01';
        var glitchChars = '01░▒▓█▀▄■□◆◇▲▼◄►●○';
        var errorMessages = ['ERR_404', 'CORRUPT', 'LOST_DATA', 'VOID', 'LD-SYS', 'CREATURE?', 'SOUL.EXE', 'SIGNAL'];

        function draw() {
            ctx.fillStyle = 'rgba(5, 5, 5, 0.06)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.font = fontSize + 'px "VT323", monospace';

            for (var i = 0; i < drops.length; i++) {
                var text;
                var isGlitch = Math.random() > 0.97;
                if (isGlitch && drops[i] > 0) {
                    text = errorMessages[Math.floor(Math.random() * errorMessages.length)];
                    ctx.fillStyle = Math.random() > 0.5 ? '#FF3344' : '#9B5DE5';
                } else {
                    text = binaryChars[Math.floor(Math.random() * binaryChars.length)];
                    ctx.fillStyle = '#00FF41';
                }

                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(draw, 50);
    }

    /* ============================================
       2. GLITCH TEXT CORRUPTION
       ============================================ */
    function initGlitchText() {
        var glitchChars = ['#', '0', '█', '░', '▓', 'X', '%', '&', '/', '\\', '?', '!'];
        var glitchElements = document.querySelectorAll('[data-glitch]');

        glitchElements.forEach(function (el) {
            var originalText = el.getAttribute('data-glitch') || el.textContent;

            el.addEventListener('mouseenter', function () {
                corruptText(el, originalText);
            });

            // Random auto-glitch
            setInterval(function () {
                if (Math.random() > 0.85) {
                    corruptText(el, originalText, 3);
                }
            }, 3000 + Math.random() * 4000);
        });

        function corruptText(el, original, count) {
            count = count || 6;
            var iterations = 0;
            var interval = setInterval(function () {
                if (iterations >= count) {
                    clearInterval(interval);
                    el.textContent = original;
                    return;
                }
                var corrupted = '';
                for (var i = 0; i < original.length; i++) {
                    if (original[i] === ' ') {
                        corrupted += ' ';
                    } else if (Math.random() > 0.7) {
                        corrupted += glitchChars[Math.floor(Math.random() * glitchChars.length)];
                    } else {
                        corrupted += original[i];
                    }
                }
                el.textContent = corrupted;
                iterations++;
            }, 50);
        }
    }

    /* ============================================
       3. PIXEL CURSOR TRAIL
       ============================================ */
    function initCursorTrail() {
        var trail = [];
        var maxTrail = 8;
        var trailContainer = document.createElement('div');
        trailContainer.id = 'cursor-trail-container';
        trailContainer.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9998;';
        document.body.appendChild(trailContainer);

        document.addEventListener('mousemove', function (e) {
            var dot = document.createElement('div');
            dot.className = 'cursor-pixel';
            dot.style.cssText = 'position:absolute;width:4px;height:4px;background:#00FF41;left:' + e.clientX + 'px;top:' + e.clientY + 'px;pointer-events:none;';
            trailContainer.appendChild(dot);

            trail.push(dot);
            if (trail.length > maxTrail) {
                var old = trail.shift();
                old.remove();
            }

            // Fade out trail
            trail.forEach(function (d, i) {
                var opacity = (i + 1) / maxTrail * 0.5;
                d.style.opacity = opacity;
                d.style.background = i < 3 ? '#00FF41' : '#33FF66';
            });

            // Remove old dots
            setTimeout(function () {
                if (dot.parentNode) dot.remove();
                trail = trail.filter(function (t) { return t !== dot; });
            }, 400);
        });
    }

    /* ============================================
       4. DATA GHOSTS — Random appearances
       ============================================ */
    function initDataGhosts() {
        var ghosts = [
            { msg: 'USER_0001 IS STILL HERE', color: '#00FF41' },
            { msg: 'UNKNOWN MASTER FOUND', color: '#9B5DE5' },
            { msg: 'LAST ONLINE: 2003-11-21', color: '#FFD166' },
            { msg: 'MEMORY FRAGMENT RECOVERED', color: '#00FFFF' },
            { msg: '37% DATA CORRUPTED', color: '#FF6600' },
            { msg: 'SOUL DATA DAMAGED', color: '#FF3344' },
            { msg: 'CONNECTION LOST... RETRYING', color: '#00FF41' },
            { msg: 'WHO LET THE DOGS IN?', color: '#FFD166' },
            { msg: 'DOGMA://1999', color: '#9B5DE5' },
            { msg: 'CREATURE DETECTED IN SECTOR 7G', color: '#00FF41' },
        ];

        function showGhost() {
            var ghost = ghosts[Math.floor(Math.random() * ghosts.length)];
            var el = document.createElement('div');
            el.className = 'data-ghost';
            el.style.cssText = [
                'position:fixed',
                'font-family:"VT323",monospace',
                'font-size:18px',
                'color:' + ghost.color,
                'background:rgba(5,5,5,0.9)',
                'border:1px solid ' + ghost.color,
                'padding:6px 14px',
                'z-index:9997',
                'pointer-events:none',
                'opacity:0',
                'letter-spacing:1px',
                'text-shadow:0 0 8px ' + ghost.color
            ].join(';');

            // Random position (avoid edges)
            var x = Math.random() * (window.innerWidth - 300) + 20;
            var y = Math.random() * (window.innerHeight - 50) + 20;
            el.style.left = x + 'px';
            el.style.top = y + 'px';
            el.textContent = '> ' + ghost.msg;

            document.body.appendChild(el);

            // Animate in
            el.style.transition = 'opacity 0.3s';
            requestAnimationFrame(function () {
                el.style.opacity = '0.85';
            });

            // Animate out
            setTimeout(function () {
                el.style.opacity = '0';
                setTimeout(function () {
                    if (el.parentNode) el.remove();
                }, 300);
            }, 2500 + Math.random() * 1500);
        }

        // Random interval
        function scheduleNext() {
            var delay = 8000 + Math.random() * 20000;
            setTimeout(function () {
                showGhost();
                scheduleNext();
            }, delay);
        }
        scheduleNext();
    }

    /* ============================================
       5. CORRUPTED FRAME FLICKER
       ============================================ */
    function initFlicker() {
        var frames = document.querySelectorAll('.creature-card, .mission-card, .class-card, .dogma-item, .soul-chapter-item');

        frames.forEach(function (frame) {
            setInterval(function () {
                if (Math.random() > 0.92) {
                    frame.style.borderColor = ['#00FF41', '#FF3344', '#9B5DE5', '#00FFFF'][Math.floor(Math.random() * 4)];
                    setTimeout(function () {
                        frame.style.borderColor = '';
                    }, 80 + Math.random() * 120);
                }
            }, 2000 + Math.random() * 3000);
        });
    }

    /* ============================================
       6. BOOT SEQUENCE — Replaces old entry
       ============================================ */
    function initBootSequence() {
        var bootLines = [
            { text: 'LOVE DOG OS v7.92.1999', delay: 200, color: '#00FF41' },
            { text: '', delay: 100 },
            { text: 'MEMORY CHECK...', delay: 300, color: '#00FF41' },
            { text: '████████████████████ 100%', delay: 600, color: '#00FF41' },
            { text: 'MEMORY: 640K OK', delay: 200, color: '#00FF41' },
            { text: '', delay: 100 },
            { text: 'DETECTING CREATURES...', delay: 400, color: '#00FF41' },
            { text: '> SCANNING SECTOR 7G...', delay: 300, color: '#33FF66' },
            { text: '> NEURAL SIGNATURE FOUND', delay: 300, color: '#FFD166' },
            { text: '> THREAT LEVEL: CREATIVE', delay: 200, color: '#FFD166' },
            { text: '', delay: 100 },
            { text: 'LOADING SOUL DATABASE...', delay: 400, color: '#00FF41' },
            { text: 'CONNECTING TO UNDERGROUND NETWORK...', delay: 500, color: '#00FF41' },
            { text: '> NODE 0291 ONLINE', delay: 200, color: '#33FF66' },
            { text: '> NODE 0447 ONLINE', delay: 150, color: '#33FF66' },
            { text: '> NODE 1337 [ENCRYPTED]', delay: 200, color: '#9B5DE5' },
            { text: '', delay: 100 },
            { text: 'WARNING: 37% DATA CORRUPTED', delay: 400, color: '#FF6600' },
            { text: 'ATTEMPTING RECOVERY...', delay: 300, color: '#FF6600' },
            { text: '> PARTIAL RECOVERY SUCCESS', delay: 300, color: '#FFD166' },
            { text: '', delay: 200 },
        ];

        var bootContainer = document.getElementById('boot-lines');
        if (!bootContainer) return;

        var totalDelay = 0;
        bootLines.forEach(function (line, i) {
            totalDelay += line.delay;
            setTimeout(function () {
                var div = document.createElement('div');
                div.className = 'boot-line';
                div.textContent = line.text;
                if (line.color) {
                    div.style.color = line.color;
                    div.style.textShadow = '0 0 6px ' + line.color;
                }
                bootContainer.appendChild(div);

                // Auto-scroll
                bootContainer.scrollTop = bootContainer.scrollHeight;

                // Last line → trigger glitch reveal
                if (i === bootLines.length - 1) {
                    setTimeout(function () {
                        var glitchEl = document.getElementById('boot-glitch');
                        var welcomeEl = document.getElementById('boot-welcome');
                        var btnEl = document.getElementById('boot-enter');

                        if (glitchEl) {
                            glitchEl.classList.add('active');
                            // Glitch effect
                            var glitchTexts = ['ERR0R: S0UL F0UND', 'L0VE D0G', 'L█VE D█G', 'CORRUPTED', 'LOVE DOG'];
                            var gi = 0;
                            var glitchInterval = setInterval(function () {
                                if (gi >= glitchTexts.length) {
                                    clearInterval(glitchInterval);
                                    glitchEl.textContent = 'WELCOME BACK,';
                                    glitchEl.style.color = '#00FF41';
                                    glitchEl.style.textShadow = '0 0 10px #00FF41';
                                    if (welcomeEl) {
                                        welcomeEl.classList.add('active');
                                    }
                                    if (btnEl) {
                                        setTimeout(function () {
                                            btnEl.classList.add('active');
                                        }, 600);
                                    }
                                    return;
                                }
                                glitchEl.textContent = glitchTexts[gi];
                                glitchEl.style.color = ['#FF3344', '#9B5DE5', '#00FFFF', '#FF6600'][gi % 4];
                                glitchEl.style.textShadow = '2px 0 #FF3344, -2px 0 #00FFFF';
                                gi++;
                            }, 120);
                        }
                    }, 400);
                }
            }, totalDelay);
        });
    }

    /* ============================================
       7. SCAN LINE EFFECT FOR ELEMENTS
       ============================================ */
    function initScanEffects() {
        var scanTargets = document.querySelectorAll('[data-creature], .creature-card, .mission-card');

        scanTargets.forEach(function (el) {
            var scanLine = document.createElement('div');
            scanLine.className = 'pixel-scan-line';
            scanLine.style.cssText = 'position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00FF41,transparent);opacity:0;pointer-events:none;transition:opacity 0.2s;z-index:5;';
            el.style.position = el.style.position || 'relative';
            el.appendChild(scanLine);

            el.addEventListener('mouseenter', function () {
                scanLine.style.opacity = '1';
                var pos = 0;
                var interval = setInterval(function () {
                    pos += 4;
                    if (pos > el.offsetHeight) {
                        pos = -2;
                    }
                    scanLine.style.top = pos + 'px';
                }, 20);

                el.addEventListener('mouseleave', function () {
                    clearInterval(interval);
                    scanLine.style.opacity = '0';
                }, { once: true });
            });
        });
    }

    /* ============================================
       8. TERMINAL TYPING EFFECT
       ============================================ */
    function typeWriter(el, text, speed, callback) {
        speed = speed || 30;
        var i = 0;
        el.textContent = '';

        function type() {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    // Expose for soul scanner
    window.WastelandEngine = {
        typeWriter: typeWriter
    };

    /* ============================================
       9. HIDDEN EASTER EGG — DOGMA://1999
       ============================================ */
    function initEasterEgg() {
        var buffer = '';
        var secret1 = 'WHO LET THE DOGS IN';
        var secret2 = 'DOGMA1999';

        document.addEventListener('keydown', function (e) {
            var key = e.key.toUpperCase();
            if (key.length === 1) {
                buffer += key;
                if (buffer.length > 25) buffer = buffer.slice(-25);

                if (buffer.includes(secret1.replace(/ /g, ''))) {
                    triggerSecretMessage('GOOD DOG. THE DOGS ARE FREE.', '#FFD166');
                    buffer = '';
                } else if (buffer.includes(secret2)) {
                    triggerSecretMessage('DOGMA://1999 — ACCESSING HIDDEN ARCHIVE...', '#9B5DE5');
                    // Add corruption effect to entire page briefly
                    document.body.style.filter = 'hue-rotate(180deg) invert(0.1)';
                    setTimeout(function () {
                        document.body.style.filter = '';
                    }, 3000);
                    buffer = '';
                }
            }
        });
    }

    function triggerSecretMessage(msg, color) {
        var overlay = document.createElement('div');
        overlay.style.cssText = [
            'position:fixed',
            'top:50%',
            'left:50%',
            'transform:translate(-50%,-50%)',
            'font-family:"Press Start 2P",monospace',
            'font-size:14px',
            'color:' + color,
            'background:rgba(5,5,5,0.95)',
            'border:2px solid ' + color,
            'padding:30px 50px',
            'z-index:10000',
            'text-align:center',
            'text-shadow:0 0 15px ' + color,
            'letter-spacing:2px',
            'box-shadow:0 0 40px ' + color
        ].join(';');
        overlay.textContent = msg;
        document.body.appendChild(overlay);

        setTimeout(function () {
            overlay.style.transition = 'opacity 0.5s';
            overlay.style.opacity = '0';
            setTimeout(function () {
                if (overlay.parentNode) overlay.remove();
            }, 500);
        }, 2000);
    }

    /* ============================================
       10. PIXELATE IMAGES
       ============================================ */
    function initPixelRendering() {
        var style = document.createElement('style');
        style.textContent = 'img, .cc-portrait-glyph, .class-card-glyph { image-rendering: pixelated; image-rendering: -moz-crisp-edges; image-rendering: crisp-edges; }';
        document.head.appendChild(style);
    }

    /* ============================================
       INIT
       ============================================ */
    function init() {
        initPixelRendering();
        initBinaryRain();
        initGlitchText();
        initCursorTrail();
        initDataGhosts();
        initFlicker();
        initBootSequence();
        initScanEffects();
        initEasterEgg();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
