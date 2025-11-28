// Clean & Fast Portfolio JavaScript
class Portfolio {
  constructor() {
    this.initElements();
    this.initEventListeners();
    this.initTheme();
    this.initScrollEffects();
  }

  initElements() {
    this.mobileMenuToggle = document.getElementById('mobileMenuToggle');
    this.navList = document.querySelector('.nav-list');
    this.themeToggle = document.getElementById('themeToggle');
    this.backToTop = document.getElementById('backToTop');
    this.progressBar = document.getElementById('progressBar');
    this.contactForm = document.getElementById('contactForm');
    this.formMessage = document.getElementById('formMessage');
    this.projectModal = document.getElementById('projectModal');
    this.modalClose = document.getElementById('modalClose');
    this.modalBody = document.getElementById('modalBody');
    
    this.projects = {
      1: {
        title: 'Portfolio Website',
        description: 'Modern portfolio with dark mode, animations, and responsive design.',
        image: 'https://via.placeholder.com/800x400/333/fff?text=Portfolio+Website',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        liveUrl: '#',
        githubUrl: '#'
      },
      2: {
        title: 'Task Management App',
        description: 'Interactive todo app with drag-drop and local storage.',
        image: 'https://via.placeholder.com/800x400/333/fff?text=Task+Management',
        technologies: ['JavaScript', 'CSS3', 'Local Storage'],
        liveUrl: '#',
        githubUrl: '#'
      },
      3: {
        title: 'Advanced Calculator',
        description: 'Scientific calculator with history and keyboard support.',
        image: 'https://via.placeholder.com/800x400/333/fff?text=Calculator',
        technologies: ['JavaScript', 'CSS3', 'Math Functions'],
        liveUrl: '#',
        githubUrl: '#'
      },
      4: {
        title: 'E-Commerce Platform',
        description: 'Shopping cart with filtering and search functionality.',
        image: 'https://via.placeholder.com/800x400/333/fff?text=E-Commerce',
        technologies: ['React', 'Redux', 'CSS3'],
        liveUrl: '#',
        githubUrl: '#'
      }
    };
  }

  initEventListeners() {
    // Mobile menu
    this.mobileMenuToggle?.addEventListener('click', () => this.toggleMobileMenu());
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => this.handleNavigation(e));
    });
    
    // Theme toggle
    this.themeToggle?.addEventListener('click', () => this.toggleTheme());
    
    // Back to top
    this.backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    
    // Contact form
    this.contactForm?.addEventListener('submit', (e) => this.handleContactForm(e));
    
    // Project modal
    document.querySelectorAll('.view-project').forEach(btn => {
      btn.addEventListener('click', (e) => this.openProjectModal(e));
    });
    
    this.modalClose?.addEventListener('click', () => this.closeProjectModal());
    this.projectModal?.addEventListener('click', (e) => {
      if (e.target === this.projectModal) this.closeProjectModal();
    });
    
    // Project filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => this.filterProjects(e));
    });
    
    // Scroll events
    window.addEventListener('scroll', () => this.handleScroll());
    
    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.projectModal?.classList.contains('active')) {
        this.closeProjectModal();
      }
    });
    
    // Resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 768 && this.navList?.classList.contains('active')) {
          this.navList.classList.remove('active');
          this.mobileMenuToggle?.classList.remove('active');
        }
      }, 250);
    });
  }

  initTheme() {
    const savedTheme = localStorage.getItem('theme') || 
          (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.updateThemeIcon(savedTheme);
  }

  initScrollEffects() {
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('skill-item')) {
            const progressBar = entry.target.querySelector('.skill-progress');
            if (progressBar) {
              setTimeout(() => {
                progressBar.style.width = progressBar.dataset.progress + '%';
              }, 200);
            }
          }
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .skill-item').forEach(el => {
      observer.observe(el);
    });
  }

  toggleMobileMenu() {
    this.navList?.classList.toggle('active');
    this.mobileMenuToggle?.classList.toggle('active');
  }

  handleNavigation(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
      const offsetTop = targetSection.offsetTop - headerHeight - 20;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      
      if (this.navList?.classList.contains('active')) {
        this.toggleMobileMenu();
      }
      
      document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
      e.target.classList.add('active');
    }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    this.updateThemeIcon(newTheme);
  }

  updateThemeIcon(theme) {
    const icon = this.themeToggle?.querySelector('i');
    if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Progress bar
    if (this.progressBar) {
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      this.progressBar.style.width = progress + '%';
    }
    
    // Back to top button
    if (this.backToTop) {
      this.backToTop.classList.toggle('visible', scrollTop > 300);
    }
    
    // Header style
    const header = document.querySelector('.header');
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 50);
    }
    
    // Active navigation
    const sections = document.querySelectorAll('section[id]');
    const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
      }
    });
  }

  handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(this.contactForm);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const subject = formData.get('subject')?.trim();
    const message = formData.get('message')?.trim();
    
    if (!name || !email || !subject || !message) {
      this.showFormMessage('Please fill in all fields!', 'error');
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.showFormMessage('Please enter a valid email!', 'error');
      return;
    }
    
    const submitBtn = this.contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      this.sendWhatsAppMessage(name, email, subject, message);
      this.showFormMessage('Opening WhatsApp...', 'success');
      this.contactForm.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 1500);
  }

  sendWhatsAppMessage(name, email, subject, message) {
    const whatsappNumber = "8801813710701";
    const whatsappMessage = `Hello Royhan!\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
  }

  showFormMessage(message, type) {
    if (this.formMessage) {
      this.formMessage.textContent = message;
      this.formMessage.className = `form-message ${type}`;
      this.formMessage.style.display = 'block';
      setTimeout(() => {
        this.formMessage.style.display = 'none';
      }, 5000);
    }
  }

  openProjectModal(e) {
    const projectId = e.target.closest('.view-project').dataset.project;
    const project = this.projects[projectId];
    
    if (project && this.modalBody) {
      this.modalBody.innerHTML = `
        <div class="project-modal-content">
          <div class="project-modal-image">
            <img src="${project.image}" alt="${project.title}" />
          </div>
          <div class="project-modal-info">
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            <div class="project-modal-tech">
              <h3>Technologies</h3>
              <div class="tech-tags">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
              </div>
            </div>
            <div class="project-modal-links">
              <a href="${project.liveUrl}" target="_blank" class="btn btn-primary">
                <i class="fas fa-external-link-alt"></i> Live Demo
              </a>
              <a href="${project.githubUrl}" target="_blank" class="btn btn-secondary">
                <i class="fab fa-github"></i> View Code
              </a>
            </div>
          </div>
        </div>
      `;
      
      this.projectModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  closeProjectModal() {
    if (this.projectModal) {
      this.projectModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  filterProjects(e) {
    const filter = e.target.dataset.filter;
    const projectCards = document.querySelectorAll('.project-card');
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    projectCards.forEach(card => {
      const category = card.dataset.category;
      const shouldShow = filter === 'all' || category === filter;
      
      if (shouldShow) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  new Portfolio();
});