// ==========================================================================
// Google Sheets Integration Config
// Paste your Google Apps Script Web App URL below to connect the contact form.
// See the GOOGLE_SHEETS_SETUP.md file in your workspace for setup instructions.
const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbwlF6-4XiWqg7508BNQ9BNqd10nkE8vF7kOZDFOP3WhlauU74fCH0lMvevSXp3NFZRD/exec';
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  initBackgroundParticles();
  initHeaderScroll();
  initHeroParallax();
  initScrollReveal();
  initMagneticElements();
  initSpotlightEffect();
  initIdeWorkspace();
  initCaseStudyTabs();
  initBookingSimulator();
  initProcessTimeline();
  initClockAndForm();
});

/* ==========================================================================
   1. Preloader Fade-out Sequence
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Stagger reveal letters of the preloader logo
  const logoSpans = document.querySelectorAll('#preloader-logo span');
  logoSpans.forEach((span, idx) => {
    span.style.animationDelay = `${idx * 0.08}s`;
  });

  // Transition out preloader screen
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      // Trigger animations for the hero section immediately after preloader fades
      setTimeout(() => {
        document.querySelectorAll('.hero .reveal').forEach(el => {
          el.classList.add('revealed');
        });
      }, 300);
    }, 1800);
  });

  // Fallback in case load event takes too long
  setTimeout(() => {
    if (!preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
    }
  }, 3500);
}

/* ==========================================================================
   2. Custom Lag-free Cursor Follower
   ========================================================================== */
function initCustomCursor() {
  const cursorOutline = document.getElementById('cursor-outline');
  const cursorDot = document.getElementById('cursor-dot');
  if (!cursorOutline || !cursorDot) return;

  let mouseX = 0, mouseY = 0; // Actual mouse position
  let outlineX = 0, outlineY = 0; // Smoothed outline position
  let hasMoved = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!hasMoved) {
      hasMoved = true;
      cursorOutline.style.opacity = '1';
      cursorDot.style.opacity = '1';
      outlineX = mouseX;
      outlineY = mouseY;
    }

    // Instantly place the small dot
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Spring physics loop for the cursor outline
  function updateCursorOutline() {
    if (hasMoved) {
      const ease = 0.15; // Smooth factor
      outlineX += (mouseX - outlineX) * ease;
      outlineY += (mouseY - outlineY) * ease;

      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;
    }

    requestAnimationFrame(updateCursorOutline);
  }
  updateCursorOutline();

  // Hide cursor when leaving the window
  document.addEventListener('mouseleave', () => {
    cursorOutline.style.opacity = '0';
    cursorDot.style.opacity = '0';
    hasMoved = false;
  });

  // Add hover states to active items
  const hoverables = document.querySelectorAll('a, button, .sim-option-card, .sim-calendar-day, .sim-slot-btn, .process-step, .form-input, .ide-file-item');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOutline.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      cursorOutline.classList.remove('cursor-hover');
    });
  });
}

/* ==========================================================================
   3. Background Particles Canvas
   ========================================================================== */
function initBackgroundParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;

  const particles = [];
  const maxParticles = window.innerWidth < 768 ? 25 : 60;

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.3 - 0.15;
      this.speedY = Math.random() * 0.3 - 0.15;
      this.alpha = Math.random() * 0.5 + 0.1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Boundary collision wrapping
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = '#6366f1';
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#6366f1';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Initialize particles
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
}

/* ==========================================================================
   4. Sticky Header State & Responsive Mobile Menu
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav link
    const navItems = document.querySelectorAll('.nav-item, .btn-nav-cta');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ==========================================================================
   5. Hero Section 3D Tilt Parallax Effect
   ========================================================================== */
function initHeroParallax() {
  const container = document.getElementById('hero-parallax-container');
  const ideWindow = document.getElementById('ide-workspace-element');
  const floatScore = document.getElementById('float-widget-score');
  const floatBranch = document.getElementById('float-widget-branch');
  if (!container || !ideWindow) return;

  document.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    // Verify cursor lies relative to the parallax frame
    const mouseX = e.clientX - rect.left - (rect.width / 2);
    const mouseY = e.clientY - rect.top - (rect.height / 2);

    // Tilt IDE window (3D card tilt)
    const rotateX = -mouseY * 0.04;
    const rotateY = mouseX * 0.04;
    ideWindow.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    // Parallax floating widgets
    if (floatScore) {
      floatScore.style.transform = `translate(${mouseX * 0.12}px, ${mouseY * 0.12}px)`;
    }
    if (floatBranch) {
      floatBranch.style.transform = `translate(${mouseX * 0.18}px, ${mouseY * 0.18}px)`;
    }
  });

  container.addEventListener('mouseleave', () => {
    ideWindow.style.transform = 'rotateX(0deg) rotateY(0deg)';
    if (floatScore) floatScore.style.transform = 'translate(0px, 0px)';
    if (floatBranch) floatBranch.style.transform = 'translate(0px, 0px)';
  });
}

/* ==========================================================================
   6. Scroll-Triggered Reveals using IntersectionObserver
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   7. Magnetic Buttons Effect
   ========================================================================== */
