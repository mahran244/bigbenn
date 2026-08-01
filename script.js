/* =========================================================================
   Big Ben Café — Interactions & animations
   ========================================================================= */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------------------------------------------------------------
       Menu mobile
       (toggleMenu/closeMenu restent globaux : le HTML les appelle en inline)
       --------------------------------------------------------------------- */
    function getMenu() { return document.getElementById('navMenu'); }
    function getToggle() { return document.querySelector('.menu-toggle'); }

    function setMenuState(open) {
        const menu = getMenu();
        const toggle = getToggle();
        if (!menu) return;
        menu.classList.toggle('active', open);
        if (toggle) {
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
            toggle.textContent = open ? '✕' : '☰';
        }
    }

    window.toggleMenu = function () {
        const menu = getMenu();
        setMenuState(menu ? !menu.classList.contains('active') : false);
    };

    window.closeMenu = function () { setMenuState(false); };

    // Fermeture au clic extérieur
    document.addEventListener('click', function (event) {
        const menu = getMenu();
        const toggle = getToggle();
        if (!menu || !menu.classList.contains('active')) return;
        if (!menu.contains(event.target) && (!toggle || !toggle.contains(event.target))) {
            setMenuState(false);
        }
    });

    // Fermeture à la touche Échap
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') setMenuState(false);
    });

    /* ---------------------------------------------------------------------
       Éléments d'interface injectés (aucune modification du HTML requise)
       --------------------------------------------------------------------- */
    function buildChrome() {
        // Barre de progression de lecture
        const progress = document.createElement('div');
        progress.className = 'scroll-progress';
        progress.setAttribute('aria-hidden', 'true');
        document.body.appendChild(progress);

        // Bouton « retour en haut »
        const toTop = document.createElement('button');
        toTop.className = 'back-to-top';
        toTop.type = 'button';
        toTop.setAttribute('aria-label', 'Retour en haut de la page');
        toTop.innerHTML = '↑';
        toTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
        document.body.appendChild(toTop);

        // Indicateur de défilement dans le hero
        const hero = document.querySelector('.hero');
        if (hero && !hero.querySelector('.scroll-cue')) {
            const cue = document.createElement('div');
            cue.className = 'scroll-cue';
            cue.setAttribute('aria-hidden', 'true');
            cue.textContent = '⌄';
            hero.appendChild(cue);
        }

        return { progress, toTop };
    }

    /* ---------------------------------------------------------------------
       Effets liés au défilement (regroupés dans un seul rAF)
       --------------------------------------------------------------------- */
    function initScrollEffects(chrome) {
        const nav = document.querySelector('.nav-container');
        const hero = document.querySelector('.hero');
        let ticking = false;

        function update() {
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;

            if (nav) nav.classList.toggle('scrolled', y > 30);

            if (chrome.progress) {
                const ratio = max > 0 ? Math.min(y / max, 1) : 0;
                chrome.progress.style.transform = 'scaleX(' + ratio + ')';
            }

            if (chrome.toTop) chrome.toTop.classList.toggle('visible', y > 400);

            // Parallaxe douce du hero
            if (hero && !prefersReducedMotion && y < window.innerHeight) {
                hero.style.backgroundPositionY = (y * 0.35) + 'px';
            }

            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }, { passive: true });

        update();
    }

    /* ---------------------------------------------------------------------
       Révélation progressive au défilement
       --------------------------------------------------------------------- */
    function initReveal() {
        const groups = [
            { selector: '.category-card', extra: 'reveal-zoom', step: 90, max: 6 },
            { selector: '.menu-section', extra: 'reveal-zoom', step: 120, max: 4 },
            { selector: '.menu-item', extra: null, step: 35, max: 10 },
            { selector: '.section-subtitle', extra: null, step: 0, max: 0 },
            { selector: '.contact-item', extra: null, step: 100, max: 4 },
        ];

        const targets = [];

        groups.forEach(function (group) {
            document.querySelectorAll(group.selector).forEach(function (el, index) {
                el.classList.add('reveal');
                if (group.extra) el.classList.add(group.extra);
                if (group.step) {
                    el.style.setProperty('--reveal-delay', (Math.min(index, group.max) * group.step) + 'ms');
                }
                targets.push(el);
            });
        });

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            targets.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

        targets.forEach(function (el) { observer.observe(el); });
    }

    /* ---------------------------------------------------------------------
       Lueur qui suit le curseur sur les cartes
       --------------------------------------------------------------------- */
    function initPointerGlow() {
        if (prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;

        document.querySelectorAll('.category-card, .menu-section').forEach(function (card) {
            card.addEventListener('pointermove', function (event) {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--pointer-x', (event.clientX - rect.left) + 'px');
                card.style.setProperty('--pointer-y', (event.clientY - rect.top) + 'px');
            });
        });
    }

    /* ---------------------------------------------------------------------
       Lien de navigation correspondant à la page courante
       --------------------------------------------------------------------- */
    function initActiveLink() {
        const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

        document.querySelectorAll('.nav-menu a[href]').forEach(function (link) {
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#')) return;
            const target = href.split('/').pop().toLowerCase();
            if (target === current) {
                link.classList.add('is-active');
                link.setAttribute('aria-current', 'page');
            }
        });
    }

    /* ---------------------------------------------------------------------
       Défilement fluide pour les ancres internes
       --------------------------------------------------------------------- */
    function initAnchors() {
        document.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener('click', function (event) {
                const id = link.getAttribute('href');
                if (id.length < 2) return;
                const target = document.querySelector(id);
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
                setMenuState(false);
            });
        });
    }

    /* ---------------------------------------------------------------------
       Démarrage
       --------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', function () {
        const chrome = buildChrome();
        initScrollEffects(chrome);
        initReveal();
        initPointerGlow();
        initActiveLink();
        initAnchors();
        setMenuState(false);
    });
})();
