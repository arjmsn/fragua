document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     Slideshow Carousel Logic
     ========================================================================== */
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const counter = document.getElementById('slide-counter');
  
  let currentSlide = 0;
  const slideCount = slides.length;
  let slideInterval;
  const SLIDE_DURATION = 6000; // 6 seconds

  function updateSlideshow(index) {
    // Remove active class from current active slide
    slides[currentSlide].classList.remove('active');
    
    // Set new current slide index
    currentSlide = (index + slideCount) % slideCount;
    
    // Add active class to new slide
    slides[currentSlide].classList.add('active');
    
    // Update counter text
    counter.textContent = `${currentSlide + 1}/${slideCount}`;
  }

  function nextSlide() {
    updateSlideshow(currentSlide + 1);
  }

  function prevSlide() {
    updateSlideshow(currentSlide - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    slideInterval = setInterval(nextSlide, SLIDE_DURATION);
  }

  function stopAutoplay() {
    if (slideInterval) {
      clearInterval(slideInterval);
    }
  }

  // Event Listeners for Nav Buttons
  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoplay(); // Reset autoplay timer
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoplay(); // Reset autoplay timer
    });
  }

  // Initialize Slideshow
  if (slideCount > 0) {
    startAutoplay();
  }


  /* ==========================================================================
     Scroll Reveal (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, no need to track it further
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null, // Viewport
    threshold: 0.15, // 15% visibility triggers reveal
    rootMargin: '0px 0px -50px 0px' // Slightly offset bottom to look natural
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  /* ==========================================================================
     Contact Form Validation and Submission Handler
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');
  const inputs = contactForm ? contactForm.querySelectorAll('.form-input') : [];

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;

      // Validate all input fields
      inputs.forEach(input => {
        // Trigger default validation styling logic (which utilizes :user-invalid in CSS)
        // By calling checkValidity(), browser updates validation states
        if (!input.checkValidity()) {
          isFormValid = false;
          // Force error visibility by setting class or trigger focus out
          input.dispatchEvent(new Event('input'));
        }
      });

      // Special check for Email formatting
      const emailInput = document.getElementById('form-email');
      if (emailInput && emailInput.value.trim() !== '') {
        const emailPattern = /^.+@.+\.[a-zA-Z]{2,63}$/;
        if (!emailPattern.test(emailInput.value.trim())) {
          isFormValid = false;
          emailInput.setCustomValidity('Invalid');
        } else {
          emailInput.setCustomValidity('');
        }
      }

      if (isFormValid) {
        // Form is valid: show loading animation
        submitBtn.disabled = true;
        const btnText = submitBtn.querySelector('.btn-text');
        if (btnText) btnText.textContent = 'Enviando...';

        // Disable form fields
        inputs.forEach(input => {
          input.disabled = true;
        });

        // Simulate API post request
        setTimeout(() => {
          // Hide form with fade effect
          contactForm.style.transition = 'opacity 0.4s ease';
          contactForm.style.opacity = '0';
          
          setTimeout(() => {
            contactForm.style.display = 'none';
            
            // Show Success Message
            if (formSuccess) {
              formSuccess.style.display = 'block';
            }
          }, 400);

        }, 1200); // 1.2s delay for realism
      }
    });

    // Clear validation states on input change
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.id === 'form-email') {
          input.setCustomValidity('');
        }
      });
    });
  }
});
