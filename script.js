/* ==========================================================================
   RoofLead Systems - Minimal Vanilla JavaScript
   Smooth scrolling, form handling, basic interactivity
   ========================================================================== */

(function () {
    'use strict';

    /* =====================================================================
       Form Handling
       ===================================================================== */

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            // Form submission with fallback to mailto
            // This allows either backend processing or email fallback

            // Clear previous status messages
            formStatus.style.display = 'none';
            formStatus.innerHTML = '';

            // Validate form
            if (!contactForm.checkValidity()) {
                return;
            }

            e.preventDefault();

            // Collect form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                company: formData.get('company'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                message: formData.get('message')
            };

            // Attempt to submit via Formspree or similar service
            const submitForm = async () => {
                try {
                    const response = await fetch(contactForm.action, {
                        method: 'POST',
                        body: formData
                    });

                    if (response.ok) {
                        showFormSuccess();
                        contactForm.reset();
                    } else {
                        showFormError();
                    }
                } catch (error) {
                    // Fallback to mailto if fetch fails
                    fallbackToMailto(data);
                }
            };

            submitForm();
        });

        function showFormSuccess() {
            formStatus.className = 'form-status success';
            formStatus.innerHTML = '✓ Message sent successfully! We\'ll be in touch within 24 hours.';
            formStatus.style.display = 'block';
            window.scrollTo({ top: formStatus.offsetTop - 100, behavior: 'smooth' });
        }

        function showFormError() {
            formStatus.className = 'form-status error';
            formStatus.innerHTML = '✗ There was an issue sending your message. Please try again or email us directly.';
            formStatus.style.display = 'block';
        }

        function fallbackToMailto(data) {
            // Create mailto link with pre-filled information
            const subject = `Lead Form Submission - ${data.company}`;
            const body = `
Name: ${data.name}
Company: ${data.company}
Email: ${data.email}
Phone: ${data.phone}

Message:
${data.message || '(No message provided)'}
            `.trim();

            const mailtoLink = `mailto:abdulrafay.roofleadsystems@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoLink;
        }
    }

    /* =====================================================================
       Smooth Scroll Enhancement
       ===================================================================== */

    // Smooth scroll is handled by CSS, but we enhance click behavior
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Only handle internal anchor links
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();

                const targetElement = document.querySelector(href);
                const offsetTop = targetElement.offsetTop - 80; // Account for sticky nav

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Update active navigation state
                navLinks.forEach(navLink => {
                    navLink.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    /* =====================================================================
       Intersection Observer for Animations
       ===================================================================== */

    // Add subtle fade-in animation when elements come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in effect
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    /* =====================================================================
       Dynamic Form Validation Feedback
       ===================================================================== */

    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');

    formInputs.forEach(input => {
        input.addEventListener('blur', function () {
            if (this.value.trim() === '' && this.hasAttribute('required')) {
                this.style.borderColor = '#fee2e2';
            } else if (this.type === 'email' && !isValidEmail(this.value)) {
                this.style.borderColor = '#fee2e2';
            } else {
                this.style.borderColor = '';
            }
        });

        input.addEventListener('focus', function () {
            this.style.borderColor = '';
        });
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /* =====================================================================
       Mobile Menu Enhancement
       ===================================================================== */

    // Close mobile menu on link click (for future mobile menu implementation)
    document.addEventListener('click', function (e) {
        // This is here for future mobile menu toggle functionality
        // Currently using CSS-only mobile menu behavior
    });

    /* =====================================================================
       Accessibility Enhancements
       ===================================================================== */

    // Add keyboard navigation support
    document.addEventListener('keydown', function (e) {
        // ESC key to close any open modals (future functionality)
        if (e.key === 'Escape') {
            // Handle escape key
        }
    });

    /* =====================================================================
       Page Load Performance
       ===================================================================== */

    // Defer non-critical scripts
    window.addEventListener('load', function () {
        // Any analytics or tracking would go here
        console.log('RoofLead Systems page loaded');
    });

    // Log page visibility state (useful for analytics)
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            // User left the page
        } else {
            // User returned to the page
        }
    });

})();
