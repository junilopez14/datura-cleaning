(() => {
  'use strict';

  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const desktopQuery = window.matchMedia('(min-width: 68rem)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastFocusedElement = null;

  const setHeaderState = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  const focusableElements = () => {
    if (!menu) return [];
    return [...menu.querySelectorAll('a[href], button:not([disabled])')]
      .filter((element) => element.offsetParent !== null);
  };

  const openMenu = () => {
    if (!menu || !menuToggle || desktopQuery.matches) return;
    lastFocusedElement = document.activeElement;
    menu.classList.add('is-open');
    document.body.classList.add('nav-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
    requestAnimationFrame(() => focusableElements()[0]?.focus());
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (!menu || !menuToggle) return;
    menu.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    if (restoreFocus && lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  };

  if (menu && menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenu({ restoreFocus: true }) : openMenu();
    });

    menu.addEventListener('click', (event) => {
      if (event.target === menu || event.target.closest('a')) closeMenu();
    });

    document.addEventListener('pointerdown', (event) => {
      if (!menu.classList.contains('is-open')) return;
      if (!menu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (!menu.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu({ restoreFocus: true });
        return;
      }

      if (event.key !== 'Tab') return;
      const items = focusableElements();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    desktopQuery.addEventListener('change', (event) => {
      if (event.matches) closeMenu();
    });
  }

  const revealElements = document.querySelectorAll('.reveal:not(.is-visible)');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  const sections = document.querySelectorAll('main section[id]');
  const navigationLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  if ('IntersectionObserver' in window && sections.length && navigationLinks.length) {
    const activeSectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;

      navigationLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${visible.target.id}`;
        if (isCurrent) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-25% 0px -62% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => activeSectionObserver.observe(section));
  }

  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('[data-carousel-track]');
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const previousButton = carousel.querySelector('[data-carousel-prev]');
    const nextButton = carousel.querySelector('[data-carousel-next]');
    const dotsContainer = carousel.querySelector('[data-carousel-dots]');
    const status = carousel.querySelector('[data-carousel-status]');
    let activeIndex = 0;
    let scrollFrame = null;
    let touchStartX = 0;
    let touchStartY = 0;

    if (!track || slides.length === 0) return;

    const getSlideLeft = (index) => slides[index]?.offsetLeft ?? 0;

    const updateCarousel = (index, announce = true) => {
      activeIndex = Math.max(0, Math.min(index, slides.length - 1));
      dotsContainer?.querySelectorAll('.carousel-dot').forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === activeIndex);
        dot.setAttribute('aria-current', dotIndex === activeIndex ? 'true' : 'false');
      });
      if (status && announce) status.textContent = `Imagen ${activeIndex + 1} de ${slides.length}`;
    };

    const goToSlide = (index, announce = true) => {
      const targetIndex = (index + slides.length) % slides.length;
      track.scrollTo({
        left: getSlideLeft(targetIndex),
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
      });
      updateCarousel(targetIndex, announce);
    };

    slides.forEach((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Ir a la imagen ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer?.appendChild(dot);
    });

    updateCarousel(0, false);

    previousButton?.addEventListener('click', () => goToSlide(activeIndex - 1));
    nextButton?.addEventListener('click', () => goToSlide(activeIndex + 1));

    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(activeIndex + 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToSlide(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToSlide(slides.length - 1);
      }
    });

    track.addEventListener('scroll', () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const nearestIndex = slides.reduce((nearest, slide, index) => {
          const currentDistance = Math.abs(track.scrollLeft - slide.offsetLeft);
          const nearestDistance = Math.abs(track.scrollLeft - slides[nearest].offsetLeft);
          return currentDistance < nearestDistance ? index : nearest;
        }, 0);
        if (nearestIndex !== activeIndex) updateCarousel(nearestIndex, false);
      });
    }, { passive: true });

    track.addEventListener('touchstart', (event) => {
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    }, { passive: true });

    track.addEventListener('touchend', (event) => {
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      const deltaY = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
        goToSlide(activeIndex + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });

    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => goToSlide(activeIndex, false), 120);
    }, { passive: true });
  });

  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
})();
