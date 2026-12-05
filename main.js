/* Purple Apps - Scroll Reveal & Mobile Nav (Gilded Ember) */

/* Seasonal backdrop. 'snow' = falling snow (winter). To go back to the
   twinkling stars, change this one word to 'stars', then run
   `node scripts/stamp-assets.mjs && node scripts/check-site.mjs`. */
const BACKDROP = 'snow';
if (BACKDROP === 'stars') document.documentElement.classList.add('backdrop-stars');

/* Temporary winter ice decoration (winter.css). 'b' = Frosted glass (the
   look Dave picked). To switch it off in January set this to 'off', then
   later delete winter.css, its <link> on every page, and these lines. */
const WINTER = 'b';
if (WINTER === 'b') document.documentElement.classList.add('winter-b');

document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------
       Auto scroll-reveal: tag key elements, stagger siblings, observe.
       No per-page HTML changes required.
       ---------------------------------------------------------------- */
    if (!reduceMotion) {
        const REVEAL_SELECTORS = [
            '.studio-hero > div',
            '.hero-showcase',
            '.product-hero > div',
            '.product-media',
            '.section-heading',
            '.app-card',
            '.section-block',
            '.callout',
            '.feature-list',
            '.pricing-card',
            '.site-footer'
        ];

        const targets = document.querySelectorAll(REVEAL_SELECTORS.join(','));
        targets.forEach(el => el.classList.add('reveal'));

        // Stagger items that share a parent so grids cascade in.
        const groups = new Map();
        targets.forEach(el => {
            const parent = el.parentElement;
            const arr = groups.get(parent) || [];
            arr.push(el);
            groups.set(parent, arr);
        });
        groups.forEach(arr => {
            arr.forEach((el, i) => {
                el.style.setProperty('--reveal-delay', Math.min(i, 6) * 80 + 'ms');
            });
        });

        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        targets.forEach(el => io.observe(el));

        // Safety net: reveal anything still hidden that is already in view
        // (e.g. a short footer pinned to the bottom that never crosses the
        // observer threshold). Runs once shortly after load.
        window.addEventListener('load', () => {
            setTimeout(() => {
                targets.forEach(el => {
                    if (el.classList.contains('visible')) return;
                    const r = el.getBoundingClientRect();
                    if (r.top < window.innerHeight && r.bottom > 0) {
                        el.classList.add('visible');
                        io.unobserve(el);
                    }
                });
            }, 400);
        });
    }

    /* ----------------------------------------------------------------
       Glow observer: a dedicated observer, separate from the reveal one.
       The rootMargin shrinks the viewport to its middle ~20% band, so an
       object glows only while it is near the centre of the screen. The
       glow TOGGLES: it switches on when the object enters that band and
       off again when it leaves (no unobserve), every time, for every
       card, panel and screenshot. This runs under reduced motion too:
       the stylesheet removes the fade there, so the glow simply switches
       on and off with no animation.
       ---------------------------------------------------------------- */
    const GLOW_SELECTORS = [
        '.phone-frame',
        '.mac-frame',
        '.app-card',
        '.callout',
        '.feature-list',
        '.pricing-card'
    ];

    const glowTargets = document.querySelectorAll(GLOW_SELECTORS.join(','));

    if ('IntersectionObserver' in window) {
        const glowIO = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                e.target.classList.toggle('glow-on', e.isIntersecting);
            });
        }, { threshold: 0, rootMargin: '-40% 0px -40% 0px' });

        glowTargets.forEach(el => glowIO.observe(el));
    }

    /* ----------------------------------------------------------------
       Floating island nav - subtle lift once the page is scrolled.
       ---------------------------------------------------------------- */
    const navInner = document.querySelector('.navbar-inner');
    if (navInner) {
        const onScroll = () => {
            if (window.scrollY > 8) {
                navInner.style.background = 'rgba(13, 10, 23, 0.9)';
            } else {
                navInner.style.background = '';
            }
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ----------------------------------------------------------------
       Mobile nav toggle (hamburger <-> X)
       ---------------------------------------------------------------- */
    const toggle = document.querySelector('.nav-toggle');
    const links  = document.querySelector('.navbar-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
            toggle.textContent = links.classList.contains('open') ? '\u2715' : '\u2630';
        });
        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                links.classList.remove('open');
                toggle.textContent = '\u2630';
            });
        });
    }
});
