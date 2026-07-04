/**
 * Thiranex SPA - Projects View
 */
export const ProjectsView = {
  template: () => `
    <section class="section projects-section" aria-labelledby="projects-heading">
      <h1 id="projects-heading">Selected Works</h1>
      <p class="section-lead">A collection of projects engineered with deep performance optimizations and accessibility at their core.</p>
      
      <!-- Accessible Filters Panel -->
      <div class="filter-panel" style="margin-top: 2rem;">
        <h2 id="filter-heading" class="sr-only">Filter Projects</h2>
        <div id="project-filters" class="filter-container" aria-labelledby="filter-heading">
          <button class="filter-btn active" data-filter="all" aria-pressed="true" type="button">All Projects</button>
          <button class="filter-btn" data-filter="dev" aria-pressed="false" type="button">Development</button>
          <button class="filter-btn" data-filter="design" aria-pressed="false" type="button">Design Systems</button>
          <button class="filter-btn" data-filter="audit" aria-pressed="false" type="button">Accessibility Audits</button>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="grid-3" style="margin-top: 2rem;">
        
        <!-- Project 1 (Development) -->
        <article class="card project-card" data-category="dev" aria-labelledby="project-1-title">
          <div class="product-image-wrapper" style="aspect-ratio: 16/10; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-glass); background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 400 220" width="100%" height="auto" aria-label="Graphic showcasing custom interface elements of the e-commerce design" role="img">
              <rect width="100%" height="100%" fill="var(--bg-tertiary)" />
              <rect x="50" y="40" width="300" height="140" rx="10" fill="none" stroke="var(--primary)" stroke-width="4" />
              <circle cx="90" cy="80" r="15" fill="var(--primary)"/>
              <rect x="120" y="70" width="150" height="20" rx="5" fill="var(--border-glass)" />
              <line x1="90" y1="120" x2="310" y2="120" stroke="var(--border-glass)" stroke-width="4"/>
              <line x1="90" y1="140" x2="250" y2="140" stroke="var(--border-glass)" stroke-width="4"/>
            </svg>
          </div>
          <h3 id="project-1-title" style="margin-top: 1.5rem;">Inclusive e-Commerce Portal</h3>
          <p>A high-performance e-commerce catalog featuring fully screen reader accessible checkout workflows and tab-navigable cart systems built from scratch.</p>
          <div class="project-meta">
            <span class="skill-tag" style="margin: 0; padding: 0.25rem 0.75rem; font-size: 0.75rem;">Vanilla JS / SPA</span>
            <div class="project-links">
              <a href="/store" class="project-link" aria-label="View live Capstone E-Commerce store demo" data-link>
                <span>Demo</span>
                <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                </svg>
              </a>
            </div>
          </div>
        </article>

        <!-- Project 2 (Design) -->
        <article class="card project-card" data-category="design" aria-labelledby="project-2-title">
          <div class="product-image-wrapper" style="aspect-ratio: 16/10; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-glass); background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 400 220" width="100%" height="auto" aria-label="Graphic representing structural styling tokens of the A11y UI library" role="img">
              <rect width="100%" height="100%" fill="var(--bg-tertiary)" />
              <polygon points="200,30 330,190 70,190" fill="none" stroke="var(--secondary)" stroke-width="4" />
              <circle cx="200" cy="120" r="30" fill="none" stroke="var(--primary)" stroke-width="4" />
            </svg>
          </div>
          <h3 id="project-2-title" style="margin-top: 1.5rem;">A11y Glass UI Design System</h3>
          <p>A sleek, premium CSS component library using responsive glassmorphism styles designed strictly to WCAG 2.1 AAA color contrast criteria.</p>
          <div class="project-meta">
            <span class="skill-tag" style="margin: 0; padding: 0.25rem 0.75rem; font-size: 0.75rem;">CSS / Design System</span>
            <div class="project-links">
              <a href="https://github.com" class="project-link" aria-label="View A11y Glass UI source code on GitHub" target="_blank" rel="noopener">
                <span>Code</span>
                <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                </svg>
              </a>
            </div>
          </div>
        </article>

        <!-- Project 3 (Audit) -->
        <article class="card project-card" data-category="audit" aria-labelledby="project-3-title">
          <div class="product-image-wrapper" style="aspect-ratio: 16/10; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-glass); background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 400 220" width="100%" height="auto" aria-label="Graphic showing accessibility checkmarks and evaluation meters" role="img">
              <rect width="100%" height="100%" fill="var(--bg-tertiary)" />
              <circle cx="200" cy="110" r="70" fill="none" stroke="var(--accent)" stroke-width="6"/>
              <path d="M170 110 L195 135 L240 85" stroke="var(--accent)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
          </div>
          <h3 id="project-3-title" style="margin-top: 1.5rem;">Financial Console Compliance Audit</h3>
          <p>A full accessibility remediation audit for a massive multi-module analytics platform, correcting keyboard trap bugs and modal aria role bindings.</p>
          <div class="project-meta">
            <span class="skill-tag" style="margin: 0; padding: 0.25rem 0.75rem; font-size: 0.75rem;">Audit / WCAG 2.1</span>
            <div class="project-links">
              <a href="https://github.com" class="project-link" aria-label="View Financial Console Audit report on GitHub" target="_blank" rel="noopener">
                <span>Report</span>
                <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                </svg>
              </a>
            </div>
          </div>
        </article>

        <!-- Project 4 (Development) -->
        <article class="card project-card" data-category="dev" aria-labelledby="project-4-title">
          <div class="product-image-wrapper" style="aspect-ratio: 16/10; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-glass); background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 400 220" width="100%" height="auto" aria-label="Graphic depicting an accessible markdown parser diagram structure" role="img">
              <rect width="100%" height="100%" fill="var(--bg-tertiary)" />
              <rect x="60" y="50" width="280" height="120" rx="6" fill="none" stroke="var(--primary)" stroke-width="4" />
              <text x="90" y="120" fill="var(--text-secondary)" font-family="monospace" font-size="28" font-weight="bold">&lt;article&gt;</text>
            </svg>
          </div>
          <h3 id="project-4-title" style="margin-top: 1.5rem;">Semantic Document Generator</h3>
          <p>A markdown parser that compiles markdown structure directly into high-fidelity semantic HTML elements matching WCAG navigation standards.</p>
          <div class="project-meta">
            <span class="skill-tag" style="margin: 0; padding: 0.25rem 0.75rem; font-size: 0.75rem;">Node.js / Semantic</span>
            <div class="project-links">
              <a href="https://github.com" class="project-link" aria-label="View Semantic Document Generator source code on GitHub" target="_blank" rel="noopener">
                <span>Code</span>
                <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                </svg>
              </a>
            </div>
          </div>
        </article>

        <!-- Project 5 (Development) -->
        <article class="card project-card" data-category="dev" aria-labelledby="project-5-title">
          <div class="product-image-wrapper" style="aspect-ratio: 16/10; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-glass); background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 400 220" width="100%" height="auto" aria-label="Graphic depicting an accessible weather dashboard client interface" role="img">
              <rect width="100%" height="100%" fill="var(--bg-tertiary)" />
              <!-- Cloud -->
              <path d="M150 135h70a25 25 0 0 0 5-49a22 22 0 0 0-41-11a18 18 0 0 0-34 11a19 19 0 0 0 0 49z" fill="none" stroke="var(--primary)" stroke-width="4" stroke-linejoin="round" />
              <!-- Sun behind cloud -->
              <path d="M165 70a18 18 0 1 1 20 20" fill="none" stroke="var(--secondary)" stroke-width="4" />
              <!-- Rain drops -->
              <line x1="160" y1="145" x2="155" y2="155" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" />
              <line x1="180" y1="145" x2="175" y2="155" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" />
              <line x1="200" y1="145" x2="195" y2="155" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" />
            </svg>
          </div>
          <h3 id="project-5-title" style="margin-top: 1.5rem;">Asynchronous Weather Hub</h3>
          <p>A dynamic, real-time dashboard fetching meteorological metrics from a public REST API. Fully keyboard navigable, screen reader optimized, and persisting searches.</p>
          <div class="project-meta">
            <span class="skill-tag" style="margin: 0; padding: 0.25rem 0.75rem; font-size: 0.75rem;">JS / Fetch API</span>
            <div class="project-links">
              <a href="/weather" class="project-link" aria-label="View Weather Dashboard live demo" data-link>
                <span>Demo</span>
                <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                </svg>
              </a>
            </div>
          </div>
        </article>

      </div>
    </section>
  `,
  init: async (router) => {
    // Initialise dynamic project filtering
    const filterContainer = document.getElementById('project-filters');
    const cards = document.querySelectorAll('.project-card');
    if (!filterContainer || cards.length === 0) return;

    const buttons = filterContainer.querySelectorAll('.filter-btn');

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        buttons.forEach(btn => {
          btn.classList.remove('active');
          btn.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        const filterValue = button.getAttribute('data-filter');
        let visibleCount = 0;

        cards.forEach(card => {
          const categories = card.getAttribute('data-category').split(' ');
          
          if (filterValue === 'all' || categories.includes(filterValue)) {
            card.style.display = 'block';
            card.setAttribute('aria-hidden', 'false');
            visibleCount++;
          } else {
            card.style.display = 'none';
            card.setAttribute('aria-hidden', 'true');
          }
        });

        // Screen reader announcement on route
        const categoryName = button.textContent.trim();
        router.announceToScreenReader(`Filtered projects by ${categoryName}. Showing ${visibleCount} project${visibleCount === 1 ? '' : 's'}.`);
      });
    });
  }
};
