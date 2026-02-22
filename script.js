document.addEventListener('DOMContentLoaded', () => {

  // ===== PRELOADER =====
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('preloader').classList.add('loaded');
    }, 800);
  });

  // ===== NAVBAR =====
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  function updateActiveLink() {
    const scrollPos = window.scrollY + 150;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', () => {
    updateNavbar();
    updateActiveLink();
  }, { passive: true });

  updateNavbar();

  // ===== MOBILE MENU =====
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburger = mobileBtn.querySelector('.hamburger');

  mobileBtn.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('mobile-menu-hidden');
    mobileMenu.classList.toggle('mobile-menu-visible');
  });

  document.querySelectorAll('.mobile-nav-link, #mobile-menu a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.add('mobile-menu-hidden');
      mobileMenu.classList.remove('mobile-menu-visible');
    });
  });

  // ===== SCROLL REVEAL =====
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== MENU TABS =====
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuItems = document.querySelectorAll('.menu-item');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      menuItems.forEach((item, i) => {
        if (item.dataset.category === category) {
          item.classList.remove('hidden');
          item.style.animation = 'none';
          item.offsetHeight; // reflow
          item.style.animation = `fadeInItem 0.4s ease ${i * 0.05}s forwards`;
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ===== REVIEWS CAROUSEL =====
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('review-prev');
  const nextBtn = document.getElementById('review-next');
  let currentSlide = 0;

  function getVisibleCards() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function getTotalSlides() {
    const cards = track.querySelectorAll('.review-card');
    return Math.max(0, cards.length - getVisibleCards());
  }

  function moveCarousel() {
    const cardWidth = track.querySelector('.review-card').offsetWidth;
    track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  }

  nextBtn.addEventListener('click', () => {
    if (currentSlide < getTotalSlides()) {
      currentSlide++;
    } else {
      currentSlide = 0;
    }
    moveCarousel();
  });

  prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
      currentSlide--;
    } else {
      currentSlide = getTotalSlides();
    }
    moveCarousel();
  });

  let autoSlide = setInterval(() => {
    if (currentSlide < getTotalSlides()) {
      currentSlide++;
    } else {
      currentSlide = 0;
    }
    moveCarousel();
  }, 4500);

  [prevBtn, nextBtn].forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(autoSlide);
      autoSlide = setInterval(() => {
        if (currentSlide < getTotalSlides()) currentSlide++;
        else currentSlide = 0;
        moveCarousel();
      }, 4500);
    });
  });

  window.addEventListener('resize', () => {
    currentSlide = Math.min(currentSlide, getTotalSlides());
    moveCarousel();
  });

  // Touch swipe for carousel
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentSlide < getTotalSlides()) {
        currentSlide++;
      } else if (diff < 0 && currentSlide > 0) {
        currentSlide--;
      }
      moveCarousel();
    }
  }, { passive: true });

  // ===== GALLERY LIGHTBOX =====
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close"><i class="fas fa-times"></i></button>
    <img src="" alt="">
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('img');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      const alt = item.querySelector('img').alt;
      lightboxImg.src = src.replace('w=400', 'w=1200').replace('w=600', 'w=1200');
      lightboxImg.alt = alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
  });

  lightbox.addEventListener('click', closeLightbox);
  lightboxImg.addEventListener('click', e => e.stopPropagation());

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ===== RESERVATION FORM =====
  const form = document.getElementById('reservation-form');
  const successUI = document.getElementById('reservation-success');
  const dateInput = document.getElementById('res-date');

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  const CAFE_WHATSAPP = '918291279654';

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('res-name').value.trim();
    const phone = document.getElementById('res-phone').value.trim();
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    const note = document.getElementById('res-note').value.trim();

    const dateObj = new Date(date + 'T00:00:00');
    const formattedDate = dateObj.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const [h, m] = time.split(':');
    const hour = parseInt(h);
    const formattedTime = `${hour > 12 ? hour - 12 : hour}:${m} ${hour >= 12 ? 'PM' : 'AM'}`;

    const whatsappMessage = [
      '*Table Reservation - OT\'s Cafe & Bar*',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Date: ' + formattedDate,
      'Time: ' + formattedTime,
      'Guests: ' + guests + (parseInt(guests) === 1 ? ' Person' : ' People'),
      note ? 'Special Request: ' + note : ''
    ].filter(Boolean).join('\n');

    const whatsappUrl = 'https://wa.me/' + CAFE_WHATSAPP + '?text=' + encodeURIComponent(whatsappMessage);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    document.getElementById('confirm-name').textContent = name;
    document.getElementById('confirm-details').textContent =
      `${formattedDate} at ${formattedTime} — ${guests} ${parseInt(guests) === 1 ? 'Guest' : 'Guests'}`;

    form.classList.add('hidden');
    successUI.classList.remove('hidden');
    successUI.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('new-reservation-btn').addEventListener('click', () => {
    form.reset();
    form.classList.remove('hidden');
    successUI.classList.add('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // ===== SMOOTH ANCHOR SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== PARALLAX SUBTLE EFFECT =====
  const heroBg = document.querySelector('.hero-video');
  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      if (scroll < window.innerHeight) {
        heroBg.style.transform = `scale(${1 + scroll * 0.0001}) translateY(${scroll * 0.3}px)`;
      }
    }, { passive: true });
  }

});