function initMagneticElements() {
  const elements = document.querySelectorAll('.magnetic');
  if (window.innerWidth < 768) return; // Disable on small/touch screens for performance

  elements.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - (rect.width / 2);
      const y = e.clientY - rect.top - (rect.height / 2);

      // Shift toward mouse coordinate
      btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      // Revert to initial position
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* ==========================================================================
   8. Mouse-following Spotlight Hover Border
   ========================================================================== */
function initSpotlightEffect() {
  const cards = document.querySelectorAll('.service-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ==========================================================================
   9. IDE Developer Workspace Logic (Tabs, Files Explorer, Terminal Logs)
   ========================================================================== */
function initIdeWorkspace() {
  const files = document.querySelectorAll('.ide-file-item');
  const codeBlocks = document.querySelectorAll('.code-block');
  const tabTitle = document.getElementById('ide-tab-title');
  const tabLabel = document.getElementById('ide-tab-label');

  if (!files || !codeBlocks) return;

  // File switching logic
  files.forEach(file => {
    file.addEventListener('click', () => {
      const targetFile = file.getAttribute('data-file');

      // Update active list elements
      files.forEach(f => f.classList.remove('active'));
      file.classList.add('active');

      // Update active code block
      codeBlocks.forEach(block => block.classList.remove('active'));
      document.getElementById(`code-${targetFile}`).classList.add('active');

      // Update active tab labels
      if (tabTitle && tabLabel) {
        let title = 'App.ts';
        let icon = '⚡';
        if (targetFile === 'booking') {
          title = 'BookingPlatform.ts';
          icon = '📅';
        } else if (targetFile === 'crm') {
          title = 'CRMSystem.ts';
          icon = '🏢';
        }
        tabTitle.innerText = title;
        tabLabel.querySelector('span:first-child').innerText = icon;
      }
    });
  });

  // Terminal Typing Log Simulation
  const logLines = [
    { id: 'terminal-log-1', text: '✔ Packing workspace assets... Completed in 140ms.', delay: 800 },
    { id: 'terminal-log-2', text: '✔ Lighthouse Audit: Performance [100] SEO [100] Best Practices [100]', delay: 1800 },
    { id: 'terminal-log-3', text: '✔ Production deployment synced successfully to Edge server CDN.', delay: 2800 }
  ];

  logLines.forEach(line => {
    const el = document.getElementById(line.id);
    if (!el) return;

    setTimeout(() => {
      // Stagger write characters
      let idx = 0;
      el.innerHTML = '<span class="terminal-success"></span>';
      const successSpan = el.querySelector('.terminal-success');

      function typeChar() {
        if (idx < line.text.length) {
          successSpan.innerHTML += line.text.charAt(idx);
          idx++;
          setTimeout(typeChar, 20);
        }
      }
      typeChar();
    }, line.delay);
  });
}

/* ==========================================================================
   10. Case Study Tabs Switcher
   ========================================================================== */
function initCaseStudyTabs() {
  const tabContainers = document.querySelectorAll('.case-study');

  tabContainers.forEach(container => {
    const tabs = container.querySelectorAll('.tab-btn');
    const panes = container.querySelectorAll('.tab-pane');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab');

        // Deactivate other tabs
        tabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));

        // Activate target
        tab.classList.add('active');
        container.querySelector(`#${targetId}`).classList.add('active');
      });
    });
  });
}

/* ==========================================================================
   11. Interactive Case Study 1: Booking Wizard Simulator
   ========================================================================== */
function initBookingSimulator() {
  const simulator = document.getElementById('booking-simulator');
  if (!simulator) return;

  const steps = simulator.querySelectorAll('.sim-step');
  const btnNext = simulator.querySelector('#sim-next');
  const btnBack = simulator.querySelector('#sim-back');
  const options = simulator.querySelectorAll('.sim-option-card');
  const days = simulator.querySelectorAll('.sim-calendar-day');
  const slots = simulator.querySelectorAll('.sim-slot-btn');
  const receipt = simulator.querySelector('#sim-receipt-text');

  let currentStepIndex = 0;
  let selectedService = 'Cardiology';
  let selectedDay = 'Today';
  let selectedTime = '09:30 AM';

  // Options selection
  options.forEach(opt => {
    opt.addEventListener('click', () => {
      options.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedService = opt.getAttribute('data-value');
    });
  });

  // Calendar select
  days.forEach(day => {
    day.addEventListener('click', () => {
      days.forEach(d => d.classList.remove('selected'));
      day.classList.add('selected');
      selectedDay = day.getAttribute('data-day');
    });
  });

  // Slots select
  slots.forEach(slot => {
    slot.addEventListener('click', () => {
      slots.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      selectedTime = slot.getAttribute('data-time');
    });
  });

  // Navigation
  btnNext.addEventListener('click', () => {
    if (currentStepIndex < steps.length - 1) {
      steps[currentStepIndex].classList.remove('active');
      currentStepIndex++;
      steps[currentStepIndex].classList.add('active');

      btnBack.removeAttribute('disabled');

      // Update receipt text on final step
      if (currentStepIndex === steps.length - 1) {
        receipt.innerText = `${selectedService} on ${selectedDay} at ${selectedTime}`;
        btnNext.innerText = 'Reset';
      }
    } else {
      // Reset simulator
      steps[currentStepIndex].classList.remove('active');
      currentStepIndex = 0;
      steps[currentStepIndex].classList.add('active');
      btnBack.setAttribute('disabled', 'true');
      btnNext.innerText = 'Continue';
    }
  });

  btnBack.addEventListener('click', () => {
    if (currentStepIndex > 0) {
      steps[currentStepIndex].classList.remove('active');
      currentStepIndex--;
      steps[currentStepIndex].classList.add('active');

      btnNext.innerText = 'Continue';

      if (currentStepIndex === 0) {
        btnBack.setAttribute('disabled', 'true');
      }
    }
  });

  // Simulated active CRM dynamic metric display (Case 2 updates periodically)
  setInterval(() => {
    const crmInvoiceVal = document.getElementById('crm-invoiced-val');
    if (crmInvoiceVal) {
      const val = Math.floor(Math.random() * 2000) + 3000;
      crmInvoiceVal.innerText = `$${val.toLocaleString()}`;
    }
  }, 4000);
}

