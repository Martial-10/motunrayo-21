/* ============================================================
   MOTUNRAYO'S 21ST — SCRIPT
   Handles: preloader, nav, countdown, gallery/lightbox,
   scroll reveals, floating petals, music toggle, heart rain
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. PRELOADER
  --------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('hidden'), 900);
    });
    // Fallback in case 'load' fires very late (slow external images)
    setTimeout(() => preloader.classList.add('hidden'), 3200);
  }

  /* ---------------------------------------------------------
     2. STICKY NAVBAR + MOBILE MENU
  --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------------------------------------
     3. SCROLL-TRIGGERED REVEAL ANIMATIONS
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------------------------------------------------------
     4. LIVE COUNTDOWN TO DECEMBER 1, 2026
  --------------------------------------------------------- */
  const countdownNote = document.getElementById('countdownNote');
  const targetDate = new Date('2026-12-01T00:00:00');

  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-mins');
  const sEl = document.getElementById('cd-secs');

  function pad(num) { return String(num).padStart(2, '0'); }

  function updateCountdown() {
    if (!dEl) return; // countdown not present on this page
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      dEl.textContent = '00';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      if (countdownNote) {
        countdownNote.textContent = "🎉 It's here — Happy 21st Birthday, Motunrayo!";
        countdownNote.classList.add('arrived');
      }
      clearInterval(countdownInterval);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
  }

  updateCountdown();
  const countdownInterval = setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------
     5. GALLERY LIGHTBOX
  --------------------------------------------------------- */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    lightboxCaption.textContent = item.dataset.caption || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (galleryItems.length && lightbox) {
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
    });
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => openLightbox(currentIndex - 1));
    lightboxNext.addEventListener('click', () => openLightbox(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
    });
  }

  /* ---------------------------------------------------------
     6. FLOATING PETALS (hero ambient animation)
  --------------------------------------------------------- */
  const petalsContainer = document.getElementById('petals');
  if (petalsContainer) {
    const petalCount = window.innerWidth < 720 ? 10 : 18;
    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      const size = 8 + Math.random() * 14;
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty('--drift', `${(Math.random() - 0.5) * 160}px`);
      petal.style.animationDuration = `${9 + Math.random() * 10}s`;
      petal.style.animationDelay = `${Math.random() * 10}s`;
      petal.style.opacity = String(0.35 + Math.random() * 0.35);
      petalsContainer.appendChild(petal);
    }
  }

  /* ---------------------------------------------------------
     7. BACKGROUND MUSIC TOGGLE
  --------------------------------------------------------- */
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');

  if (musicToggle && bgMusic) {
    bgMusic.volume = 0.35;
    musicToggle.addEventListener('click', () => {
      const isPlaying = musicToggle.classList.contains('playing');
      if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.setAttribute('aria-pressed', 'false');
      } else {
        bgMusic.play().catch(() => {
          console.info('Playback requires a user gesture or a valid audio source.');
        });
        musicToggle.classList.add('playing');
        musicToggle.setAttribute('aria-pressed', 'true');
      }
    });
  }

  /* ---------------------------------------------------------
     9. HEART RAIN (message.html ambient animation)
  --------------------------------------------------------- */
  const heartRain = document.getElementById('heartRain');
  if (heartRain) {
    const heartCount = window.innerWidth < 720 ? 8 : 14;
    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement('div');
      heart.textContent = i % 2 === 0 ? '✨' : '🤍';
      heart.style.position = 'absolute';
      heart.style.top = '-40px';
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${12 + Math.random() * 14}px`;
      heart.style.opacity = String(0.25 + Math.random() * 0.4);
      heart.style.animation = `heart-fall ${10 + Math.random() * 8}s linear infinite`;
      heart.style.animationDelay = `${Math.random() * 12}s`;
      heartRain.appendChild(heart);
    }

    // Inject the keyframes for the heart rain since they're page-specific
    const style = document.createElement('style');
    style.textContent = `
      @keyframes heart-fall {
        0% { transform: translateY(0) rotate(0deg); }
        100% { transform: translateY(110vh) rotate(180deg); }
      }
    `;
    document.head.appendChild(style);
  }

});
