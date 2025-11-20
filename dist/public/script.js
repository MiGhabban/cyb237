/*
 * Enhanced interactive script for CYB 237 Security Assessment Website
 * Includes animations, counters, parallax effects, and advanced interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.tab-content');
  
  function activateTab(tab) {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const targetId = tab.getAttribute('data-tab');
    const target = document.getElementById(targetId);
    if (target) {
      target.classList.add('active');
    }
  }
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activateTab(tab);
    });
  });
  
  // Activate the first tab by default
  if (tabs.length > 0) {
    activateTab(tabs[0]);
  }

  // Enhanced scroll reveal implementation with stagger effect
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('active');
        }, index * 100); // Stagger animation
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Animated counter for statistics
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };
    
    updateCounter();
  }

  // Observe stat numbers for animation
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });
  
  statNumbers.forEach(stat => {
    statsObserver.observe(stat);
  });

  // Enhanced 3D tilt effect for vulnerability cards
  const vulnCards = document.querySelectorAll('.vulnerability-card');
  vulnCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = (-y / rect.height) * 8;
      const rotateY = (x / rect.width) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.transition = 'transform 0.1s ease-out';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s ease-out';
    });
  });

  // Enhanced 3D tilt for method cards
  const methodCards = document.querySelectorAll('.method-card');
  methodCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = (-y / rect.height) * 10;
      const rotateY = (x / rect.width) * 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });

  // 3D tilt for STRIDE cards
  const tmCards = document.querySelectorAll('.tm-card');
  tmCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = (-y / rect.height) * 5;
      const rotateY = (x / rect.width) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });

  // 3D tilt for profile cards
  const profileCards = document.querySelectorAll('.profile-card');
  profileCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = (-y / rect.height) * 8;
      const rotateY = (x / rect.width) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });

  // Enhanced parallax effect for hero background
  const parallaxBg = document.querySelector('.parallax-bg');
  function updateParallax() {
    if (parallaxBg) {
      const offset = window.scrollY;
      parallaxBg.style.transform = `translateY(${offset * 0.4}px) scale(1.1)`;
    }
  }

  // Parallax for hero dots
  const heroDots = document.querySelector('.hero-dots');
  function updateHeroDots() {
    if (heroDots) {
      const offset = window.scrollY;
      heroDots.style.transform = `translateY(${offset * 0.2}px)`;
    }
  }

  // Scroll progress bar and scroll-to-top button
  const progressBar = document.querySelector('.progress-bar');
  const scrollTopBtn = document.querySelector('.scroll-top-btn');
  
  function updateProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';
  }
  
  function updateScrollTopBtn() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 600) {
      scrollTopBtn?.classList.add('visible');
    } else {
      scrollTopBtn?.classList.remove('visible');
    }
  }

  // Smooth scroll behavior for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Animate STRIDE boxes on hover
  const strideBoxes = document.querySelectorAll('.stride-box');
  strideBoxes.forEach(box => {
    box.addEventListener('mouseenter', () => {
      box.style.transform = 'scale(1.15) rotate(5deg)';
    });
    box.addEventListener('mouseleave', () => {
      box.style.transform = 'scale(1) rotate(0deg)';
    });
  });

  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.btn, .filter-btn, .btn-execute, .btn-reset');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      this.appendChild(ripple);
      
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Scroll event listener
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateParallax();
        updateHeroDots();
        updateProgress();
        updateScrollTopBtn();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initialize on load
  updateParallax();
  updateHeroDots();
  updateProgress();
  updateScrollTopBtn();

  // Mobile navigation overlay toggle
  const menuToggleBtn = document.querySelector('.menu-toggle');
  const navOverlay = document.querySelector('.nav-overlay');
  
  menuToggleBtn?.addEventListener('click', () => {
    navOverlay?.classList.toggle('open');
    menuToggleBtn.classList.toggle('active');
  });
  
  navOverlay?.addEventListener('click', (e) => {
    if (e.target === navOverlay || e.target.tagName === 'A') {
      navOverlay.classList.remove('open');
      menuToggleBtn?.classList.remove('active');
    }
  });
  
  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Add loading animation complete
  document.body.classList.add('loaded');

  // Animate scroll indicator
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
      } else {
        scrollIndicator.style.opacity = '1';
      }
    });
  }

  // Add hover effect to table rows
  const tableRows = document.querySelectorAll('.stride-table tbody tr, .risk-table tbody tr');
  tableRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.style.transform = 'scale(1.02)';
      row.style.boxShadow = '0 5px 15px rgba(239, 68, 68, 0.2)';
    });
    row.addEventListener('mouseleave', () => {
      row.style.transform = 'scale(1)';
      row.style.boxShadow = 'none';
    });
  });

  // Animate stat cards on hover
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.querySelector('.stat-icon').style.transform = 'scale(1.2) rotate(10deg)';
    });
    card.addEventListener('mouseleave', () => {
      card.querySelector('.stat-icon').style.transform = 'scale(1) rotate(0deg)';
    });
  });

  // Add pulse animation to warning icons
  const warningIcons = document.querySelectorAll('.warning-icon, .disclaimer-box .warning-icon');
  warningIcons.forEach(icon => {
    setInterval(() => {
      icon.style.transform = 'scale(1.1)';
      setTimeout(() => {
        icon.style.transform = 'scale(1)';
      }, 300);
    }, 3000);
  });

  // Smooth reveal for info cards
  const infoCards = document.querySelectorAll('.info-card');
  const infoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        infoObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  
  infoCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    infoObserver.observe(card);
  });

  // Console easter egg
  console.log('%c🛡️ CYB 237 Security Assessment', 'color: #ef4444; font-size: 20px; font-weight: bold;');
  console.log('%cKing Abdulaziz University', 'color: #8b5cf6; font-size: 14px;');
  console.log('%cThis website demonstrates security vulnerabilities for educational purposes only.', 'color: #64748b; font-size: 12px;');
});
