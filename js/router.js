/**
 * Thiranex SPA Router - Client-Side History Routing Engine
 * Extends accessibility practices on route transitions.
 * Support base path dynamically for subdirectory hosting (like GitHub Pages).
 */
export class Router {
  constructor(routes) {
    this.routes = routes;
    this.currentView = null;
    
    // Check if hosted on a subdirectory (e.g. GitHub Pages)
    const isGitHubPages = window.location.hostname.endsWith('github.io');
    if (isGitHubPages) {
      const segments = window.location.pathname.split('/');
      // segment[0] is empty, segment[1] is the repo name (e.g., 'Thiranex_project')
      this.basePath = '/' + segments[1];
    } else {
      this.basePath = '';
    }
    
    // Intercept clicks on links globally
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a');
      if (anchor && anchor.hasAttribute('data-link')) {
        e.preventDefault();
        let href = anchor.getAttribute('href');
        
        // Strip basePath if already present in href to avoid double prefixing
        if (this.basePath && href.startsWith(this.basePath)) {
          href = href.slice(this.basePath.length);
        }
        
        this.navigate(href);
      }
    });

    // Handle back/forward navigation
    window.addEventListener('popstate', () => {
      this.handleRoute();
    });
  }

  // Programmatic navigation
  navigate(url) {
    // Prepend basePath if routing on subdirectory
    const targetUrl = (this.basePath && !url.startsWith(this.basePath)) ? (this.basePath + url) : url;
    window.history.pushState(null, null, targetUrl);
    this.handleRoute();
  }

  async handleRoute() {
    let path = window.location.pathname;
    
    // Strip basePath if present
    if (this.basePath && path.startsWith(this.basePath)) {
      path = path.slice(this.basePath.length);
    }

    // Normalize empty path to root
    if (!path || path === '') {
      path = '/';
    }

    // Strip trailing slashes to normalize paths, except for root
    if (path.length > 1 && path.endsWith('/')) {
      path = path.slice(0, -1);
    }

    // Direct routing match
    let route = this.routes[path];
    
    // Fallback to Home if route not found (SPA behavior)
    if (!route) {
      route = this.routes['/'];
    }

    // Call destroy on the previous view to clean up listeners/timers
    if (this.currentView && typeof this.currentView.destroy === 'function') {
      try {
        this.currentView.destroy();
      } catch (err) {
        console.error('Error destroying view:', err);
      }
    }

    const mainElement = document.getElementById('main-content');
    if (!mainElement) return;

    // Reset container classes
    mainElement.classList.remove('fade-in');
    
    // Load and render view
    try {
      this.currentView = route.view;
      
      // Inject the view's HTML template
      mainElement.innerHTML = this.currentView.template();
      
      // Force repaint to trigger CSS animation
      void mainElement.offsetWidth;
      mainElement.classList.add('fade-in');
      
      // Initialize view specific javascript logic
      if (typeof this.currentView.init === 'function') {
        await this.currentView.init(this);
      }

      // 1. Accessibility: Update document title
      document.title = `${route.title} | Thiranex Portfolio`;

      // 2. Accessibility: Announce route load to screen readers
      this.announceToScreenReader(`${route.title} page loaded.`);

      // 3. Accessibility: Move keyboard focus to main content zone
      mainElement.focus();

      // 4. Accessibility & UX: Scroll window to top
      window.scrollTo(0, 0);

      // Update active state in Navigation menus
      this.updateActiveNavLinks(path);

      // Close mobile menu drawer automatically on route change
      const menuBtn = document.getElementById('menu-toggle');
      const navLinks = document.getElementById('nav-links-list');
      if (menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') {
        menuBtn.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }

    } catch (err) {
      console.error('Error loading view:', err);
      mainElement.innerHTML = `
        <section class="section">
          <div class="card error-card">
            <h3>Component Error</h3>
            <p>An unexpected error occurred while loading this view.</p>
          </div>
        </section>
      `;
    }
  }

  updateActiveNavLinks(currentPath) {
    const links = document.querySelectorAll('#nav-links-list a');
    links.forEach(link => {
      let href = link.getAttribute('href');
      
      // Strip basePath if present for comparison
      if (this.basePath && href.startsWith(this.basePath)) {
        href = href.slice(this.basePath.length);
      }
      
      // Match active path
      if (href === currentPath) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  announceToScreenReader(message) {
    const announcer = document.getElementById('sr-announcer');
    if (!announcer) return;
    
    announcer.textContent = '';
    setTimeout(() => {
      announcer.textContent = message;
    }, 100);
  }
}
