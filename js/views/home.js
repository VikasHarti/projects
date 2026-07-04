/**
 * Thiranex SPA - Home View
 */
export const HomeView = {
  template: () => `
    <!-- Hero Section -->
    <section class="section hero-section" aria-label="Introduction">
      <div class="grid-2">
        <div class="hero-content">
          <p class="hero-subtitle">Design Meets Accessibility</p>
          <h1 class="hero-title">Crafting Beautiful, <br><span class="hero-gradient-text">Fully Inclusive</span> Web Experiences</h1>
          <p>Hi, I'm Thiranex. I specialize in building blazing-fast, responsive web interfaces that do not compromise on accessibility. Every component is designed to be usable by everyone, everywhere.</p>
          
          <div class="hero-buttons">
            <a href="/projects" class="btn btn-primary" data-link>
              View Projects
              <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
              </svg>
            </a>
            <a href="/contact" class="btn btn-secondary" data-link>Get in Touch</a>
          </div>
        </div>
        
        <div class="hero-visual">
          <div class="hero-blob-glow" aria-hidden="true"></div>
          <div class="hero-image-wrapper">
            <svg viewBox="0 0 500 500" width="400" height="400" aria-label="Abstract code container styling showing inclusive technology logo" role="img">
              <rect width="100%" height="100%" fill="var(--bg-tertiary)"/>
              <circle cx="250" cy="250" r="160" fill="none" stroke="url(#gradient-paint)" stroke-width="8" />
              <path d="M190 200 L250 250 L190 300 M310 200 L250 250 L310 300" stroke="url(#gradient-paint)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              <line x1="250" y1="130" x2="250" y2="370" stroke="var(--primary)" stroke-width="4" stroke-dasharray="10 10"/>
              <defs>
                <linearGradient id="gradient-paint" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="var(--primary)"/>
                  <stop offset="100%" stop-color="var(--secondary)"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Philosophy Section -->
    <section class="section philosophy-section" aria-labelledby="philosophy-title">
      <h2 id="philosophy-title">Core Philosophy</h2>
      <p class="section-lead">True user experience is universal. We build websites with three foundation pillars:</p>
      
      <div class="grid-3" style="margin-top: 3rem;">
        <!-- Card 1 -->
        <article class="card">
          <div class="card-icon" style="color: var(--primary); font-size: 2rem; margin-bottom: 1rem;" aria-hidden="true">
            <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.05 4.575a1 1 0 0 1 .89.549l1.814 3.626 4.003.582a1 1 0 0 1 .554 1.705l-2.897 2.824.684 3.985a1 1 0 0 1-1.45 1.054L12 17.002l-3.58 1.877a1 1 0 0 1-1.45-1.054l.683-3.985-2.897-2.824a1 1 0 0 1 .554-1.705l4.003-.582 1.814-3.626a1 1 0 0 1 .89-.549z"/>
            </svg>
          </div>
          <h3>Modern Semantics</h3>
          <p>Using correct HTML5 markup ensures structural clarity, boosts search engine rankings, and makes screens easy to navigate for assistive devices.</p>
        </article>
        
        <!-- Card 2 -->
        <article class="card">
          <div class="card-icon" style="color: var(--secondary); font-size: 2rem; margin-bottom: 1rem;" aria-hidden="true">
            <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12z"/>
            </svg>
          </div>
          <h3>WCAG 2.1 Compliance</h3>
          <p>Every element maintains strict color contrasts, focus indications, and keyboard layout functionality to meet WCAG AA and AAA standards.</p>
        </article>
        
        <!-- Card 3 -->
        <article class="card">
          <div class="card-icon" style="color: var(--accent); font-size: 2rem; margin-bottom: 1rem;" aria-hidden="true">
            <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/>
            </svg>
          </div>
          <h3>Performance First</h3>
          <p>Optimized asset pipelines and modern lightweight CSS styling deliver instantaneous load times, contributing directly to high Lighthouse scores.</p>
        </article>
      </div>
    </section>
  `,
  init: async (router) => {
    // Static page, no dynamic scripts needed
  }
};
