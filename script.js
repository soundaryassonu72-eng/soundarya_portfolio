/* ==========================================================================
   Soundarya S Portfolio - JavaScript Functionality & Dynamics
   Features: Interactive Particles Canvas, Typewriter Effect, Sticky Navbar, 
             Scroll Intersection Animations, Form Validation & Success Toast
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Initialize Lucide Icons ---
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- Mobile Menu Toggle Handler ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksList = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navLinksList) {
    mobileToggle.addEventListener('click', () => {
      navLinksList.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navLinksList.classList.contains('active')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
      }
    });

    // Close menu when a navigation item is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksList.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // --- Sticky Navbar & Back-to-Top Button Scroll Handler ---
  const header = document.querySelector('.navbar-container');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Toggle Sticky Class
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Toggle Back-To-Top visibility
    if (scrollPos > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- HTML5 Canvas Interactive Particles System ---
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let particleCount = 60; // Default count for responsiveness
    
    // Scale count based on screen width
    if (window.innerWidth < 768) {
      particleCount = 30;
    }

    // Set canvas dimensions
    function setCanvasSize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', () => {
      setCanvasSize();
      initParticles();
    });

    // Particle Object Blueprint
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; // particle size (1px to 3px)
        this.speedX = (Math.random() - 0.5) * 0.5; // velocity X
        this.speedY = (Math.random() - 0.5) * 0.5; // velocity Y
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Boundary collision logic
        if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
        if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
      }

      draw() {
        ctx.fillStyle = `rgba(0, 191, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize Particle Arrays
    function initParticles() {
      particlesArray = [];
      for (let i = 0; i < particleCount; i++) {
        particlesArray.push(new Particle());
      }
    }

    // Connect particles within proximity
    function connectParticles() {
      const maxDistance = 120;
      for (let i = 0; i < particlesArray.length; i++) {
        for (let j = i + 1; j < particlesArray.length; j++) {
          const dist = Math.hypot(
            particlesArray[i].x - particlesArray[j].x,
            particlesArray[i].y - particlesArray[j].y
          );

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.15;
            ctx.strokeStyle = `rgba(0, 191, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            ctx.stroke();
          }
        }
      }
    }

    // Animation Loop
    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesArray.forEach(particle => {
        particle.update();
        particle.draw();
      });

      connectParticles();
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
  }

  // --- Typewriter Typing Effect ---
  const typedTextSpan = document.getElementById('typed-text');
  if (typedTextSpan) {
    const textArray = ["Computer Science Student", "Future Software Engineer", "Tech Enthusiast"];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newTextDelay = 2000; // Delay between full typings
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
      if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
      } else {
        setTimeout(erase, newTextDelay);
      }
    }

    function erase() {
      if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
      } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingSpeed + 500);
      }
    }

    // Start Typewriter
    setTimeout(type, 1000);
  }

  // --- Intersection Observer for Active Navigation Tabs ---
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');

  const navObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // focus window on center-upper viewport
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));

  // --- Intersection Observer for Skill Progress Bar Animation ---
  const skillBars = document.querySelectorAll('.progress-bar-fill');
  
  const skillObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fillBar = entry.target;
        const width = fillBar.getAttribute('data-progress');
        fillBar.style.width = width;
        skillObserver.unobserve(fillBar); // Trigger animation once
      }
    });
  }, skillObserverOptions);

  skillBars.forEach(bar => skillObserver.observe(bar));

  // --- Contact Form Client Validation & Toast Delivery ---
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const inputs = form.querySelectorAll('input, textarea');

      inputs.forEach(input => {
        const parent = input.closest('.input-group');
        if (!parent) return;

        // Perform standard checks
        if (input.hasAttribute('required') && !input.value.trim()) {
          parent.classList.add('invalid');
          isValid = false;
        } else if (input.type === 'email' && input.value.trim()) {
          // Verify email format
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value.trim())) {
            parent.classList.add('invalid');
            const errorSpan = parent.querySelector('.error-msg');
            if (errorSpan) errorSpan.textContent = 'Please enter a valid email format';
            isValid = false;
          } else {
            parent.classList.remove('invalid');
          }
        } else {
          parent.classList.remove('invalid');
        }

        // Live typing error removal
        input.addEventListener('input', () => {
          parent.classList.remove('invalid');
        });
      });

      if (isValid) {
        const submitBtn = form.querySelector('.btn-submit');
        const originalBtnHTML = submitBtn.innerHTML;
        
        // Visual sending state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i data-lucide="loader" class="spin"></i> Securing Line...`;
        if (typeof lucide !== 'undefined') lucide.createIcons();

        // Simulate secure transit delay (1.5s)
        setTimeout(() => {
          // Success State
          form.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
          if (typeof lucide !== 'undefined') lucide.createIcons();

          // Show Notification Toast
          if (toast) {
            toast.classList.add('show');
            setTimeout(() => {
              toast.classList.remove('show');
            }, 4000);
          }
        }, 1500);
      }
    });
  }
});

// CSS Injection for loading indicator spinner animation
const cssStyles = document.createElement('style');
cssStyles.innerHTML = `
  @keyframes spin-anim {
    to { transform: rotate(360deg); }
  }
  .spin {
    animation: spin-anim 1s linear infinite;
    display: inline-block;
  }
`;
document.head.appendChild(cssStyles);
