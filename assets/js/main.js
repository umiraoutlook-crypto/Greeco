/**
 * GREECO HOSPITALITY – Minimalist Single-Page Website
 * Main JavaScript Controller
 * 3-Second Animated Preloader, Centered Header, Scrollable Fade Animations & WhatsApp Enquiry
 */

const GREECO_WA_PHONE = '918943672620';

document.addEventListener('DOMContentLoaded', () => {
  initPagePreloader();
  initMobileMenu();
  initHeaderScroll();
  initScrollSpy();
  initScrollFadeAnimations();
  initProductEnquiryActions();
  initContactWhatsAppActions();
  initGreecoWhatsAppWidget();
  initBackToTop();
  updateCopyrightYear();
});

/* ==========================================================================
   1. 3-SECOND ANIMATED LOGO PRELOADER (INITIAL VISIT & PAGE RELOAD)
   ========================================================================== */
function initPagePreloader() {
  const preloader = document.getElementById('sitePreloader');
  if (!preloader) return;

  // Lock scrolling during splash loading screen
  document.body.classList.add('loading-lock');

  // Exactly 3 seconds (3000ms) animation loading for first visit and every reload
  const LOADING_DURATION_MS = 3000;

  setTimeout(() => {
    preloader.classList.add('fade-out');
    document.body.classList.remove('loading-lock');

    // Trigger hero left-right merging animation as preloader lifts
    const heroElements = document.querySelectorAll(
      '#home .anim-merge-left, #home .anim-merge-right, #home .anim-fade-up, #home .scroll-fade'
    );
    heroElements.forEach(el => {
      el.classList.add('in-view');
      el.classList.remove('out-view');
    });

    setTimeout(() => {
      preloader.style.display = 'none';
      preloader.setAttribute('aria-hidden', 'true');
    }, 650);
  }, LOADING_DURATION_MS);
}

/* ==========================================================================
   2. MOBILE MENU TOGGLE WITH BACKDROP
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('mainNav');
  const backdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  function openMenu() {
    navMenu.classList.add('open');
    if (backdrop) backdrop.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  const mobileCta = navMenu.querySelector('.mobile-cta-btn');
  if (mobileCta) {
    mobileCta.addEventListener('click', () => {
      closeMenu();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   3. HEADER SCROLL SHADOW
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 25) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ==========================================================================
   4. SCROLL SPY FOR ACTIVE NAV LINK
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (currentId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    }
  }, { passive: true });
}

/* ==========================================================================
   5. SCROLLABLE MERGING & FADE IN / FADE OUT ANIMATION (ALL SECTIONS)
   Left/Right Inward Merging, Smooth Bidirectional Fading as User Scrolls
   ========================================================================== */
function initScrollFadeAnimations() {
  const elements = document.querySelectorAll(
    '.anim-merge-left, ' +
    '.anim-merge-right, ' +
    '.anim-fade-up, ' +
    '.anim-fade, ' +
    '.scroll-fade'
  );

  if (!elements.length) return;

  // Use IntersectionObserver with subtle margins for silky smooth entry & exit
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Enters viewport: smoothly merge into center and fade in
        entry.target.classList.add('in-view');
        entry.target.classList.remove('out-view');
      } else {
        // Exits viewport: smoothly fade out and retreat in its direction
        entry.target.classList.remove('in-view');
        entry.target.classList.add('out-view');
      }
    });
  }, observerOptions);

  elements.forEach(el => {
    observer.observe(el);
  });
}

/* ==========================================================================
   6. PRODUCT ENQUIRY: MINIMAL CUSTOMER TEXT (NO IMAGES, NO EMOJIS)
   ========================================================================== */
function initProductEnquiryActions() {
  const enquiryButtons = document.querySelectorAll('[data-enquire-product]');

  enquiryButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productName = btn.getAttribute('data-enquire-product') || 'Custom Packaging';
      openProductWhatsAppEnquiry(productName);
    });
  });
}

