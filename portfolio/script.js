/**
 * ============================================================================
 * LAKSHAY SONI — PORTFOLIO SCRIPT
 * Lightweight, vanilla JavaScript for subtle interactions and accessibility.
 * No external libraries or heavy dependencies.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. MOBILE NAVIGATION TOGGLE
  // Opens and closes the mobile nav menu when the button is tapped.
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('open');
      menuToggle.textContent = isExpanded ? 'Menu' : 'Close';
    });

    // Close mobile menu whenever a navigation link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.textContent = 'Menu';
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 2. ACTIVE NAVIGATION INDICATOR (SCROLL SPY)
  // Highlights the current section in the nav as the user scrolls.
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('.portfolio-section[id]');

  const highlightNavOnScroll = () => {
    const scrollPos = window.scrollY + 160;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });
  highlightNavOnScroll(); // Initial check on page load

  // --------------------------------------------------------------------------
  // 3. SUBTLE SCROLL REVEAL ANIMATION
  // Uses IntersectionObserver to gently fade-in sections as they enter the screen.
  // Automatically skipped if the user has requested reduced motion.
  // --------------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Reveal only once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // If reduced motion is active or IntersectionObserver is unsupported, reveal all immediately
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }
});
