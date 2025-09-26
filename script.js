// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
const particleContainer = document.getElementById('particleContainer');

// Enhanced Loading Screen with Progress
let loadingProgress = 0;
const loadingInterval = setInterval(() => {
  loadingProgress += Math.random() * 15;
  if (loadingProgress >= 100) {
    loadingProgress = 100;
    clearInterval(loadingInterval);
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = 'auto';
      initAnimations();
      if (window.innerWidth > 768) {
        createParticles();
      }
    }, 500);
  }
  if (progressBar) {
    progressBar.style.width = loadingProgress + '%';
    progressText.textContent = Math.floor(loadingProgress) + '%';
  }
}, 100);

// Responsive Particle System
const createParticles = () => {
  // Only create particles on desktop and tablet
  if (window.innerWidth <= 768) return;
  
  const particleCount = window.innerWidth > 1024 ? 50 : 25;
  
  const createParticle = () => {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random size and position
    const size = Math.random() * 4 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    particle.style.animationDelay = Math.random() * 20 + 's';
    
    particleContainer.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
      if (particle && particle.parentNode) {
        particle.remove();
      }
    }, 40000);
  };

  // Create initial particles
  for (let i = 0; i < particleCount; i++) {
    setTimeout(createParticle, i * 200);
  }

  // Continue creating particles
  const particleInterval = setInterval(() => {
    if (window.innerWidth <= 768) {
      clearInterval(particleInterval);
      return;
    }
    createParticle();
  }, 2000);
};

// Responsive Custom Cursor
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

const initCursor = () => {
  if (window.innerWidth <= 768) return;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const animateCursor = () => {
    const speed = 0.1;
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    
    if (cursor && cursorDot) {
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    }
    
    requestAnimationFrame(animateCursor);
  };
  
  animateCursor();
};

// Initialize cursor only on desktop
if (window.innerWidth > 768) {
  initCursor();
}

// Enhanced cursor interactions (desktop only)
const setupCursorInteractions = () => {
  if (window.innerWidth <= 768) return;
  
  const interactiveElements = document.querySelectorAll('a, button, .service-card, .portfolio-item, .testimonial-card');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursor) {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.borderColor = '#8b5cf6';
        cursor.style.background = 'rgba(139, 92, 246, 0.1)';
      }
    });
    
    el.addEventListener('mouseleave', () => {
      if (cursor) {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.borderColor = '#6366f1';
        cursor.style.background = 'transparent';
      }
    });
  });
};

setupCursorInteractions();

// Responsive 3D Tilt Effect
const initTiltEffect = () => {
  const tiltElements = document.querySelectorAll('[data-tilt]');
  
  tiltElements.forEach(element => {
    // Disable tilt on mobile
    if (window.innerWidth <= 768) {
      element.addEventListener('mousemove', null);
      element.addEventListener('mouseleave', null);
      return;
    }
    
    element.addEventListener('mousemove', (e) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / centerY * 15;
      const rotateY = (x - centerX) / centerX * 15;
      
      element.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
      element.style.boxShadow = `${rotateY * 2}px ${rotateX * 2}px 30px rgba(99, 102, 241, 0.3)`;
    });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      element.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
    });
  });
};

// Responsive Navbar
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  
  if (currentScrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  // Hide/show navbar on scroll (desktop only)
  if (window.innerWidth > 768) {
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
  }
  
  // Back to top button
  if (currentScrollY > 300) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
  
  lastScrollY = currentScrollY;
});

// Enhanced Mobile Navigation
const setupMobileNavigation = () => {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
};

setupMobileNavigation();

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - navbar.offsetHeight;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Active Navigation Link with Smooth Transition
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const updateActiveNavLink = () => {
  const scrollY = window.pageYOffset;
  
  sections.forEach((section, index) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - navbar.offsetHeight - 100;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
};

// Enhanced Counter Animation with Easing
const animateCounter = (element, target, duration = 2000) => {
  let start = 0;
  const startTime = performance.now();
  
  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
  
  const animate = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutQuart(progress);
    
    const current = Math.floor(start + (target - start) * easedProgress);
    element.textContent = current;
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      element.textContent = target;
    }
  };
  
  requestAnimationFrame(animate);
};

// Initialize counter animation when hero is visible
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -10% 0px'
};

const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = document.querySelectorAll('.stat-number');
      statNumbers.forEach((stat, index) => {
        const target = parseInt(stat.getAttribute('data-count'));
        setTimeout(() => {
          animateCounter(stat, target);
        }, index * 200);
      });
      heroObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Advanced Text Reveal Animation
const textRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const textElements = entry.target.querySelectorAll('.text-reveal');
      textElements.forEach((element, index) => {
        setTimeout(() => {
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }, index * 300);
      });
    }
  });
}, observerOptions);