function openProductWhatsAppEnquiry(productName) {
  // Minimal, professional text purely from customer perspective - NO emojis, NO images
  const message = `Hello Greeco Hospitality, I would like to enquire about ${productName}. Please share pricing, minimum order quantity, and packaging details.`;
  const waUrl = `https://wa.me/${GREECO_WA_PHONE}?text=${encodeURIComponent(message)}`;

  // Open native Greeco WhatsApp chat widget with prefilled product message
  if (typeof openGreecoWhatsAppPopup === 'function') {
    openGreecoWhatsAppPopup(message);
  }

  // Directly navigate to WhatsApp universally across iOS, Android, and Desktop
  const link = document.createElement('a');
  link.href = waUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/* ==========================================================================
   7. GENERAL CONTACT WHATSAPP ACTION (NO IMAGES, NO EMOJIS)
   ========================================================================== */
function initContactWhatsAppActions() {
  const btn = document.getElementById('btnContactWhatsApp');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const message = `Hello Greeco Hospitality, I would like to enquire about your custom packaging solutions.`;
    const waUrl = `https://wa.me/${GREECO_WA_PHONE}?text=${encodeURIComponent(message)}`;

    if (typeof openGreecoWhatsAppPopup === 'function') {
      openGreecoWhatsAppPopup(message);
    }

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

/* ==========================================================================
   8. GREECO HOSPITALITY NATIVE WHATSAPP CHAT WIDGET CONTROLLER
   ========================================================================== */
let openGreecoWhatsAppPopup = null;
let closeGreecoWhatsAppPopup = null;

function initGreecoWhatsAppWidget() {
  const trigger = document.getElementById('greecoWaTrigger');
  const popup = document.getElementById('greecoWaPopup');
  const closeBtn = document.getElementById('greecoWaCloseBtn');
  const form = document.getElementById('greecoWaForm');
  const input = document.getElementById('greecoWaInput');
  const timeEl = document.getElementById('greecoWaBubbleTime');
  const suggestionPills = document.querySelectorAll('.greeco-wa-sugg-pill');

  if (!trigger || !popup) return;

  // Set real-time timestamp for agent greeting
  if (timeEl) {
    const now = new Date();
    timeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  openGreecoWhatsAppPopup = function(customMessage) {
    popup.classList.add('open');
    trigger.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
    popup.setAttribute('aria-hidden', 'false');

    if (customMessage && input) {
      input.value = customMessage;
    }

    // Only auto-focus on desktop; on mobile, prevent virtual keyboard from suddenly obscuring the screen
    if (input && window.innerWidth > 768) {
      setTimeout(() => input.focus(), 250);
    }
  };

  closeGreecoWhatsAppPopup = function() {
    popup.classList.remove('open');
    trigger.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    popup.setAttribute('aria-hidden', 'true');
  };

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (popup.classList.contains('open')) {
      closeGreecoWhatsAppPopup();
    } else {
      openGreecoWhatsAppPopup();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeGreecoWhatsAppPopup();
    });
  }

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (popup.classList.contains('open')) {
      const widget = document.getElementById('greecoWaWidget');
      if (widget && !widget.contains(e.target)) {
        closeGreecoWhatsAppPopup();
      }
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('open')) {
      closeGreecoWhatsAppPopup();
    }
  });

  // Suggestion pill clicks
  suggestionPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      const msg = pill.getAttribute('data-msg');
      if (msg && input) {
        input.value = msg;
        input.focus();
      }
    });
  });

  // Form submission sends to WhatsApp
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const userMsg = input ? input.value.trim() : '';
      const finalMsg = userMsg || 'Hello Greeco Hospitality, I would like to enquire about your custom packaging solutions.';
      const waUrl = `https://wa.me/${GREECO_WA_PHONE}?text=${encodeURIComponent(finalMsg)}`;
      
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  // Allow Ctrl+Enter or Cmd+Enter to send
  if (input) {
    input.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (form) form.requestSubmit();
      }
    });
  }
}

/* ==========================================================================
   8. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   9. COPYRIGHT YEAR
   ========================================================================== */
function updateCopyrightYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
