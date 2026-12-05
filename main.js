/* Purple Apps - Scroll Reveal & Mobile Nav (Gilded Ember) */

/* Seasonal backdrop. 'snow' = falling snow (winter). To go back to the
   twinkling stars, change this one word to 'stars', then run
   `node scripts/stamp-assets.mjs && node scripts/check-site.mjs`. */
const BACKDROP = 'snow';
if (BACKDROP === 'stars') document.documentElement.classList.add('backdrop-stars');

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

/* ----------------------------------------------------------------
   Seasonal icicles (winter). Real icicles, cut out of a photograph
   into a sprite sheet (assets/winter/), hung along the bottom edge
   of the header bar and of every card. Each edge gets its own
   arrangement, seeded so it is the same on every visit: runs of ice
   with bare stretches between them, mostly short with the odd long
   one, shorter round the corners, and never longer than the gap
   beneath the card. A thin crust of ice joins each run to the edge.
   The frost round the cards and header is plain CSS (styles.css).
   Pure decoration: aria-hidden, no pointer events, no animation.
   To switch off, change this one word to 'off', then run
   `node scripts/stamp-assets.mjs && node scripts/check-site.mjs`.
   ---------------------------------------------------------------- */
const ICICLES = 'on';

(() => {
    if (ICICLES !== 'on') return;

    // The sprite sheet (assets/winter/icicles-clear.webp, set in styles.css).
    // s: [x, y, width, height, centre-x, length] per icicle, longest first;
    // crust: [y, height] of the tileable strip of joining ice. All in CSS px
    // at natural size.
    const sheet = { w: 376.33, h: 174.67, crust: [172.0, 2.67], s: [[1.0,1.0,15.7,143.0,8.5,141.8],[17.7,1.0,15.3,130.3,7.7,129.1],[34.0,1.0,15.7,119.7,7.4,118.6],[50.7,1.0,13.0,117.7,6.0,116.5],[64.7,1.0,12.3,107.7,6.1,106.4],[78.0,1.0,12.0,99.0,6.5,97.9],[91.0,1.0,13.3,82.3,7.1,81.1],[105.3,1.0,12.0,74.3,6.3,73.2],[118.3,1.0,11.7,73.7,5.0,72.4],[131.0,1.0,10.7,67.3,5.7,66.2],[142.7,1.0,10.7,66.3,5.1,65.2],[154.3,1.0,9.7,66.0,5.0,64.8],[165.0,1.0,10.3,61.7,5.5,60.5],[176.3,1.0,12.3,61.3,5.7,60.2],[189.7,1.0,10.7,56.7,5.7,55.4],[201.3,1.0,11.7,56.0,5.5,54.9],[214.0,1.0,9.7,55.7,5.0,54.5],[224.7,1.0,9.3,55.3,5.1,54.3],[235.0,1.0,9.7,54.7,4.6,53.6],[245.7,1.0,12.3,53.0,6.4,51.9],[259.0,1.0,9.3,52.7,4.4,51.7],[269.3,1.0,9.3,51.0,4.4,50.0],[279.7,1.0,11.0,47.0,5.6,45.8],[291.7,1.0,9.0,44.3,4.6,43.1],[301.7,1.0,9.3,42.7,4.7,41.6],[312.0,1.0,8.0,40.3,4.1,39.2],[321.0,1.0,9.7,38.0,3.9,36.8],[331.7,1.0,10.0,37.7,5.0,36.4],[342.7,1.0,9.3,36.0,5.2,35.0],[353.0,1.0,6.7,28.0,3.6,26.9],[360.7,1.0,7.7,27.7,3.6,26.5],[1.0,145.0,10.3,26.0,5.5,24.8],[12.3,145.0,8.3,25.7,4.8,24.5],[21.7,145.0,6.3,21.7,3.0,20.6],[29.0,145.0,4.3,10.0,1.8,8.8],[34.3,145.0,5.0,9.0,2.1,8.0]] };

    // The look: the longest icicle allowed on a card and on the header bar,
    // how long a run of ice is and the bare gap after it (each [least, extra]
    // in px), how closely icicles sit ([least, extra] in icicle widths), and
    // the overall scale.
    const V = { card: 96, nav: 44, run: [50, 150], gap: [16, 80], step: [0.66, 0.6], size: 1.25 };

    const TARGETS = [
        ['.navbar-inner', 'nav'],
        ['.app-card, .callout, .feature-list, .pricing-card', 'card']
    ];

    // Small seeded generator, so an edge's icicles never reshuffle between visits.
    const prng = seed => () => {
        seed = seed + 0x6D2B79F5 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    // Where an element sits in the page layout. Read from offsets, not
    // getBoundingClientRect, so the scroll-reveal slide (a transform on
    // cards that have not appeared yet) cannot throw the measurement off.
    const pageTop = el => {
        let y = 0;
        for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
        return y;
    };

    // How far below this element the next thing on the page starts.
    const roomBelow = el => {
        const bottom = pageTop(el) + el.offsetHeight;
        for (let n = el; n && n !== document.body; n = n.parentElement) {
            for (let s = n.nextElementSibling; s; s = s.nextElementSibling) {
                if (!s.offsetHeight || s.classList.contains('ice')) continue;
                const top = pageTop(s);
                if (top >= bottom - 1) return top - bottom;
            }
        }
        return Infinity;
    };

    const px = n => n.toFixed(1) + 'px';

    const hang = (el, kind, seed) => {
        const W = el.offsetWidth, H = el.offsetHeight;
        if (!W || !H) return;
        const small = window.innerWidth <= 720;
        let cap = V[kind] * (small ? 0.72 : 1);
        if (kind === 'card') cap = Math.min(cap, roomBelow(el) - 8);

        let ice = el.querySelector(':scope > .ice');
        if (!ice) {
            ice = document.createElement('span');
            ice.className = 'ice';
            ice.setAttribute('aria-hidden', 'true');
            el.appendChild(ice);
        }
        ice.dataset.w = W;
        const rnd = prng(seed);
        // Start each card at its own place along the frost tiles (see styles.css).
        el.style.setProperty('--frost-x', px(-rnd() * 551));
        el.style.setProperty('--frost-y', px(-rnd() * 551));
        if (cap < 12) { ice.innerHTML = ''; return; }

        const radius = Math.min(parseFloat(getComputedStyle(el).borderBottomLeftRadius) || 0, H / 2, W / 2);
        const S = sheet.s, size = V.size * (small ? 0.85 : 1);
        const p1 = rnd() * 6.283, p2 = rnd() * 6.283;
        // Slow swell along the edge, so some runs are heavy and some light.
        const swell = x => 0.5 + 0.3 * Math.sin(x / 120 + p1) + 0.2 * Math.sin(x / 47 + p2);

        let html = '';
        const runs = [];
        // Keep clear of the corners; on a fully rounded bar, of the whole curve.
        const inset = radius * (radius >= H / 2 - 1 ? 0.92 : 0.5);
        const end = W - inset;
        let x = inset + rnd() * 10;
        while (x < end) {
            const e = swell(x);
            const from = x, to = Math.min(end, x + (V.run[0] + rnd() * V.run[1]) * (0.55 + 0.9 * e));
            while (x < to) {
                // Runs tail off toward both ends and hang longest in the middle.
                const along = Math.sin(Math.PI * Math.min(1, Math.max(0, (x - from) / (to - from)))) ** 0.6;
                // On a rounded corner the edge climbs: start higher, hang shorter.
                const dx = x < radius ? radius - x : x > W - radius ? x - (W - radius) : 0;
                const lift = dx ? radius - Math.sqrt(radius * radius - dx * dx) : 0;
                const corner = dx ? Math.max(0.2, 1 - 1.2 * dx / radius) : 1;
                // Mostly short, now and then a long one.
                let len = cap * (0.12 + 0.88 * Math.pow(rnd(), 1.7)) * (0.42 + 0.75 * e) * (0.3 + 0.7 * along) * corner;
                // Leave some of the edge as bare crust rather than a comb of stubs.
                if (len < 13 && rnd() < 0.6) { x += 4 + rnd() * 9; continue; }
                len = Math.max(10, Math.min(len, cap - lift));
                // A real icicle of about that length, scaled a little to fit.
                let lo = 0, hi = S.length - 1;
                while (lo < hi && S[lo][5] * size * 0.72 > len) lo++;
                while (hi > lo && S[hi][5] * size * 1.15 < len) hi--;
                const sp = S[lo + Math.floor(rnd() * (hi - lo + 1))];
                const k = Math.min(Math.max(0.6 * size, Math.min(1.2 * size, len / sp[5])), (cap - lift) / sp[5]);
                html += '<i style="left:' + px(x - sp[4] * k) + ';top:' + px(-lift - 1.5) +
                    ';width:' + px(sp[2] * k) + ';height:' + px(sp[3] * k) +
                    ';background-size:' + px(sheet.w * k) + ' ' + px(sheet.h * k) +
                    ';background-position:' + px(-sp[0] * k) + ' ' + px(-sp[1] * k) + '"></i>';
                x += sp[2] * k * (V.step[0] + rnd() * V.step[1]);
            }
            runs.push([from - 5, x + 3]);
            x += V.gap[0] + rnd() * V.gap[1] * (1.3 - e);
        }

        // The crust of ice the icicles hang from, along the straight part of
        // the edge only, feathered out at both ends of every run.
        const c0 = radius * 0.9, c1 = W - radius * 0.9;
        const stops = [];
        runs.forEach(([a, b]) => {
            a = Math.max(a, c0) - c0; b = Math.min(b, c1) - c0;
            if (b - a < 14) return;
            stops.push('transparent ' + px(a), '#000 ' + px(a + 7), '#000 ' + px(b - 7), 'transparent ' + px(b));
        });
        if (stops.length) {
            const mask = 'linear-gradient(90deg,' + stops.join(',') + ')';
            html = '<b style="left:' + px(c0) + ';width:' + px(c1 - c0) + ';top:-1.5px;height:' + px(sheet.crust[1] * size) +
                ';background-size:' + px(sheet.w * size) + ' ' + px(sheet.h * size) +
                ';background-position:' + px(-rnd() * sheet.w) + ' ' + px(-sheet.crust[0] * size) +
                ';-webkit-mask-image:' + mask + ';mask-image:' + mask + '"></b>' + html;
        }
        ice.innerHTML = html;
    };

    const all = [];
    const hangAll = force => all.forEach(([el, kind, seed]) => {
        const ice = el.querySelector(':scope > .ice');
        if (force || !ice || +ice.dataset.w !== el.offsetWidth) hang(el, kind, seed);
    });

    const start = () => {
        const root = document.documentElement;
        root.classList.add('icicles');
        let n = 0;
        TARGETS.forEach(([sel, kind]) => document.querySelectorAll(sel).forEach(el => {
            all.push([el, kind, 9973 * ++n + (kind === 'nav' ? 7 : 131)]);
            // Curved frost for the four corners (styled in styles.css).
            const frost = document.createElement('span');
            frost.className = 'frost';
            frost.setAttribute('aria-hidden', 'true');
            frost.innerHTML = '<span></span><span></span><span></span><span></span>';
            el.appendChild(frost);
        }));
        hangAll(true);
        // Fonts and images can change the layout after first paint, and a
        // resize changes the widths: re-hang anything whose width moved.
        window.addEventListener('load', () => hangAll(true));
        let timer;
        window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => hangAll(false), 150); }, { passive: true });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