// Scroll Animation Observer with Stagger Effect
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

// Enhanced Portfolio Filter with Responsive Design
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    
    // Update active button with animation
    filterButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.style.transform = 'scale(1)';
    });
    button.classList.add('active');
    
    // Scale animation for button (desktop only)
    if (window.innerWidth > 768) {
      button.style.transform = 'scale(1.05)';
    }
    
    // Filter portfolio items with responsive stagger animation
    const staggerDelay = window.innerWidth <= 768 ? 50 : 100;
    
    portfolioItems.forEach((item, index) => {
      const category = item.getAttribute('data-category');
      
      if (filter === 'all' || category === filter) {
        setTimeout(() => {
          item.style.display = 'block';
          item.style.opacity = '0';
          item.style.transform = 'translateY(30px) scale(0.8)';
          
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
          }, 50);
        }, index * staggerDelay);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.8)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 300);
      }
    });
  });
});

// Responsive Testimonials Carousel
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');

const showTestimonial = (index) => {
  testimonialCards.forEach((card, i) => {
    card.classList.remove('active');
    
    // Responsive transform values
    const transformValue = window.innerWidth <= 768 ? '50px' : '100px';
    
    card.style.transform = i < index ? `translateX(-${transformValue})` : 
                          i > index ? `translateX(${transformValue})` : 'translateX(0)';
    card.style.opacity = i === index ? '1' : '0';
    
    if (i === index) {
      setTimeout(() => {
        card.classList.add('active');
      }, 300);
    }
  });
};

const nextTestimonial = () => {
  currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
  showTestimonial(currentTestimonial);
};

const prevTestimonial = () => {
  currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
  showTestimonial(currentTestimonial);
};

if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);

// Auto-advance testimonials with responsive timing
let testimonialInterval = setInterval(nextTestimonial, window.innerWidth <= 768 ? 6000 : 5000);

// Touch support for testimonials on mobile
let startX = 0;
let isDragging = false;

if (window.innerWidth <= 768) {
  const testimonialsCarousel = document.querySelector('.testimonials-carousel');
  
  if (testimonialsCarousel) {
    testimonialsCarousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
      clearInterval(testimonialInterval);
    });
    
    testimonialsCarousel.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
    });
    
    testimonialsCarousel.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      
      const endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      
      if (Math.abs(diffX) > 50) {
        if (diffX > 0) {
          nextTestimonial();
        } else {
          prevTestimonial();
        }
      }
      
      isDragging = false;
      testimonialInterval = setInterval(nextTestimonial, 6000);
    });
  }
}

// Pause carousel on hover (desktop only)
if (window.innerWidth > 768) {
  document.querySelector('.testimonials-carousel')?.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
  });

  document.querySelector('.testimonials-carousel')?.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(nextTestimonial, 5000);
  });
}

// Advanced Contact Form with Validation
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  // Validate form
  const isValid = validateForm(data);
  if (!isValid) return;
  
  // Show loading state
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;
  
  // Simulate API call
  try {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Show success message with animation
    formStatus.textContent = '✅ Message sent successfully! We\'ll get back to you soon.';
    formStatus.classList.add('success');
    formStatus.style.opacity = '1';
    formStatus.style.transform = 'translateY(0)';
    
    // Reset form with animation
    contactForm.reset();
    resetFormLabels();
    
    // Add success animation to form
    contactForm.style.transform = 'scale(1.02)';
    setTimeout(() => {
      contactForm.style.transform = 'scale(1)';
    }, 200);
    
  } catch (error) {
    formStatus.textContent = '❌ Something went wrong. Please try again.';
    formStatus.classList.add('error');
    formStatus.style.opacity = '1';
    formStatus.style.transform = 'translateY(0)';
  }
  
  // Reset button
  submitBtn.innerHTML = originalText;
  submitBtn.disabled = false;
  
  // Clear status message after 5 seconds
  setTimeout(() => {
    formStatus.style.opacity = '0';
    formStatus.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      formStatus.classList.remove('success', 'error');
    }, 300);
  }, 5000);
});

// Form Validation
const validateForm = (data) => {
  const errors = [];
  
  if (!data.name || data.name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }
  
  if (!data.email || !isValidEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }
  
  if (!data.message || data.message.length < 10) {
    errors.push('Message must be at least 10 characters');
  }
  
  if (errors.length > 0) {
    showFormErrors(errors);
    return false;
  }
  
  return true;
};

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const showFormErrors = (errors) => {
  formStatus.innerHTML = errors.map(error => `❌ ${error}`).join('<br>');
  formStatus.classList.add('error');
  formStatus.style.opacity = '1';
  formStatus.style.transform = 'translateY(0)';
};

