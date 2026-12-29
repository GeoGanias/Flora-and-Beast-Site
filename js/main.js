/* ==========================================================================
   Flora & Beast — Lightweight Vanilla ES6 Interactions
   Zero dependencies, zero tracking, zero network calls
   ========================================================================== */

(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'fb-theme';
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Light / Dark Field Guide Theme Toggle
     ------------------------------------------------------------------------ */
  const initThemeToggle = () => {
    const toggleButtons = document.querySelectorAll('[data-theme-toggle]');
    if (!toggleButtons.length) return;

    const getEffectiveTheme = () => {
      const explicit = document.documentElement.getAttribute('data-theme');
      if (explicit === 'dark' || explicit === 'light') return explicit;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    };

    const syncButtons = () => {
      const isDark = getEffectiveTheme() === 'dark';
      toggleButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(isDark));
        btn.setAttribute(
          'aria-label',
          isDark ? 'Switch to Daylight Parchment theme' : 'Switch to Nocturnal Field Guide theme'
        );
        btn.setAttribute('title', isDark ? 'Daylight Parchment' : 'Nocturnal Field Guide');
      });
    };

    syncButtons();

    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          /* Ignore storage restrictions in private browsing */
        }
        syncButtons();
      });
    });

    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => {
        let saved = null;
        try {
          saved = localStorage.getItem(THEME_STORAGE_KEY);
        } catch {
          saved = null;
        }
        if (!saved) syncButtons();
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const initMobileNav = () => {
    const btn = document.querySelector('[data-mobile-menu-btn]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    if (!btn || !drawer) return;

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open navigation menu');
    };

    const toggleDrawer = () => {
      const willOpen = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      btn.setAttribute('aria-label', willOpen ? 'Close navigation menu' : 'Open navigation menu');
    };

    btn.addEventListener('click', toggleDrawer);

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        btn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  };

  /* ------------------------------------------------------------------------
     3. Interactive "Tap to Unlock" Collector Card Demo
     ------------------------------------------------------------------------ */
  const SPECIMENS = [
    {
      indexLabel: 'Entry No. 042 • Aves',
      radarHint: 'Recent habitat zone • 0.6 km',
      commonName: 'Eurasian Hoopoe',
      latinName: 'Upupa epops',
      rarity: 'rare',
      rarityLabel: 'Rare',
      phenology: 'Adult • Open Parkland',
      seasons: { spring: true, summer: true, autumn: false, winter: false },
      silhouetteSvg: `
        <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
          <path d="M58 58 L30 34 L62 46 L46 22 L72 41 L66 17 L82 40 L84 22 L92 43 C106 42 117 50 119 63 L158 76 C158 78 122 76 116 79 C113 97 104 115 90 127 L98 158 L89 159 L82 132 C76 135 67 137 59 138 L29 154 L46 127 C34 114 31 94 42 78 C46 71 52 64 58 58 Z" fill="currentColor"/>
        </svg>`,
      plateSvg: `
        <svg viewBox="0 0 200 180" fill="none" aria-hidden="true">
          <ellipse cx="100" cy="158" rx="56" ry="8" fill="#5E7D63" fill-opacity="0.22"/>
          <path d="M50 132 C78 124 128 125 156 132" stroke="#5C5549" stroke-width="5" stroke-linecap="round"/>
          <path d="M74 132 L78 118 M92 130 L94 118" stroke="#5C5549" stroke-width="3" stroke-linecap="round"/>
          <!-- Crest feathers -->
          <path d="M88 53 L64 26 L86 44 Z" fill="#C86D51"/>
          <path d="M88 49 L76 19 L94 42 Z" fill="#C86D51"/>
          <path d="M92 47 L92 18 L102 44 Z" fill="#C86D51"/>
          <path d="M98 48 L108 24 L108 49 Z" fill="#C86D51"/>
          <circle cx="64" cy="26" r="3" fill="#23201B"/>
          <circle cx="76" cy="19" r="3" fill="#23201B"/>
          <circle cx="92" cy="18" r="3" fill="#23201B"/>
          <circle cx="108" cy="24" r="3" fill="#23201B"/>
          <!-- Body -->
          <path d="M62 110 C64 78 82 53 105 53 C119 53 128 63 128 74 C128 89 116 112 94 120 L55 138 L44 132 Z" fill="#D9986E"/>
          <!-- Black & white barred wing -->
          <path d="M70 98 C78 78 101 72 117 82 C110 100 94 112 72 114 Z" fill="#23201B"/>
          <path d="M76 89 L111 85 M72 98 L106 95 M73 106 L97 104" stroke="#FCF9F2" stroke-width="4" stroke-linecap="round"/>
          <!-- Curved bill -->
          <path d="M126 65 Q148 67 167 76 Q146 72 125 71 Z" fill="#23201B"/>
          <!-- Tail -->
          <path d="M62 112 L34 142 L44 146 L72 117 Z" fill="#23201B"/>
          <path d="M44 130 L54 138" stroke="#FCF9F2" stroke-width="4"/>
          <!-- Eye -->
          <circle cx="114" cy="63" r="3.2" fill="#23201B"/>
          <circle cx="115" cy="62" r="1" fill="#FCF9F2"/>
          <!-- Delicate botanical twig -->
          <path d="M148 128 Q162 112 168 96" stroke="#2D5A3D" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="163" cy="112" rx="6" ry="3" transform="rotate(-35 163 112)" fill="#6B9E5B"/>
          <ellipse cx="155" cy="121" rx="5" ry="2.6" transform="rotate(20 155 121)" fill="#6B9E5B"/>
        </svg>`,
    },
    {
      indexLabel: 'Entry No. 017 • Plantae',
      radarHint: 'Exact botanical pin • 0.3 km',
      commonName: 'Mirror Orchid',
      latinName: 'Ophrys speculum',
      rarity: 'uncommon',
      rarityLabel: 'Uncommon',
      phenology: 'Flowering • Sunny Meadow',
      seasons: { spring: true, summer: false, autumn: false, winter: false },
      silhouetteSvg: `
        <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
          <path d="M88 158 L88 94 C72 95 58 106 54 126 C67 122 80 116 88 107 C96 116 109 122 122 126 C118 106 104 95 88 94 Z" fill="currentColor"/>
          <circle cx="88" cy="66" r="24" fill="currentColor"/>
          <ellipse cx="64" cy="52" rx="14" ry="8" transform="rotate(-24 64 52)" fill="currentColor"/>
          <ellipse cx="112" cy="52" rx="14" ry="8" transform="rotate(24 112 52)" fill="currentColor"/>
          <ellipse cx="88" cy="36" rx="9" ry="14" fill="currentColor"/>
        </svg>`,
      plateSvg: `
        <svg viewBox="0 0 200 180" fill="none" aria-hidden="true">
          <ellipse cx="100" cy="158" rx="48" ry="7" fill="#5E7D63" fill-opacity="0.22"/>
          <!-- Stem & basal leaves -->
          <path d="M100 156 Q98 118 100 78" stroke="#2D5A3D" stroke-width="5" stroke-linecap="round"/>
          <path d="M100 148 Q72 132 54 146 Q74 156 100 148 Z" fill="#6B9E5B"/>
          <path d="M100 146 Q128 128 148 142 Q126 154 100 146 Z" fill="#5E7D63"/>
          <!-- Sepals -->
          <ellipse cx="100" cy="44" rx="12" ry="20" fill="#8AB896" stroke="#2D5A3D" stroke-width="1.8"/>
          <ellipse cx="70" cy="64" rx="20" ry="11" transform="rotate(-18 70 64)" fill="#6B9E5B" stroke="#2D5A3D" stroke-width="1.8"/>
          <ellipse cx="130" cy="64" rx="20" ry="11" transform="rotate(18 130 64)" fill="#6B9E5B" stroke="#2D5A3D" stroke-width="1.8"/>
          <!-- Lateral petals -->
          <ellipse cx="82" cy="58" rx="5" ry="11" transform="rotate(-28 82 58)" fill="#A63D2F"/>
          <ellipse cx="118" cy="58" rx="5" ry="11" transform="rotate(28 118 58)" fill="#A63D2F"/>
          <!-- Iconic mirror lip -->
          <path d="M100 66 C76 66 68 92 78 114 C86 128 114 128 122 114 C132 92 124 66 100 66 Z" fill="#5C3B28" stroke="#23201B" stroke-width="1.8"/>
          <path d="M100 72 C84 72 78 90 85 106 C90 116 110 116 115 106 C122 90 116 72 100 72 Z" fill="#D4A017"/>
          <path d="M100 76 C88 76 83 90 88 103 C92 111 108 111 112 103 C117 90 112 76 100 76 Z" fill="#3F5E9D"/>
          <path d="M92 84 Q100 79 109 86" stroke="#FCF9F2" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
          <circle cx="100" cy="68" r="4" fill="#FCF9F2"/>
        </svg>`,
    },
    {
      indexLabel: 'Entry No. 089 • Mammalia',
      radarHint: 'Recent habitat zone • 1.2 km',
      commonName: 'Red Fox',
      latinName: 'Vulpes vulpes',
      rarity: 'common',
      rarityLabel: 'Common',
      phenology: 'Adult • Woodland Edge',
      seasons: { spring: true, summer: true, autumn: true, winter: true },
      silhouetteSvg: `
        <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
          <path d="M62 28 L76 58 L104 58 L118 28 L122 68 C130 78 130 92 120 100 L114 148 L100 148 L96 122 L84 122 L80 148 L66 148 L60 100 C48 116 42 132 58 148 C34 142 28 118 42 92 C48 80 54 74 58 68 Z" fill="currentColor"/>
        </svg>`,
      plateSvg: `
        <svg viewBox="0 0 200 180" fill="none" aria-hidden="true">
          <ellipse cx="100" cy="156" rx="60" ry="8" fill="#5E7D63" fill-opacity="0.22"/>
          <!-- Bushy tail -->
          <path d="M124 126 C158 126 174 104 166 80 C158 96 142 98 118 106 Z" fill="#C86D51"/>
          <path d="M158 88 C162 84 165 81 166 80 C170 91 167 104 159 112 C158 103 158 95 158 88 Z" fill="#FCF9F2"/>
          <!-- Seated body -->
          <path d="M74 148 L80 96 C82 82 94 76 106 76 C120 76 130 88 132 108 L134 148 Z" fill="#C86D51"/>
          <!-- Cream chest -->
          <path d="M90 88 C98 84 108 86 112 96 L108 132 L90 132 Z" fill="#FCF9F2"/>
          <!-- Paws -->
          <path d="M76 148 L78 132 M90 148 L92 132 M118 148 L116 132" stroke="#23201B" stroke-width="5" stroke-linecap="round"/>
          <!-- Ears -->
          <path d="M74 62 L66 26 L90 50 Z" fill="#23201B"/>
          <path d="M76 58 L71 34 L86 50 Z" fill="#C86D51"/>
          <path d="M114 62 L124 26 L98 50 Z" fill="#23201B"/>
          <path d="M112 58 L119 34 L103 50 Z" fill="#C86D51"/>
          <!-- Head & white cheeks -->
          <path d="M68 68 C68 50 120 50 120 68 L94 94 Z" fill="#C86D51"/>
          <path d="M68 68 Q80 86 94 94 Q80 92 68 78 Z" fill="#FCF9F2"/>
          <path d="M120 68 Q108 86 94 94 Q108 92 120 78 Z" fill="#FCF9F2"/>
          <!-- Nose & eyes -->
          <circle cx="94" cy="92" r="4" fill="#23201B"/>
          <circle cx="84" cy="68" r="2.8" fill="#23201B"/>
          <circle cx="104" cy="68" r="2.8" fill="#23201B"/>
          <!-- Autumn leaves -->
          <ellipse cx="46" cy="150" rx="8" ry="4" transform="rotate(-14 46 150)" fill="#D49A2A"/>
          <ellipse cx="56" cy="153" rx="6" ry="3" transform="rotate(18 56 153)" fill="#C86D51"/>
        </svg>`,
    },
  ];

  const initCollectorCardDemo = () => {
    const card = document.querySelector('[data-collector-card]');
    if (!card) return;

    const flipBtn = document.querySelector('[data-card-flip-btn]');
    const nextBtn = document.querySelector('[data-card-next-btn]');
    const statusLive = document.querySelector('[data-card-status]');

    const els = {
      index: card.querySelector('[data-spec-index]'),
      hint: card.querySelector('[data-spec-hint]'),
      silhouette: card.querySelector('[data-spec-silhouette]'),
      plate: card.querySelector('[data-spec-plate]'),
      rarity: card.querySelector('[data-spec-rarity]'),
      common: card.querySelector('[data-spec-common]'),
      latin: card.querySelector('[data-spec-latin]'),
      phenology: card.querySelector('[data-spec-phenology]'),
      seasons: {
        spring: card.querySelector('[data-season="spring"]'),
        summer: card.querySelector('[data-season="summer"]'),
        autumn: card.querySelector('[data-season="autumn"]'),
        winter: card.querySelector('[data-season="winter"]'),
      },
    };

    let currentIdx = 0;
    let isUnlocked = false;

    const announce = (msg) => {
      if (statusLive) statusLive.textContent = msg;
    };

    const renderSpecimen = (idx) => {
      const s = SPECIMENS[idx];
      card.setAttribute('data-rarity', s.rarity);
      if (els.index) els.index.textContent = s.indexLabel;
      if (els.hint) els.hint.textContent = s.radarHint;
      if (els.silhouette) els.silhouette.innerHTML = s.silhouetteSvg;
      if (els.plate) els.plate.innerHTML = s.plateSvg;
      if (els.rarity) els.rarity.textContent = s.rarityLabel;
      if (els.common) els.common.textContent = s.commonName;
      if (els.latin) els.latin.textContent = s.latinName;
      if (els.phenology) els.phenology.textContent = s.phenology;

      Object.entries(s.seasons).forEach(([key, filled]) => {
        const pip = els.seasons[key];
        if (!pip) return;
        pip.classList.toggle('filled', Boolean(filled));
        pip.setAttribute('title', `${key.charAt(0).toUpperCase() + key.slice(1)}: ${filled ? 'Confirmed' : 'Undiscovered'}`);
      });
    };

    const setUnlocked = (nextState) => {
      isUnlocked = nextState;
      card.classList.toggle('is-unlocked', isUnlocked);
      card.setAttribute('aria-pressed', String(isUnlocked));
      const s = SPECIMENS[currentIdx];
      if (flipBtn) {
        flipBtn.textContent = isUnlocked ? 'Re-lock card' : 'Tap to Unlock';
      }
      announce(
        isUnlocked
          ? `Field confirmed: ${s.commonName} (${s.latinName}), ${s.rarityLabel} specimen unlocked.`
          : `Card re-locked. Mystery specimen ready to discover.`
      );
    };

    renderSpecimen(currentIdx);

    card.addEventListener('click', () => setUnlocked(!isUnlocked));
    if (flipBtn) {
      flipBtn.addEventListener('click', () => setUnlocked(!isUnlocked));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIdx = (currentIdx + 1) % SPECIMENS.length;
        if (isUnlocked) {
          setUnlocked(false);
          setTimeout(() => renderSpecimen(currentIdx), prefersReducedMotion() ? 0 : 280);
        } else {
          renderSpecimen(currentIdx);
          announce(`Loaded next mystery specimen: ${SPECIMENS[currentIdx].indexLabel}.`);
        }
      });
    }
  };

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  const initFaq = () => {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
        panel.setAttribute('aria-hidden', String(!willOpen));
      });
    });
  };

  /* ------------------------------------------------------------------------
     5. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const initScrollReveal = () => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  };

  /* ------------------------------------------------------------------------
     6. Friendly Guard for Pre-Launch Placeholder Beta Link
     ------------------------------------------------------------------------ */
  const initPlaceholderGuard = () => {
    const betaLink = document.querySelector('[data-placeholder="beta-signup"]');
    const notice = document.querySelector('[data-beta-notice]');
    if (!betaLink || !notice) return;

    betaLink.addEventListener('click', (event) => {
      const href = betaLink.getAttribute('href') || '';
      if (href.includes('TODO_BETA_SIGNUP_URL')) {
        event.preventDefault();
        notice.hidden = false;
      }
    });
  };

  /* Boot */
  initThemeToggle();
  initMobileNav();
  initCollectorCardDemo();
  initFaq();
  initScrollReveal();
  initPlaceholderGuard();
})();
