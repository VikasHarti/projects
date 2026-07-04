/**
 * Thiranex SPA - Contact View
 */
export const ContactView = {
  template: () => `
    <section class="section contact-section" aria-labelledby="contact-heading">
      <div class="contact-container">
        
        <div class="contact-intro">
          <h1 id="contact-heading">Get in Touch</h1>
          <p class="section-lead">Have a project in mind or need an accessibility compliance consultation? Let's connect.</p>
        </div>

        <div class="card">
          <!-- Form Submission Status Announcer -->
          <div id="form-feedback-alert" class="form-feedback" role="alert" aria-live="assertive" style="display: none;"></div>

          <form id="contact-form" action="#" method="POST" novalidate>
            <!-- Name Input -->
            <div class="form-group">
              <label for="contact-name" class="form-label">
                Full Name <span class="required-star" aria-hidden="true">*</span>
                <span class="sr-only">(required)</span>
              </label>
              <input 
                type="text" 
                id="contact-name" 
                name="name" 
                class="form-control" 
                required 
                aria-required="true"
                aria-invalid="false"
                aria-describedby="name-error"
                autocomplete="name"
              >
              <span id="name-error" class="error-msg" aria-live="polite"></span>
            </div>

            <!-- Email Input -->
            <div class="form-group">
              <label for="contact-email" class="form-label">
                Email Address <span class="required-star" aria-hidden="true">*</span>
                <span class="sr-only">(required)</span>
              </label>
              <input 
                type="email" 
                id="contact-email" 
                name="email" 
                class="form-control" 
                required 
                aria-required="true"
                aria-invalid="false"
                aria-describedby="email-error"
                autocomplete="email"
              >
              <span id="email-error" class="error-msg" aria-live="polite"></span>
            </div>

            <!-- Subject Input -->
            <div class="form-group">
              <label for="contact-subject" class="form-label">
                Subject <span class="required-star" aria-hidden="true">*</span>
                <span class="sr-only">(required)</span>
              </label>
              <input 
                type="text" 
                id="contact-subject" 
                name="subject" 
                class="form-control" 
                required 
                aria-required="true"
                aria-invalid="false"
                aria-describedby="subject-error"
              >
              <span id="subject-error" class="error-msg" aria-live="polite"></span>
            </div>

            <!-- Message Textarea -->
            <div class="form-group">
              <label for="contact-message" class="form-label">
                Message <span class="required-star" aria-hidden="true">*</span>
                <span class="sr-only">(required)</span>
              </label>
              <textarea 
                id="contact-message" 
                name="message" 
                class="form-control" 
                required 
                aria-required="true"
                aria-invalid="false"
                aria-describedby="message-error"
              ></textarea>
              <span id="message-error" class="error-msg" aria-live="polite"></span>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
              Send Message
              <svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"/>
              </svg>
            </button>
          </form>
        </div>

      </div>
    </section>
  `,
  init: async (router) => {
    const form = document.getElementById('contact-form');
    const liveFeedback = document.getElementById('form-feedback-alert');
    if (!form || !liveFeedback) return;

    const inputs = form.querySelectorAll('.form-control');

    const validateInput = (input) => {
      const value = input.value.trim();
      let isValid = true;
      let errorMsg = '';

      if (input.hasAttribute('required') && value === '') {
        isValid = false;
        errorMsg = 'This field is required.';
      } else if (input.type === 'email' && value !== '') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
          isValid = false;
          errorMsg = 'Please enter a valid email address.';
        }
      }

      if (!isValid) {
        showInputError(input, errorMsg);
      } else {
        clearInputError(input);
      }
      return isValid;
    };

    const showInputError = (input, message) => {
      input.classList.add('invalid');
      input.setAttribute('aria-invalid', 'true');
      const errorId = input.getAttribute('aria-describedby');
      if (errorId) {
        const errorEl = document.getElementById(errorId);
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.classList.add('visible');
        }
      }
    };

    const clearInputError = (input) => {
      input.classList.remove('invalid');
      input.setAttribute('aria-invalid', 'false');
      const errorId = input.getAttribute('aria-describedby');
      if (errorId) {
        const errorEl = document.getElementById(errorId);
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.classList.remove('visible');
        }
      }
    };

    inputs.forEach(input => {
      input.addEventListener('blur', () => validateInput(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
          clearInputError(input);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isFormValid = true;

      inputs.forEach(input => {
        const isValid = validateInput(input);
        if (!isValid) isFormValid = false;
      });

      liveFeedback.style.display = 'none';
      liveFeedback.className = 'form-feedback';
      liveFeedback.innerHTML = '';

      if (isFormValid) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending message...';
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          form.reset();
          
          liveFeedback.className = 'form-feedback success';
          liveFeedback.innerHTML = `
            <svg aria-hidden="true" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
            </svg>
            Thank you! Your message has been sent successfully.
          `;
          liveFeedback.style.display = 'flex';
          liveFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          router.announceToScreenReader('Message sent successfully. Form has been reset.');
        }, 1000);
      } else {
        liveFeedback.className = 'form-feedback error';
        liveFeedback.innerHTML = `
          <svg aria-hidden="true" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
          </svg>
          Please fix the highlighted errors before submitting the form.
        `;
        liveFeedback.style.display = 'flex';
        
        const firstInvalid = form.querySelector('.form-control.invalid');
        firstInvalid?.focus();
        router.announceToScreenReader('Form submission blocked. Please fix validation errors.');
      }
    });
  }
};
