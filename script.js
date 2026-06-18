/**
 * Jóga seberozvoje — Interactive Scripts
 * Rebuilt static website interactive logic
 */

document.addEventListener("DOMContentLoaded", function() {

  // ==========================================================================
  // 1. HEADER SCROLL STATE & MOBILE MENU DRAWER
  // ==========================================================================
  const header = document.getElementById('jsrHeader');
  const toggle = document.getElementById('jsrMobileToggle');
  const panel = document.getElementById('jsrMobilePanel');

  if (header) {
    function handleScrollState() {
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
    
    handleScrollState();
    window.addEventListener('scroll', handleScrollState, { passive: true });
  }

  if (toggle && panel) {
    // Drawer open/close toggle
    toggle.addEventListener('click', function() {
      const isOpen = panel.classList.toggle('is-open');
      toggle.classList.toggle('is-active', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Handle accordion sub-menus on mobile view
    panel.querySelectorAll('.jsr-mobile-drop-toggle').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const parent = btn.closest('.jsr-mobile-drop');
        if (!parent) return;

        const isOpen = parent.classList.toggle('is-sub-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    // Close panel when clicking links (anchor scroll targets)
    panel.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        panel.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');

        panel.querySelectorAll('.jsr-mobile-drop').forEach(function(drop) {
          drop.classList.remove('is-sub-open');
        });

        panel.querySelectorAll('.jsr-mobile-drop-toggle').forEach(function(btn) {
          btn.setAttribute('aria-expanded', 'false');
        });
      });
    });

    // Close mobile panel on backdrop document click
    document.addEventListener('click', function(e) {
      const inside = e.target.closest('#jsrHeader') || e.target.closest('#jsrMobilePanel');
      if (!inside && panel.classList.contains('is-open')) {
        panel.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');

        panel.querySelectorAll('.jsr-mobile-drop').forEach(function(drop) {
          drop.classList.remove('is-sub-open');
        });
      }
    });
  }

  // ==========================================================================
  // 2. MAGNETIC HOVER BUTTONS EFFECT
  // ==========================================================================
  const magneticButtons = document.querySelectorAll('.jsr-hero-btn');

  magneticButtons.forEach(function(btn) {
    btn.addEventListener('mousemove', function(e) {
      if (window.innerWidth <= 991) return;
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px) translateY(-4px) scale(1.01)`;
    });

    btn.addEventListener('mouseleave', function() {
      btn.style.transform = '';
    });
  });

  // ==========================================================================
  // 3. INTERSECTION OBSERVER ANIMATION REVEALS
  // ==========================================================================
  const observeOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px"
  };

  const genericObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active', 'is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observeOptions);

  // Quote Section
  const quoteSec = document.getElementById('jsrQuoteSameContent');
  if (quoteSec) genericObserver.observe(quoteSec);

  // Method Section
  const methodSec = document.getElementById('jsrMethodSection');
  if (methodSec) genericObserver.observe(methodSec);

  // Programmes Section
  const progSec = document.getElementById('jsrProgrammesSection');
  if (progSec) genericObserver.observe(progSec);

  // Experience & Benefits Section
  const benefitsSec = document.getElementById('jsrBenefitsSection');
  if (benefitsSec) genericObserver.observe(benefitsSec);

  // Testimonials Section
  const testimonialsSec = document.getElementById('jsrTestimonialsSection');
  if (testimonialsSec) genericObserver.observe(testimonialsSec);

  // Final CTA Section
  const finalCtaSec = document.getElementById('jsrFinalctaSection');
  if (finalCtaSec) genericObserver.observe(finalCtaSec);

  // Contact Section
  const contactSec = document.getElementById('jsrContactSection');
  if (contactSec) genericObserver.observe(contactSec);

  // Footer Section
  const footerSec = document.getElementById('jsrFooterSection');
  if (footerSec) genericObserver.observe(footerSec);

  // ==========================================================================
  // 4. TESTIMONIALS SLIDER / CAROUSEL LOGIC
  // ==========================================================================
  const track = document.getElementById('jsrTmTrack');
  const slider = document.getElementById('jsrTmSlider');
  const prevBtn = document.querySelector('.jsr-tm-prev');
  const nextBtn = document.querySelector('.jsr-tm-next');
  const dotsContainer = document.getElementById('jsrTmDots');

  if (track && slider) {
    const originalCards = Array.from(track.children);
    const totalOriginal = originalCards.length;

    // Clone testimonial cards for infinite loop effect
    originalCards.forEach(function(card) {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    const dots = dotsContainer ? dotsContainer.querySelectorAll('.jsr-tm-dot') : [];
    let current = 0;
    let autoplay = null;
    let isResetting = false;

    function getGap() {
      const style = window.getComputedStyle(track);
      return parseFloat(style.columnGap || style.gap || 0) || 0;
    }

    function getCardStep() {
      const card = track.querySelector('.jsr-tm-card');
      if (!card) return 0;
      return card.getBoundingClientRect().width + getGap();
    }

    function moveTo(index, animate) {
      if (isResetting) return;
      current = index;

      if (animate === false) {
        track.style.transition = 'none';
      } else {
        track.style.transition = 'transform .75s cubic-bezier(.22,1,.36,1)';
      }

      track.style.transform = `translate3d(-${getCardStep() * current}px, 0, 0)`;

      dots.forEach(function(dot, i) {
        dot.classList.toggle('is-active', i === (current % totalOriginal));
      });
    }

    function nextSlide() {
      moveTo(current + 1, true);

      if (current >= totalOriginal) {
        isResetting = true;
        window.setTimeout(function() {
          current = 0;
          moveTo(0, false);
          track.offsetHeight; // force repaint
          track.style.transition = 'transform .75s cubic-bezier(.22,1,.36,1)';
          isResetting = false;
        }, 780);
      }
    }

    function prevSlide() {
      if (current <= 0) {
        isResetting = true;
        current = totalOriginal;
        moveTo(current, false);
        track.offsetHeight; // force repaint
        isResetting = false;
        window.setTimeout(function() {
          moveTo(totalOriginal - 1, true);
        }, 20);
      } else {
        moveTo(current - 1, true);
      }
    }

    function startAutoplay() {
      stopAutoplay();
      autoplay = window.setInterval(nextSlide, 3500);
    }

    function stopAutoplay() {
      if (autoplay) {
        window.clearInterval(autoplay);
        autoplay = null;
      }
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        stopAutoplay();
        nextSlide();
        startAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        stopAutoplay();
        prevSlide();
        startAutoplay();
      });
    }

    dots.forEach(function(dot, index) {
      dot.addEventListener('click', function() {
        stopAutoplay();
        moveTo(index, true);
        startAutoplay();
      });
    });

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    // Mobile swipe gestures
    let startX = 0;
    let currentX = 0;
    let dragging = false;

    slider.addEventListener('touchstart', function(e) {
      startX = e.touches[0].clientX;
      currentX = startX;
      dragging = true;
      stopAutoplay();
    }, { passive: true });

    slider.addEventListener('touchmove', function(e) {
      if (!dragging) return;
      currentX = e.touches[0].clientX;
    }, { passive: true });

    slider.addEventListener('touchend', function() {
      if (!dragging) return;
      const diff = currentX - startX;

      if (diff > 50) {
        prevSlide();
      } else if (diff < -50) {
        nextSlide();
      }

      dragging = false;
      startX = 0;
      currentX = 0;
      startAutoplay();
    });

    window.addEventListener('resize', function() {
      moveTo(current, false);
    });

    moveTo(0, false);
    startAutoplay();
  }

  // ==========================================================================
  // 5. BACK TO TOP BUTTON LOGIC
  // ==========================================================================
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 800) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    });

    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================================================
  // 6. NEWSLETTER POP-UP TIMEOUT AND LOCALSTORAGE
  // ==========================================================================
  const popup = document.getElementById('yoga-email-popup');
  const closeBtn = document.getElementById('closeYogaPopupBtn');
  const popupForm = document.getElementById('popup-newsletter-form');

  if (popup) {
    // Show pop-up after 3 seconds if not closed previously
    if (!localStorage.getItem('yogaPopupHidden')) {
      window.setTimeout(function() {
        popup.style.display = 'flex';
      }, 3000);
    }

    function closeYogaPopup() {
      popup.style.display = 'none';
      localStorage.setItem('yogaPopupHidden', 'true');
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeYogaPopup);
    }

    // Close when clicking outside content area
    window.addEventListener('click', function(event) {
      if (event.target == popup) {
        closeYogaPopup();
      }
    });

    if (popupForm) {
      popupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = popupForm.querySelector('input[type="email"]');
        const submitBtn = popupForm.querySelector('button');
        
        if (emailInput && emailInput.value) {
          submitBtn.innerText = "Děkujeme!"; // Czech for "Thank you!"
          submitBtn.style.background = "#2f4f3e";
          submitBtn.disabled = true;
          emailInput.disabled = true;
          
          window.setTimeout(function() {
            closeYogaPopup();
          }, 1500);
        }
      });
    }
  }

  // ==========================================================================
  // 7. CONTACT FORM SUBMISSION SIMULATION
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.forminator-button-submit');
      const originalText = submitBtn.innerText;
      
      submitBtn.innerText = "Odesílání..."; // Czech for "Sending..."
      submitBtn.disabled = true;

      // Simulate network request
      window.setTimeout(function() {
        submitBtn.innerText = "Odesláno!"; // Czech for "Sent!"
        submitBtn.style.background = "#2f4f3e";
        
        // Show notification or alert
        const responseAlert = contactForm.querySelector('.forminator-response-message');
        if (responseAlert) {
          responseAlert.innerText = "Děkujeme za zprávu. Katerina se vám brzy ozve."; // Czech for success response
          responseAlert.className = "forminator-response-message forminator-success";
          responseAlert.style.display = "block";
          responseAlert.setAttribute('aria-hidden', 'false');
        } else {
          alert("Děkujeme za zprávu. Ozveme se vám zpět.");
        }

        contactForm.reset();
        submitBtn.disabled = false;
        
        window.setTimeout(function() {
          submitBtn.innerText = originalText;
          submitBtn.style.background = '';
        }, 4000);
      }, 1000);
    });
  }

});