const resetFormLabels = () => {
  const labels = contactForm.querySelectorAll('label');
  labels.forEach(label => {
    label.style.top = '16px';
    label.style.left = '16px';
    label.style.fontSize = '1rem';
    label.style.color = 'var(--text-secondary)';
    label.style.background = 'transparent';
    label.style.padding = '0';
  });
};

// Enhanced Form Input Animations
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
formInputs.forEach(input => {
  // Focus animation
  input.addEventListener('focus', (e) => {
    const label = e.target.nextElementSibling;
    const formGroup = e.target.parentElement;
    
    formGroup.classList.add('focused');
    
    if (label && label.tagName === 'LABEL') {
      label.style.top = '-8px';
      label.style.left = '12px';
      label.style.fontSize = '0.75rem';
      label.style.color = 'var(--primary)';
      label.style.background = 'var(--dark-light)';
      label.style.padding = '0 8px';
    }
  });
  
  // Blur animation
  input.addEventListener('blur', (e) => {
    const formGroup = e.target.parentElement;
    formGroup.classList.remove('focused');
    
    if (e.target.value === '') {
      const label = e.target.nextElementSibling;
      if (label && label.tagName === 'LABEL') {
        label.style.top = '16px';
        label.style.left = '16px';
        label.style.fontSize = '1rem';
        label.style.color = 'var(--text-secondary)';
        label.style.background = 'transparent';
        label.style.padding = '0';
      }
    }
  });
  
  // Input animation
  input.addEventListener('input', (e) => {
    const formGroup = e.target.parentElement;
    if (e.target.value) {
      formGroup.classList.add('has-value');
    } else {
      formGroup.classList.remove('has-value');
    }
  });
});

// Back to Top with Smooth Animation
backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
  
  // Add click animation
  backToTop.style.transform = 'scale(0.9)';
  setTimeout(() => {
    backToTop.style.transform = 'scale(1)';
  }, 150);
});

