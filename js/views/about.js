/**
 * Thiranex SPA - About View
 */
export const AboutView = {
  template: () => `
    <!-- About Section -->
    <section class="section about-section" aria-labelledby="about-heading">
      <div class="grid-2">
        <div class="about-image-wrapper hero-visual">
          <div class="hero-blob-glow" style="background: radial-gradient(circle, var(--secondary-glow) 0%, transparent 70%);" aria-hidden="true"></div>
          <div class="hero-image-wrapper">
            <svg viewBox="0 0 500 500" width="400" height="400" aria-label="Abstract geometric illustration highlighting structured thinking and coding architecture" role="img">
              <rect width="100%" height="100%" fill="var(--bg-tertiary)"/>
              <path d="M100 100 H400 V400 H100 Z" fill="none" stroke="var(--secondary)" stroke-width="4"/>
              <circle cx="250" cy="250" r="100" fill="none" stroke="var(--primary)" stroke-width="6"/>
              <line x1="100" y1="100" x2="400" y2="400" stroke="var(--border-glass)" stroke-width="2"/>
              <line x1="400" y1="100" x2="100" y2="400" stroke="var(--border-glass)" stroke-width="2"/>
              <polygon points="250,180 320,250 250,320 180,250" fill="none" stroke="var(--accent)" stroke-width="4"/>
            </svg>
          </div>
        </div>
        
        <div class="about-text">
          <h1 id="about-heading">About Me</h1>
          <p class="section-lead">Dedicated to engineering digital spaces where aesthetic luxury and pure accessibility converge.</p>
          <p>I am a front-end accessibility specialist with a strong passion for making the web accessible to everyone, including users with visual, auditory, motor, or cognitive impairments. I approach web design not just as a developer, but as a digital advocate, ensuring all visual beauty is represented in semantic structures.</p>
          <p>With expertise in screen reader optimization, custom keyboard navigation design, and high-performance frontend engineering, I build projects that deliver incredible, compliant experiences under the hood.</p>
          
          <h2 id="skills-heading" style="margin-top: 2rem; font-size: 1.5rem;">Core Competencies</h2>
          <ul class="skills-list" aria-labelledby="skills-heading">
            <li class="skill-tag">Accessible Rich Internet Applications (WAI-ARIA)</li>
            <li class="skill-tag">Semantic HTML5 Structure</li>
            <li class="skill-tag">WCAG 2.1 AA/AAA Guidelines</li>
            <li class="skill-tag">Keyboard-Navigable Controls</li>
            <li class="skill-tag">Lighthouse SEO & Performance Auditing</li>
            <li class="skill-tag">Responsive CSS Grid & Flexbox</li>
            <li class="skill-tag">Screen Reader Testing (NVDA, VoiceOver)</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Experience Timeline Section -->
    <section class="section timeline-section" aria-labelledby="timeline-heading">
      <h2 id="timeline-heading">Professional Journey</h2>
      <p>A chronological history of my work optimizing user interfaces and leading accessibility audits.</p>
      
      <div class="timeline">
        <!-- Item 1 -->
        <article class="timeline-item" aria-labelledby="role-lead">
          <p class="timeline-date"><time datetime="2024-06">June 2024</time> &mdash; Present</p>
          <h3 id="role-lead">Lead Accessibility Engineer &mdash; Thiranex Tech</h3>
          <p>Heading the frontend design system overhaul, implementing fully customizable keyboard navigation focus systems, conducting comprehensive screen reader tests, and maintaining strict compliance audits for over 40 distinct projects.</p>
        </article>

        <!-- Item 2 -->
        <article class="timeline-item" aria-labelledby="role-junior">
          <p class="timeline-date"><time datetime="2022-03">March 2022</time> &mdash; <time datetime="2024-05">May 2024</time></p>
          <h3 id="role-junior">Frontend & Accessibility Specialist &mdash; Global Design Corp</h3>
          <p>Maintained semantic HTML outlines and responsive layout modules. Collaborated directly with UI/UX designers to implement AA/AAA contrast guidelines, saving millions in potential regulatory compliance violations.</p>
        </article>

        <!-- Item 3 -->
        <article class="timeline-item" aria-labelledby="role-grad">
          <p class="timeline-date"><time datetime="2021-08">August 2021</time></p>
          <h3 id="role-grad">Graduated B.S. in Computer Science &mdash; Tech Academy</h3>
          <p>Focused on Human-Computer Interaction (HCI) and universal design principles. Graduated with honors, presenting a thesis on screen reader rendering optimizations for visual web dashboards.</p>
        </article>
      </div>
    </section>
  `,
  init: async (router) => {
    // Static page, no dynamic scripts needed
  }
};