/* ==========================================================================
   12. Interactive Process Flow
   ========================================================================== */
function initProcessTimeline() {
  const steps = document.querySelectorAll('.process-step');
  const panes = document.querySelectorAll('.process-pane');

  steps.forEach(step => {
    step.addEventListener('click', () => {
      const targetStep = step.getAttribute('data-step');

      // Deactivate all steps & panes
      steps.forEach(s => s.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      // Activate clicked step and relative pane
      step.classList.add('active');
      document.getElementById(`process-pane-${targetStep}`).classList.add('active');
    });
  });
}

/* ==========================================================================
   13. Clock Local Time Display & Form Submit Simulation
   ========================================================================== */
function initClockAndForm() {
  // 1. Clock updates
  const clockElement = document.getElementById('local-clock');

  function updateTime() {
    if (!clockElement) return;

    // Create Date object representing IST (UTC+5:30)
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istOffset = 5.5; // Hours
    const istTime = new Date(utc + (3600000 * istOffset));

    let hours = istTime.getHours();
    let minutes = istTime.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12; // 0 hours should be 12
    minutes = minutes < 10 ? '0' + minutes : minutes;

    clockElement.innerText = `${hours}:${minutes} ${ampm}`;
  }

  setInterval(updateTime, 10000);
  updateTime();

  // 2. Form Submission handler
  const contactForm = document.getElementById('contact-form-element');
  const statusMsg = document.getElementById('form-status-msg');

  if (contactForm && statusMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const origText = submitBtn.innerHTML;

      submitBtn.setAttribute('disabled', 'true');
      submitBtn.innerText = 'Sending...';

      // Validation check
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message || !email.includes('@') || email.length <= 5) {
        submitBtn.removeAttribute('disabled');
        submitBtn.innerHTML = origText;
        statusMsg.className = 'form-status error';
        statusMsg.innerText = '⚠ Please enter a valid email address and fill out all fields.';
        statusMsg.style.display = 'block';
        return;
      }

      if (!GOOGLE_SHEETS_WEBAPP_URL) {
        // Fallback simulation mode
        console.warn("Google Sheets Integration: GOOGLE_SHEETS_WEBAPP_URL is not set. Running in simulation mode.");
        setTimeout(() => {
          submitBtn.removeAttribute('disabled');
          submitBtn.innerHTML = origText;
          statusMsg.className = 'form-status success';
          statusMsg.innerText = '✓ Thank you! (Simulation Mode) Your message was simulated successfully. Set GOOGLE_SHEETS_WEBAPP_URL in main.js to receive real submissions.';
          statusMsg.style.display = 'block';
          contactForm.reset();

          setTimeout(() => {
            statusMsg.style.display = 'none';
          }, 8000);
        }, 1200);
        return;
      }

      // Real submission to Google Sheets Web App using URL encoding (highly compatible with Apps Script)
      const formData = new URLSearchParams();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('subject', subject);
      formData.append('message', message);

      fetch(GOOGLE_SHEETS_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors', // Handled as opaque request to bypass Apps Script CORS redirection issues
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData.toString()
      })
        .then(() => {
          submitBtn.removeAttribute('disabled');
          submitBtn.innerHTML = origText;
          statusMsg.className = 'form-status success';
          statusMsg.innerText = '✓ Thank you! Your message has been sent successfully. I will get back to you shortly.';
          statusMsg.style.display = 'block';
          contactForm.reset();

          setTimeout(() => {
            statusMsg.style.display = 'none';
          }, 6000);
        })
        .catch((error) => {
          console.error('Google Sheets submission error:', error);
          submitBtn.removeAttribute('disabled');
          submitBtn.innerHTML = origText;
          statusMsg.className = 'form-status error';
          statusMsg.innerText = '⚠ Something went wrong. Please check your network or reach out directly via WhatsApp/Email.';
          statusMsg.style.display = 'block';
        });
    });
  }
}
