/**
 * Thiranex SPA - Navigation & Theme UI Component
 * Manages accessibility settings (theme, focus traps for mobile navigation drawer)
 */

export function initNavigation() {
  initTheme();
  initMobileMenu();
}

function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  // Retrieve saved theme safely
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('theme');
  } catch (e) {
    console.warn('localStorage is restricted:', e);
  }
  
  const isLight = savedTheme === 'light';
  if (isLight) {
    document.body.classList.add('light-theme');
    updateThemeButton(true);
  } else {
    document.body.classList.remove('light-theme');
    updateThemeButton(false);
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentlyLight = document.body.classList.toggle('light-theme');
    try {
      localStorage.setItem('theme', currentlyLight ? 'light' : 'dark');
    } catch (e) {
      console.warn('localStorage write failed:', e);
    }
    updateThemeButton(currentlyLight);
    
    // Announce theme change to screen readers
    announceToScreenReader(`Theme changed to ${currentlyLight ? 'Light' : 'Dark'} mode`);
  });
}

function updateThemeButton(isLight) {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  
  btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
}

function initMobileMenu() {
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links-list');
  if (!menuBtn || !navLinks) return;

  const links = navLinks.querySelectorAll('a');

  function toggleMenu(forceClose = false) {
    const isOpen = forceClose ? false : menuBtn.getAttribute('aria-expanded') === 'false';
    
    menuBtn.setAttribute('aria-expanded', isOpen);
    navLinks.classList.toggle('open', isOpen);
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Shift focus to the first nav link in the list when opened
      setTimeout(() => links[0]?.focus(), 100);
      document.addEventListener('keydown', trapMenuFocus);
    } else {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', trapMenuFocus);
    }
  }

  // Keyboard Navigation: Trap focus inside menu when open
  function trapMenuFocus(e) {
    if (e.key !== 'Tab') return;
    
    const focusable = [menuBtn, ...links];
    const firstFocusable = focusable[0];
    const lastFocusable = focusable[focusable.length - 1];

    if (e.shiftKey) { // Backwards
      if (document.activeElement === firstFocusable) {
        lastFocusable.focus();
        e.preventDefault();
      }
    } else { // Forwards
      if (document.activeElement === lastFocusable) {
        firstFocusable.focus();
        e.preventDefault();
      }
    }
  }

  menuBtn.addEventListener('click', () => toggleMenu());

  // Close menu on selecting a link (for SPA)
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (menuBtn.getAttribute('aria-expanded') === 'true') {
        toggleMenu(true);
        menuBtn.focus();
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      toggleMenu(true);
      menuBtn.focus();
    }
  });

  // Handle window resizing
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && menuBtn.getAttribute('aria-expanded') === 'true') {
      toggleMenu(true);
    }
  });
}

function announceToScreenReader(message) {
  let announcer = document.getElementById('sr-announcer');
  if (!announcer) return;
  
  announcer.textContent = '';
  setTimeout(() => {
    announcer.textContent = message;
  }, 100);
}
