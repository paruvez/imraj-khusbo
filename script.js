/* =====================================================================
   ROYAL INDIAN WEDDING INVITATION
   Imraj Molla & Khusbo — 2027
   Pure vanilla JavaScript. No dependencies.
   ===================================================================== */

(function () {
  'use strict';

  /* =================================================================
     WEDDING CONFIGURATION
     Edit these values to personalize the invitation.
     ================================================================= */
  const weddingConfig = {
    // Couple
    groomName: 'Imraj Molla',
    brideName: 'Khusbo',

    // CHANGE THIS TO THE REAL WEDDING DATE (ISO 8601 format)
    // Currently a DEMO date.
    weddingDate: '2027-12-12T20:00:00',

    weddingYear: '2027',

    // Demo time — replace with real time when known
    weddingTime: '8:00 PM',

    // Demo venue — replace with real venue when known
    venue: 'The Molla Residence',
    venueAddress: 'Kolkata, West Bengal, India',

    // Google Maps URL — leave empty ("") until you have the real link.
    // When empty, the "View Location" button is gracefully disabled.
    googleMapsUrl: '',

    // WhatsApp RSVP — leave empty ("") until you have the real number.
    // Use international format, e.g. "+919876543210".
    // When empty, a friendly "RSVP coming soon" message is shown.
    rsvpWhatsApp: '',

    // Path to wedding background music (relative to index.html)
    musicFile: 'assets/audio/wedding.mp3'
  };

  /* Gallery configuration.
     Add / remove / reorder images here. Images live in assets/images/.
     NOTE: gallery images are DEMO / generated assets — replace freely. */
  const galleryImages = [
    { src: 'assets/images/royal-wedding-01.webp', alt: 'Royal Indian wedding mandap decoration with marigold flowers and candles', span: 'wide' },
    { src: 'assets/images/wedding-couple-demo.webp', alt: 'Demo illustration of a couple under an ornate golden mandap', span: 'tall' },
    { src: 'assets/images/royal-wedding-02.webp', alt: 'Elegant Indian wedding ceremony scene with brass diyas', span: '' },
    { src: 'assets/images/wedding-decoration-01.webp', alt: 'Marigold and rose floral arrangement with brass vase', span: '' },
    { src: 'assets/images/royal-wedding-03.webp', alt: 'Luxurious Indian wedding stage decoration with golden arches', span: 'tall' },
    { src: 'assets/images/indian-wedding-04.webp', alt: 'Traditional Indian wedding decoration close-up with rose petals', span: '' },
    { src: 'assets/images/wedding-mehndi.webp', alt: 'Intricate Indian henna mehndi patterns', span: '' },
    { src: 'assets/images/wedding-rings.webp', alt: 'Indian wedding rings on ornate gold cushion', span: 'wide' }
  ];

  /* =================================================================
     ELEMENT REFERENCES
     ================================================================= */
  const envelopeScreen = document.getElementById('envelope-screen');
  const envelope = document.getElementById('envelope');
  const waxSeal = document.getElementById('waxSeal');
  const envCard = document.getElementById('envCard');
  const envBurst = document.getElementById('envBurst');
  const envPetals = document.getElementById('envPetals');
  const mainInvitation = document.getElementById('main-invitation');
  const navHeader = document.getElementById('navHeader');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const mobileMenu = document.getElementById('mobileMenu');
  const musicBtn = document.getElementById('musicBtn');
  const weddingAudio = document.getElementById('weddingAudio');
  const heroParticles = document.getElementById('heroParticles');
  const heroPetals = document.getElementById('heroPetals');
  const galleryGrid = document.getElementById('galleryGrid');
  const viewLocationBtn = document.getElementById('viewLocationBtn');
  const venueNote = document.getElementById('venueNote');
  const rsvpYes = document.getElementById('rsvpYes');
  const rsvpNo = document.getElementById('rsvpNo');
  const rsvpStatus = document.getElementById('rsvpStatus');
  const rsvpNote = document.getElementById('rsvpNote');
  const shareBtn = document.getElementById('shareBtn');
  const shareCopyBtn = document.getElementById('shareCopyBtn');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const toast = document.getElementById('toast');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =================================================================
     UTILITIES
     ================================================================= */
  function showToast(message, duration) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    // Force reflow so transition runs
    void toast.offsetWidth;
    toast.classList.add('show');
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(function () {
      toast.classList.remove('show');
      window.setTimeout(function () { toast.hidden = true; }, 350);
    }, duration || 2600);
  }

  /* =================================================================
     PARTICLES & PETALS
     ================================================================= */
  function createParticles(container, count, opts) {
    if (!container || prefersReducedMotion) return;
    opts = opts || {};
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = opts.minSize + Math.random() * (opts.maxSize - opts.minSize);
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.bottom = (-Math.random() * 20) + 'px';
      p.style.animationDuration = (opts.minDur + Math.random() * (opts.maxDur - opts.minDur)) + 's';
      p.style.animationDelay = (Math.random() * opts.maxDelay) + 's';
      p.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      p.style.opacity = 0.5 + Math.random() * 0.5;
      frag.appendChild(p);
    }
    container.appendChild(frag);
  }

  function createPetals(container, count) {
    if (!container || prefersReducedMotion) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal' + (Math.random() > 0.5 ? ' gold' : '');
      const size = 8 + Math.random() * 10;
      petal.style.width = size + 'px';
      petal.style.height = size + 'px';
      petal.style.left = Math.random() * 100 + '%';
      petal.style.animationDuration = (5 + Math.random() * 5) + 's';
      petal.style.animationDelay = (Math.random() * 2) + 's';
      petal.style.setProperty('--sway', (Math.random() * 160 - 80) + 'px');
      frag.appendChild(petal);
    }
    container.appendChild(frag);
  }

  // Particles on envelope screen
  const envParticles = document.querySelector('.env-particles');
  createParticles(envParticles, 28, { minSize: 2, maxSize: 5, minDur: 9, maxDur: 18, maxDelay: 12 });

  /* =================================================================
     ENVELOPE OPENING SEQUENCE
     ================================================================= */
  let envelopeOpened = false;

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    // Step 1: Press the seal
    waxSeal.classList.add('pressed');
    waxSeal.setAttribute('aria-label', 'Opening invitation...');

    setTimeout(function () {
      // Step 2: Crack the seal
      waxSeal.classList.remove('pressed');
      waxSeal.classList.add('cracked');

      setTimeout(function () {
        // Step 3: Open the envelope (flap lifts, card emerges)
        envelope.classList.add('opening');
        envBurst.classList.add('bursting');
        createPetals(envPetals, 18);

        // Step 4: Start music after user interaction
        startMusic();

        // Step 5: Reveal main invitation
        setTimeout(function () {
          revealMainInvitation();
        }, prefersReducedMotion ? 300 : 1800);
      }, 350);
    }, 280);
  }

  function revealMainInvitation() {
    mainInvitation.classList.add('revealed');
    mainInvitation.setAttribute('aria-hidden', 'false');
    envelopeScreen.classList.add('fade-out');
    envelopeScreen.setAttribute('aria-hidden', 'true');

    // Show nav + music button
    setTimeout(function () { navHeader.classList.add('visible'); }, 100);
    musicBtn.hidden = false;

    // Build hero particles
    createParticles(heroParticles, 22, { minSize: 2, maxSize: 4, minDur: 10, maxDur: 20, maxDelay: 15 });
    createPetals(heroPetals, 14);

    // Lock scroll briefly then enable
    document.body.style.overflow = '';

    // Scroll to top
    window.scrollTo(0, 0);

    // Trigger reveal observer for elements already in view
    setupRevealObserver();

    // Remove envelope screen from DOM after fade
    setTimeout(function () {
      if (envelopeScreen && envelopeScreen.parentNode) {
        envelopeScreen.parentNode.removeChild(envelopeScreen);
      }
    }, 1000);
  }

  // Lock body scroll while envelope screen is active
  document.body.style.overflow = 'hidden';

  waxSeal.addEventListener('click', openEnvelope);
  waxSeal.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  /* =================================================================
     MUSIC CONTROL
     ================================================================= */
  let musicPlaying = false;
  let musicMuted = false;

  function startMusic() {
    if (prefersReducedMotion) return; // Respect reduced motion for autoplay
    if (!weddingAudio) return;
    weddingAudio.volume = 0.35;
    const playPromise = weddingAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(function () {
        musicPlaying = true;
        musicBtn.setAttribute('aria-pressed', 'true');
        musicBtn.setAttribute('aria-label', 'Pause wedding music');
      }).catch(function () {
        // Autoplay blocked or file missing — keep button ready for manual toggle
        musicPlaying = false;
        musicBtn.setAttribute('aria-pressed', 'false');
      });
    }
  }

  function toggleMusic() {
    if (!weddingAudio) return;
    if (musicPlaying) {
      weddingAudio.pause();
      musicPlaying = false;
      musicBtn.setAttribute('aria-pressed', 'false');
      musicBtn.setAttribute('aria-label', 'Play wedding music');
    } else {
      if (musicMuted) {
        weddingAudio.muted = false;
        musicMuted = false;
      }
      const playPromise = weddingAudio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(function () {
          musicPlaying = true;
          musicBtn.setAttribute('aria-pressed', 'true');
          musicBtn.setAttribute('aria-label', 'Pause wedding music');
        }).catch(function () {
          showToast('Unable to play music — check the audio file.');
        });
      }
    }
  }

  // Long-press / right-click to mute (extra affordance)
  function toggleMute() {
    if (!weddingAudio) return;
    musicMuted = !musicMuted;
    weddingAudio.muted = musicMuted;
    showToast(musicMuted ? 'Music muted' : 'Music unmuted');
  }

  musicBtn.addEventListener('click', toggleMusic);
  musicBtn.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    toggleMute();
  });

  /* =================================================================
     COUNTDOWN
     ================================================================= */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  let prevSecs = -1;

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateCountdown() {
    const target = new Date(weddingConfig.weddingDate).getTime();
    const now = Date.now();
    let diff = target - now;

    if (diff < 0) diff = 0;

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (cdDays) cdDays.textContent = pad(Math.min(days, 9999));
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMins) cdMins.textContent = pad(mins);

    if (cdSecs) {
      cdSecs.textContent = pad(secs);
      if (secs !== prevSecs) {
        cdSecs.classList.remove('tick');
        void cdSecs.offsetWidth;
        cdSecs.classList.add('tick');
        prevSecs = secs;
      }
    }

    if (diff === 0) {
      // Wedding day has arrived
      if (cdDays && cdDays.textContent === '00') {
        // Could show a "Today is the day" message
      }
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =================================================================
     SCROLL REVEAL (Intersection Observer)
     ================================================================= */
  function setupRevealObserver() {
    const revealEls = document.querySelectorAll('.reveal[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          entry.target.style.setProperty('--reveal-delay', delay + 'ms');
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* =================================================================
     NAVIGATION
     ================================================================= */
  function openMobileMenu() {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    if (expanded) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  document.querySelectorAll('[data-close-menu]').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close mobile menu on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (mobileMenu.classList.contains('open')) closeMobileMenu();
      if (lightbox.classList.contains('open')) closeLightbox();
    }
  });

  // Smooth scroll for nav links (native smooth-scroll via CSS handles most;
  // here we ensure the sticky header doesn't cover section tops)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const headerH = navHeader ? navHeader.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 12;
      window.scrollTo({ top: top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  // Nav background on scroll + active link highlighting
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        if (navHeader) {
          if (window.pageYOffset > 40) {
            navHeader.classList.add('scrolled');
          } else {
            navHeader.classList.remove('scrolled');
          }
        }
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }

  function updateActiveNav() {
    const sections = ['hero', 'story', 'wedding', 'gallery', 'venue', 'rsvp'];
    let current = 'hero';
    const scrollPos = window.pageYOffset + (navHeader ? navHeader.offsetHeight : 0) + 80;

    for (let i = 0; i < sections.length; i++) {
      const el = document.getElementById(sections[i]);
      if (el && el.offsetTop <= scrollPos) {
        current = sections[i];
      }
    }

    document.querySelectorAll('.nav-link').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* =================================================================
     GALLERY
     ================================================================= */
  function buildGallery() {
    if (!galleryGrid) return;
    const frag = document.createDocumentFragment();
    galleryImages.forEach(function (img, index) {
      const item = document.createElement('button');
      item.className = 'gallery-item' + (img.span ? ' ' + img.span : '');
      item.type = 'button';
      item.setAttribute('aria-label', 'View image: ' + img.alt);
      item.dataset.index = String(index);

      const pic = document.createElement('picture');
      const webpSrc = img.src;
      const jpgSrc = img.src.replace(/\.webp$/, '.jpg');

      const sourceWebp = document.createElement('source');
      sourceWebp.setAttribute('srcset', jpgSrc);
      sourceWebp.setAttribute('type', 'image/jpeg');

      const image = document.createElement('img');
      image.src = webpSrc;
      image.alt = img.alt;
      image.loading = 'lazy';
      image.decoding = 'async';

      pic.appendChild(sourceWebp);
      pic.appendChild(image);

      const zoomIcon = document.createElement('span');
      zoomIcon.className = 'gallery-zoom-icon';
      zoomIcon.setAttribute('aria-hidden', 'true');
      zoomIcon.textContent = '⤢';

      item.appendChild(pic);
      item.appendChild(zoomIcon);

      item.addEventListener('click', function () {
        openLightbox(index);
      });

      frag.appendChild(item);
    });
    galleryGrid.appendChild(frag);
  }

  buildGallery();

  /* =================================================================
     LIGHTBOX
     ================================================================= */
  let currentLbIndex = 0;

  function openLightbox(index) {
    currentLbIndex = index;
    showLightboxImage();
    lightbox.classList.add('open');
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    // Focus close button for accessibility
    setTimeout(function () { lbClose.focus(); }, 100);
  }

  function showLightboxImage() {
    const img = galleryImages[currentLbIndex];
    if (!img) return;
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.alt;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () { lightbox.hidden = true; }, 350);
  }

  function nextLightbox() {
    currentLbIndex = (currentLbIndex + 1) % galleryImages.length;
    lbImg.style.opacity = '0';
    setTimeout(function () {
      showLightboxImage();
      lbImg.style.opacity = '';
    }, 150);
  }

  function prevLightbox() {
    currentLbIndex = (currentLbIndex - 1 + galleryImages.length) % galleryImages.length;
    lbImg.style.opacity = '0';
    setTimeout(function () {
      showLightboxImage();
      lbImg.style.opacity = '';
    }, 150);
  }

  lbClose.addEventListener('click', closeLightbox);
  lbNext.addEventListener('click', nextLightbox);
  lbPrev.addEventListener('click', prevLightbox);

  // Click backdrop to close
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Lightbox keyboard nav
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowRight') nextLightbox();
    else if (e.key === 'ArrowLeft') prevLightbox();
  });

  // Touch swipe support for lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextLightbox();
      else prevLightbox();
    }
  }, { passive: true });

  /* =================================================================
     VENUE / GOOGLE MAPS
     ================================================================= */
  function setupVenue() {
    if (!viewLocationBtn) return;
    if (weddingConfig.googleMapsUrl && weddingConfig.googleMapsUrl.trim() !== '') {
      viewLocationBtn.disabled = false;
      viewLocationBtn.addEventListener('click', function () {
        window.open(weddingConfig.googleMapsUrl, '_blank', 'noopener,noreferrer');
      });
    } else {
      viewLocationBtn.disabled = true;
      if (venueNote) venueNote.hidden = false;
    }
  }

  setupVenue();

  /* =================================================================
     RSVP
     ================================================================= */
  function setupRSVP() {
    // Show "coming soon" note if WhatsApp number is empty
    if (!weddingConfig.rsvpWhatsApp || weddingConfig.rsvpWhatsApp.trim() === '') {
      if (rsvpNote) rsvpNote.hidden = false;
    } else {
      if (rsvpNote) rsvpNote.hidden = true;
    }

    rsvpYes.addEventListener('click', function () {
      if (weddingConfig.rsvpWhatsApp && weddingConfig.rsvpWhatsApp.trim() !== '') {
        const msg = encodeURIComponent(
          'Hi! ' + weddingConfig.groomName + ' & ' + weddingConfig.brideName +
          ', I am delighted to confirm I will attend your wedding. ' +
          'See you on the big day! ❤'
        );
        const phone = weddingConfig.rsvpWhatsApp.replace(/[^0-9]/g, '');
        window.open('https://wa.me/' + phone + '?text=' + msg, '_blank', 'noopener,noreferrer');
        rsvpStatus.textContent = 'Thank you! We can\u2019t wait to celebrate with you. ❤';
        rsvpStatus.className = 'rsvp-status yes';
      } else {
        rsvpStatus.textContent = 'Thank you! RSVP details coming soon. ❤';
        rsvpStatus.className = 'rsvp-status yes';
      }
      showToast('Thank you for your response!');
    });

    rsvpNo.addEventListener('click', function () {
      if (weddingConfig.rsvpWhatsApp && weddingConfig.rsvpWhatsApp.trim() !== '') {
        const msg = encodeURIComponent(
          'Hi! ' + weddingConfig.groomName + ' & ' + weddingConfig.brideName +
          ', sadly I won\u2019t be able to attend, but I wish you a lifetime of happiness. ❤'
        );
        const phone = weddingConfig.rsvpWhatsApp.replace(/[^0-9]/g, '');
        window.open('https://wa.me/' + phone + '?text=' + msg, '_blank', 'noopener,noreferrer');
        rsvpStatus.textContent = 'We\u2019ll miss you — thank you for letting us know.';
        rsvpStatus.className = 'rsvp-status no';
      } else {
        rsvpStatus.textContent = 'We\u2019ll miss you — thank you for letting us know.';
        rsvpStatus.className = 'rsvp-status no';
      }
    });
  }

  setupRSVP();

  /* =================================================================
     SHARE
     ================================================================= */
  function getShareData() {
    return {
      title: weddingConfig.groomName + ' & ' + weddingConfig.brideName + ' — Royal Wedding 2027',
      text: 'You\u2019re invited to ' + weddingConfig.groomName + ' & ' + weddingConfig.brideName +
            '\u2019s royal Indian wedding invitation. Join us in 2027!',
      url: window.location.href
    };
  }

  shareBtn.addEventListener('click', async function () {
    const data = getShareData();
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          showToast('Sharing cancelled.');
        }
      }
    } else {
      // Fallback to copy
      copyLink();
    }
  });

  shareCopyBtn.addEventListener('click', copyLink);

  async function copyLink() {
    const url = window.location.href;
    const text = data_text(getShareData()) + ' ' + url;
    function data_text(d) { return d.text; }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        // Legacy fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast('Invitation link copied! 💌');
    } catch (err) {
      showToast('Could not copy link — please copy manually.');
    }
  }

  /* =================================================================
     INITIAL ONLOAD
     ================================================================= */
  // Apply reduced-motion: skip particles
  if (prefersReducedMotion) {
    document.querySelectorAll('.particle, .petal').forEach(function (el) { el.remove(); });
  }

  // Set document title dynamically
  document.title = weddingConfig.groomName + ' & ' + weddingConfig.brideName + ' — Royal Wedding Invitation ' + weddingConfig.weddingYear;

  // Prevent context menu on images (discourage casual saving) — optional, kept light
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('contextmenu', function (e) {
      // Allow on gallery so users can save if they want
    });
  });

  // Expose config for easy debugging / customization from console
  window.weddingConfig = weddingConfig;

})();