// Responsive Parallax Effect
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  
  // Only apply parallax on desktop/tablet
  if (window.innerWidth > 768) {
    const rate = scrolled * -0.5;
    const orbs = document.querySelectorAll('.gradient-orb');
    const floatingShapes = document.querySelectorAll('.floating-shape');
    
    orbs.forEach((orb, index) => {
      const speed = (index + 1) * 0.3;
      orb.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
    
    floatingShapes.forEach((shape, index) => {
      const speed = (index + 1) * 0.2;
      shape.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.05}deg)`;
    });
  }
});

// Responsive Window Resize Handler
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    const newWidth = window.innerWidth;
    
    // Reinitialize responsive features
    if (newWidth <= 768) {
      // Mobile: Disable desktop features
      if (cursor) cursor.style.display = 'none';
      if (cursorDot) cursorDot.style.display = 'none';
      
      // Clear particle container
      if (particleContainer) {
        particleContainer.innerHTML = '';
      }
      
      // Reset navbar transform
      navbar.style.transform = 'translateY(0)';
      
      // Ensure mobile menu is closed
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
      
    } else {
      // Desktop: Enable desktop features
      if (cursor) cursor.style.display = 'block';
      if (cursorDot) cursorDot.style.display = 'block';
      
      // Reinitialize cursor
      initCursor();
      setupCursorInteractions();
      
      // Create particles if needed
      if (particleContainer && particleContainer.children.length === 0) {
        createParticles();
      }
    }
    
    // Reinitialize tilt effects
    initTiltEffect();
    
    // Update testimonial transforms
    showTestimonial(currentTestimonial);
    
    // Restart testimonial interval with new timing
    clearInterval(testimonialInterval);
    testimonialInterval = setInterval(nextTestimonial, newWidth <= 768 ? 6000 : 5000);
    
  }, 250);
});

// Enhanced Initialize Animations with Responsive Considerations
const initAnimations = () => {
  // Initialize responsive tilt effect
  initTiltEffect();
  
  // Add scroll animation classes to elements with responsive delays
  const animatedElements = document.querySelectorAll('.section-header, .service-card, .portfolio-item, .feature, .contact-method, .testimonial-card');
  const isMobile = window.innerWidth <= 768;
  
  animatedElements.forEach((element, index) => {
    element.classList.add('animate-on-scroll');
    
    if (!isMobile) {
      // Desktop: More complex stagger delays
      if (index % 4 === 1) element.classList.add('animate-delay-1');
      if (index % 4 === 2) element.classList.add('animate-delay-2');
      if (index % 4 === 3) element.classList.add('animate-delay-3');
    } else {
      // Mobile: Simpler, faster animations
      if (index % 2 === 1) element.classList.add('animate-delay-1');
    }
  });
  
  // Observe elements for animations
  document.querySelectorAll('.animate-on-scroll').forEach(element => {
    scrollObserver.observe(element);
  });
  
  // Observe hero section for counter animation
  const heroSection = document.getElementById('home');
  if (heroSection) heroObserver.observe(heroSection);
  
  // Observe hero title for text reveal
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) textRevealObserver.observe(heroTitle);
  
  // Add fade-in animation to hero elements with responsive timing
  const heroElements = document.querySelectorAll('.hero-subtitle, .hero-buttons, .hero-features, .hero-visual');
  const baseDelay = isMobile ? 600 : 800;
  const increment = isMobile ? 200 : 300;
  
  heroElements.forEach((element, index) => {
    setTimeout(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }, (index + 1) * increment + baseDelay);
  });
};

// Enhanced Keyboard Navigation with Responsive Support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close mobile menu
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
  
  // Portfolio navigation with arrow keys (desktop only)
  if (window.innerWidth > 768) {
    if (e.key === 'ArrowLeft') {
      const activeFilter = document.querySelector('.filter-btn.active');
      const prevFilter = activeFilter?.previousElementSibling;
      if (prevFilter) prevFilter.click();
    }
    
    if (e.key === 'ArrowRight') {
      const activeFilter = document.querySelector('.filter-btn.active');
      const nextFilter = activeFilter?.nextElementSibling;
      if (nextFilter) nextFilter.click();
    }
  }
  
  // Testimonial navigation
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    prevTestimonial();
  }
  
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    nextTestimonial();
  }
});

// Touch Support for Portfolio Filter (Mobile)
if (window.innerWidth <= 768) {
  const portfolioSection = document.getElementById('portfolio');
  let touchStartX = 0;
  let touchStartY = 0;
  
  if (portfolioSection) {
    portfolioSection.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    });
    
    portfolioSection.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      
      const deltaX = touchStartX - touchEndX;
      const deltaY = touchStartY - touchEndY;
      
      // Only handle horizontal swipes
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        const activeFilter = document.querySelector('.filter-btn.active');
        
        if (deltaX > 0) {
          // Swipe left - next filter
          const nextFilter = activeFilter?.nextElementSibling;
          if (nextFilter) nextFilter.click();
        } else {
          // Swipe right - previous filter
          const prevFilter = activeFilter?.previousElementSibling;
          if (prevFilter) prevFilter.click();
        }
      }
    });
  }
}

// Performance Optimization for Mobile
const optimizeForMobile = () => {
  if (window.innerWidth <= 768) {
    // Reduce animation complexity
    document.documentElement.style.setProperty('--transition-slow', '0.3s ease-out');
    document.documentElement.style.setProperty('--transition-normal', '0.2s ease-out');
    
    // Disable complex animations on very small screens
    if (window.innerWidth <= 480) {
      const complexAnimations = document.querySelectorAll('.floating-shape, .gradient-orb');
      complexAnimations.forEach(el => {
        el.style.animation = 'none';
      });
    }
  }
};

optimizeForMobile();

// Intersection Observer with Responsive Options
const createResponsiveObserver = (callback, options = {}) => {
  const defaultOptions = {
    threshold: window.innerWidth <= 768 ? 0.05 : 0.1,
    rootMargin: window.innerWidth <= 768 ? '0px 0px -5% 0px' : '0px 0px -10% 0px'
  };
  
  return new IntersectionObserver(callback, { ...defaultOptions, ...options });
};

// Performance optimization: Throttle scroll events
let ticking = false;

const updateOnScroll = () => {
  updateActiveNavLink();
  ticking = false;
};

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateOnScroll);
    ticking = true;
  }
});

// Enhanced Button Loading States
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    if (!this.classList.contains('loading') && !this.disabled) {
      this.classList.add('loading');
      
      // Add ripple effect
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      this.appendChild(ripple);
      
      setTimeout(() => {
        this.classList.remove('loading');
        ripple.remove();
      }, 2000);
    }
  });
});

// Advanced Intersection Observer for Floating Cards
const floatingCardsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.floating-card, .floating-icon');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        }, index * 150);
      });
    }
  });
}, observerOptions);

// Observe about visual and hero visual sections
const aboutVisual = document.querySelector('.about-visual');
const heroVisual = document.querySelector('.hero-visual');
if (aboutVisual) floatingCardsObserver.observe(aboutVisual);
if (heroVisual) floatingCardsObserver.observe(heroVisual);

// Dynamic theme based on time of day
const setDynamicTheme = () => {
  const hour = new Date().getHours();
  const root = document.documentElement;
  
  if (hour >= 6 && hour < 18) {
    // Day theme (slightly lighter)
    root.style.setProperty('--dark', '#1a1a2e');
    root.style.setProperty('--dark-light', '#2d2d44');
  } else {
    // Night theme (darker)
    root.style.setProperty('--dark', '#0f0f23');
    root.style.setProperty('--dark-light', '#1a1a2e');
  }
};

setDynamicTheme();

console.log('🚀 NeoStudio website loaded successfully with enhanced features!');
