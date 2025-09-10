/**
 * GitAnalytics - Main JavaScript
 * Modern, unified JavaScript for all pages
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  initPreloader();
  initNavigation();
  initBackToTop();
  initModals();
  initForms();
  initAnalyzer();
  initAOS();
});

/**
 * Preloader functionality
 */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    });
  }
}

/**
 * Navigation functionality
 */
function initNavigation() {
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Sticky header effect
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
  
  // Active navigation link
  const currentLocation = location.pathname;
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentLocation.endsWith(linkPath) || 
        (currentLocation === '/' && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Back to top button
 */
function initBackToTop() {
  // Create back to top button if it doesn't exist
  let backToTopButton = document.querySelector('.back-to-top');
  if (!backToTopButton) {
    backToTopButton = document.createElement('button');
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopButton.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopButton);
    
    // Add styles
    Object.assign(backToTopButton.style, {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '50px',
      height: '50px',
      backgroundColor: 'hsl(var(--primary))',
      color: 'white',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      opacity: '0',
      visibility: 'hidden',
      transition: 'all 0.3s ease',
      zIndex: '1000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px'
    });
  }
  
  // Show/hide on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopButton.style.opacity = '1';
      backToTopButton.style.visibility = 'visible';
    } else {
      backToTopButton.style.opacity = '0';
      backToTopButton.style.visibility = 'hidden';
    }
  });
  
  // Scroll to top functionality
  backToTopButton.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Modal functionality
 */
function initModals() {
  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('loginEmail')?.value;
      const password = document.getElementById('loginPassword')?.value;
      
      // Basic validation
      if (!email || !password) {
        alert('Lütfen tüm alanları doldurun.');
        return;
      }
      
      // Simulate login (demo purposes)
      console.log('Giriş denemesi:', { email, password });
      alert('Giriş başarılı! (Demo modu)');
      
      // Close modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
      if (modal) {
        modal.hide();
      }
    });
  }
  
  // Register form
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const fullName = document.getElementById('fullName')?.value;
      const email = document.getElementById('registerEmail')?.value;
      const password = document.getElementById('registerPassword')?.value;
      const confirmPassword = document.getElementById('confirmPassword')?.value;
      
      // Validation
      if (!fullName || !email || !password || !confirmPassword) {
        alert('Lütfen tüm alanları doldurun.');
        return;
      }
      
      if (password !== confirmPassword) {
        alert('Şifreler eşleşmiyor!');
        return;
      }
      
      // Simulate registration (demo purposes)
      console.log('Kayıt denemesi:', { fullName, email, password });
      alert('Kayıt başarılı! (Demo modu)');
      
      // Close modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
      if (modal) {
        modal.hide();
      }
    });
  }
}

/**
 * Form functionality
 */
function initForms() {
  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const firstName = document.getElementById('firstName')?.value;
      const lastName = document.getElementById('lastName')?.value;
      const email = document.getElementById('email')?.value;
      const subject = document.getElementById('subject')?.value;
      const message = document.getElementById('message')?.value;
      const privacy = document.getElementById('privacy')?.checked;
      
      // Validation
      if (!firstName || !lastName || !email || !subject || !message || !privacy) {
        alert('Lütfen zorunlu alanları doldurun ve gizlilik politikasını onaylayın.');
        return;
      }
      
      // Simulate form submission
      console.log('İletişim formu gönderildi:', {
        firstName, lastName, email, subject, message
      });
      
      alert('Mesajınız başarıyla gönderildi! En kısa sürede size geri dönüş yapacağız.');
      contactForm.reset();
    });
  }
  
  // Newsletter forms
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailInput = form.querySelector('input[type="email"]');
      if (!emailInput || !emailInput.value) {
        alert('Lütfen geçerli bir e-posta adresi girin.');
        return;
      }
      
      console.log('Newsletter kayıt:', emailInput.value);
      alert('Bültenimize kayıt oldunuz! Teşekkür ederiz.');
      form.reset();
    });
  });
}

/**
 * Analyzer functionality
 */
function initAnalyzer() {
  // Demo analyzer form
  const demoAnalyzerForm = document.getElementById('demoAnalyzerForm');
  if (demoAnalyzerForm) {
    demoAnalyzerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const repoUrl = document.getElementById('demoRepoUrl')?.value;
      if (!repoUrl) {
        alert('Lütfen bir repository URL\'si girin.');
        return;
      }
      
      // Redirect to analyzer page with repo parameter
      window.location.href = `analyzer.html?repo=${encodeURIComponent(repoUrl)}`;
    });
  }
  
  // Main analyzer form
  const analyzerForm = document.getElementById('analyzerForm');
  if (analyzerForm) {
    analyzerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const repoInput = analyzerForm.querySelector('.github-input');
      if (!repoInput || !repoInput.value) {
        alert('Lütfen bir repository URL\'si girin.');
        return;
      }
      
      // Show analysis results
      const analysisResults = document.getElementById('analysisResults');
      if (analysisResults) {
        analysisResults.style.display = 'block';
        analysisResults.scrollIntoView({ behavior: 'smooth' });
        
        // Initialize charts if available
        setTimeout(() => {
          if (typeof Chart !== 'undefined') {
            initializeCharts();
          }
        }, 500);
      }
    });
  }
  
  // Popular repo buttons
  const repoTags = document.querySelectorAll('.repo-tag');
  repoTags.forEach(tag => {
    tag.addEventListener('click', (e) => {
      e.preventDefault();
      
      const repo = tag.getAttribute('data-repo');
      const input = document.querySelector('.github-input');
      
      if (repo && input) {
        input.value = repo;
        
        // Auto-trigger analysis for demo
        const event = new Event('submit');
        const form = input.closest('form');
        if (form) {
          form.dispatchEvent(event);
        }
      }
    });
  });
}

/**
 * Initialize charts for analyzer page
 */
function initializeCharts() {
  // Performance Chart
  const performanceChart = document.getElementById('performanceChart');
  if (performanceChart && typeof Chart !== 'undefined') {
    new Chart(performanceChart, {
      type: 'doughnut',
      data: {
        labels: ['Excellent', 'Good', 'Fair', 'Poor'],
        datasets: [{
          data: [65, 20, 10, 5],
          backgroundColor: [
            'hsl(142, 71%, 45%)', // Success
            'hsl(199, 89%, 48%)', // Info
            'hsl(38, 92%, 50%)',  // Warning
            'hsl(0, 84%, 60%)'    // Danger
          ],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }
}

/**
 * Initialize AOS (Animate On Scroll) if available
 */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }
}

/**
 * Smooth scrolling for anchor links
 */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (link) {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    
    e.preventDefault();
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }
});

/**
 * Initialize tooltips if Bootstrap is available
 */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof bootstrap !== 'undefined' && bootstrap.Tooltip) {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl);
    });
  }
});