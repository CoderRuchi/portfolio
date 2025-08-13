document.addEventListener('DOMContentLoaded', function () {
  // Tab functionality
  const tabBtns = document.querySelectorAll('.portfolio-tabs .tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.portfolio-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
      this.classList.add('active');
      const tabId = this.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
      initCollapse();
    });
  });

  // Loader functionality
  window.addEventListener('load', function () {
    const loader = document.getElementById('loader');
    const mainContent = document.getElementById('main-content');
    if (loader && mainContent) {
      setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => {
          loader.style.display = 'none';
          mainContent.style.opacity = '1';
          mainContent.classList.remove('hidden');
          AOS.refresh();
        }, 1000);
      }, 3000);
    }
  });

  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('i');
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  if (themeIcon && currentTheme === 'light') themeIcon.classList.replace('fa-moon', 'fa-sun');
  themeToggle?.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeIcon.classList.replace(newTheme === 'light' ? 'fa-moon' : 'fa-sun', newTheme === 'light' ? 'fa-sun' : 'fa-moon');
  });

  // Typed.js
  var typed = new Typed('.typed', {
    strings: ["Ruchika", "a Developer", "a Designer", "a Problem Solver"],
    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 1200,
    startDelay: 300,
    loop: true,
    showCursor: true,
    cursorChar: '|'
  });

  // AOS Initialization
  AOS.init({
    duration: 1000,
    easing: 'ease-out',
    once: true,
    mirror: false
  });

  // Lightbox functionality
  const certificateItems = document.querySelectorAll('.certificate-item');
  const lightbox = document.querySelector('.certificate-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.close-lightbox');
  certificateItems.forEach(item => {
    item.addEventListener('click', function (e) {
      if (e.target.classList.contains('view-certificate-btn')) {
        e.preventDefault();
        const imgSrc = this.querySelector('img').src;
        lightboxImg.src = imgSrc;
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
      }
    });
  });
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    });
  }
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  // Collapsible Content Toggle
  const toggleBtn = document.getElementById('toggleViewBtn');
  const tabContents = document.querySelectorAll('.tab-content');
  function getActiveTab() {
    return document.querySelector('.tab-content.active');
  }
  function initCollapse() {
    const activeTab = getActiveTab();
    if (activeTab) {
      const grid = activeTab.querySelector('.project-grid, .certificates-grid, .skills-grid');
      if (grid) {
        const items = grid.querySelectorAll('.project-card, .certificate-item, .skill-card');
        items.forEach((item, index) => {
          item.style.display = index < 2 ? 'block' : 'none';
        });
        grid.classList.add('collapsed');
        if (toggleBtn) {
          toggleBtn.innerHTML = 'Show More <i class="fas fa-chevron-down"></i>';
          toggleBtn.classList.remove('active');
        }
      }
    }
  }
  function toggleContent() {
    const activeTab = getActiveTab();
    if (!activeTab) return;
    const grid = activeTab.querySelector('.project-grid, .certificates-grid, .skills-grid');
    if (!grid) return;
    const isCollapsed = grid.classList.contains('collapsed');
    const items = grid.querySelectorAll('.project-card, .certificate-item, .skill-card');
    if (isCollapsed) {
      items.forEach(item => item.style.display = 'block');
      grid.classList.remove('collapsed');
      toggleBtn.innerHTML = 'Show Less <i class="fas fa-chevron-up"></i>';
      toggleBtn.classList.add('active');
    } else {
      items.forEach((item, index) => item.style.display = index < 2 ? 'block' : 'none');
      grid.classList.add('collapsed');
      toggleBtn.innerHTML = 'Show More <i class="fas fa-chevron-down"></i>';
      toggleBtn.classList.remove('active');
    }
    setTimeout(() => AOS.refresh(), 300);
  }
  initCollapse();
  if (toggleBtn) toggleBtn.addEventListener('click', toggleContent);
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      tabContents.forEach(tab => {
        const grid = tab.querySelector('.project-grid, .certificates-grid, .skills-grid');
        if (grid) {
          const items = grid.querySelectorAll('.project-card, .certificate-item, .skill-card');
          items.forEach(item => item.style.display = 'block');
          grid.classList.remove('collapsed');
        }
      });
      if (toggleBtn) {
        toggleBtn.innerHTML = 'Show More <i class="fas fa-chevron-down"></i>';
        toggleBtn.classList.remove('active');
      }
      setTimeout(initCollapse, 50);
    });
  });

  // Navigation Toggle
  const menuToggle = document.getElementById('mobile-menu');
  const navLinks = document.querySelector('.nav-links');
  menuToggle?.addEventListener('click', () => {
    const isActive = menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  document.addEventListener('click', function (e) {
    const isClickInsideNav = document.querySelector('.nav-container').contains(e.target);
    const isMenuOpen = document.querySelector('.menu-toggle')?.classList.contains('active');
    if (!isClickInsideNav && isMenuOpen) {
      document.querySelector('.menu-toggle').classList.remove('active');
      document.querySelector('.nav-links').classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (!this.classList.contains('portfolio-link')) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const headerHeight = document.querySelector('nav').offsetHeight;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Active section highlighting
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', function () {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Particles.js
  if (document.getElementById('particles-js')) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: "#7f5af0" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true, anim: { enable: true, speed: 3, size_min: 0.3 } },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#7f5af0",
          opacity: 0.4,
          width: 1
        },
        move: {
          enable: true,
          speed: 3,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out"
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" }
        }
      }
    });
  }

  // Back to Top
  const backToTopBtn = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('active', window.pageYOffset > 400);
  });

  // Form Submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text') || submitBtn;
      const btnIcon = submitBtn.querySelector('i');
      btnText.textContent = 'Sending...';
      btnIcon.classList.replace('fa-paper-plane', 'fa-spinner');
      btnIcon.classList.add('fa-spin');
      try {
        const response = await fetch('https://formspree.io/f/your-form-id', {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
          btnText.textContent = 'Sent!';
          btnIcon.classList.replace('fa-spinner', 'fa-check');
          btnIcon.classList.remove('fa-spin');
          contactForm.reset();
          setTimeout(() => {
            btnText.textContent = 'Send Message';
            btnIcon.classList.replace('fa-check', 'fa-paper-plane');
          }, 3000);
        } else {
          throw new Error('Submission failed');
        }
      } catch (error) {
        btnText.textContent = 'Error';
        btnIcon.classList.replace('fa-spinner', 'fa-exclamation-circle');
        btnIcon.classList.remove('fa-spin');
        setTimeout(() => {
          btnText.textContent = 'Send Message';
          btnIcon.classList.replace('fa-exclamation-circle', 'fa-paper-plane');
        }, 3000);
      }
    });
  }

  // Skill Progress Animation
  const skillCards = document.querySelectorAll('.skill-card');
  const animateProgressBars = () => {
    skillCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && !card.classList.contains('animated')) {
        const progressBar = card.querySelector('.progress-bar');
        if (progressBar) {
          progressBar.style.width = progressBar.getAttribute('style')?.match(/width:\s*(\d+)%/)?.[1] + '%';
          card.classList.add('animated');
        }
      }
    });
  };
  window.addEventListener('scroll', animateProgressBars);
  animateProgressBars();

  // Dynamic Footer Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Project Modal functionality
  const projectModal = document.getElementById('projectModal');
  const modalProjectContent = document.getElementById('modalProjectContent');
  const closeModal = document.querySelector('.close-modal');
  const portfolioLinks = document.querySelectorAll('.portfolio-link');

  // Debugging
  console.log('projectModal:', projectModal);
  console.log('modalProjectContent:', modalProjectContent);
  console.log('closeModal:', closeModal);
  console.log('portfolioLinks:', portfolioLinks);

  if (!projectModal || !modalProjectContent || !closeModal) {
    console.error('Modal elements not found!');
    return;
  }

  portfolioLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const projectId = this.getAttribute('href').substring(1);
      console.log('Clicked project ID:', projectId);
      showProjectModal(projectId);
    });
  });

  closeModal.addEventListener('click', function() {
    console.log('Closing modal');
    projectModal.style.display = 'none';
    document.body.style.overflow = '';
  });

  window.addEventListener('click', function(e) {
    if (e.target === projectModal) {
      console.log('Clicked outside modal');
      projectModal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  function showProjectModal(projectId) {
    modalProjectContent.innerHTML = '';
    if (projectId === 'onlineexam') {
      modalProjectContent.innerHTML = `
        <div class="pro-container">
          <div class="top-bar">
            <button class="back-btn">Back</button>
            <p class="breadcrumb">Project > <span>Online Examination System</span></p>
          </div>
          <div class="main-content">
            <div class="left">
              <h1 class="title">Online Examination System</h1>
              <p class="description">
                A secure platform for creating and taking exams with auto-grading and analytics.
              </p>
              <div class="project-stats">
                <div class="pro-stat-box">
                  <div class="icon code"><i class="fas fa-code"></i></div>
                  <div class="pro-stat-text">
                    <p class="pro-stat-number">4</p>
                    <p class="pro-stat-label">Technologies</p>
                  </div>
                </div>
                <div class="pro-stat-box">
                  <div class="icon stack"><i class="fas fa-layer-group"></i></div>
                  <div class="pro-stat-text">
                    <p class="pro-stat-number">5+</p>
                    <p class="pro-stat-label">Key Features</p>
                  </div>
                </div>
                <div class="pro-stat-box">
                  <div class="icon"><i class="fas fa-users"></i></div>
                  <div class="pro-stat-text">
                    <p class="pro-stat-number">100%</p>
                    <p class="pro-stat-label">Adoption</p>
                  </div>
                </div>
              </div>
              <div class="buttons">
                <a href="#" class="btn live-demo">Live Demo</a>
                <a href="#" class="btn github">Source Code</a>
              </div>
              <div class="tech-used">
                <h3>Technology used</h3>
                <div class="tech-list">
                  <div class="tech-item"><i class="fab fa-python"></i> Python</div>
                  <div class="tech-item"><i class="devicon-django-plain"></i> Django</div>
                  <div class="tech-item"><i class="fab fa-js"></i> JavaScript</div>
                  <div class="tech-item"><i class="fab fa-bootstrap"></i> Bootstrap</div>
                </div>
              </div>
            </div>
            <div class="preview">
              <div class="preview-img-container">
                <img src="assets/images/exam-system.png" alt="Online Examination System" class="preview-img">
              </div>
              <div class="features">
                <h2>Features</h2>
                <ul>
                  <li><strong>Secure Exam Creation:</strong> Create exams with various question types and time limits.</li>
                  <li><strong>Auto-Grading:</strong> Automatic grading for objective questions with instant results.</li>
                  <li><strong>Analytics Dashboard:</strong> Detailed analytics for both students and instructors.</li>
                  <li><strong>User Management:</strong> Different roles for administrators, teachers, and students.</li>
                  <li><strong>Responsive Design:</strong> Works on all devices from desktops to mobile phones.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (projectId === 'freelancify') {
      modalProjectContent.innerHTML = `
        <div class="pro-container">
          <div class="top-bar">
            <button class="back-btn">Back</button>
            <p class="breadcrumb">Project > <span>Freelancify</span></p>
          </div>
          <div class="main-content">
            <div class="left">
              <h1 class="title">Freelancify</h1>
              <p class="description">
                Marketplace for freelancers and clients with profiles, job postings, and chat.
              </p>
              <div class="project-stats">
                <div class="pro-stat-box">
                  <div class="icon code"><i class="fas fa-code"></i></div>
                  <div class="pro-stat-text">
                    <p class="pro-stat-number">3</p>
                    <p class="pro-stat-label">Technologies</p>
                  </div>
                </div>
                <div class="pro-stat-box">
                  <div class="icon stack"><i class="fas fa-layer-group"></i></div>
                  <div class="pro-stat-text">
                    <p class="pro-stat-number">4</p>
                    <p class="pro-stat-label">Key Features</p>
                  </div>
                </div>
              </div>
              <div class="buttons">
                <a href="#" class="btn live-demo">Live Demo</a>
                <a href="#" class="btn github">Source Code</a>
              </div>
              <div class="tech-used">
                <h3>Technology used</h3>
                <div class="tech-list">
                  <div class="tech-item"><i class="fab fa-js"></i> JavaScript</div>
                  <div class="tech-item"><i class="fab fa-discord"></i> Discord API</div>
                  <div class="tech-item"><i class="fab fa-html5"></i> HTML5</div>
                </div>
              </div>
            </div>
            <div class="preview">
              <div class="preview-img-container">
                <img src="assets/images/freelancify.png" alt="Freelancify" class="preview-img">
              </div>
              <div class="features">
                <h2>Features</h2>
                <ul>
                  <li><strong>Profile Creation:</strong> Users can create detailed profiles.</li>
                  <li><strong>Job Postings:</strong> Clients can post and manage job listings.</li>
                  <li><strong>Real-time Chat:</strong> Built-in messaging for communication.</li>
                  <li><strong>Responsive Design:</strong> Accessible on all devices.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (projectId === 'expensetracker' || projectId === 'expensetracker2') {
      modalProjectContent.innerHTML = `
        <div class="pro-container">
          <div class="top-bar">
            <button class="back-btn">Back</button>
            <p class="breadcrumb">Project > <span>Expense Tracker</span></p>
          </div>
          <div class="main-content">
            <div class="left">
              <h1 class="title">Expense Tracker</h1>
              <p class="description">
                Personal finance app for tracking spending and visualizing budgets.
              </p>
              <div class="project-stats">
                <div class="pro-stat-box">
                  <div class="icon code"><i class="fas fa-code"></i></div>
                  <div class="pro-stat-text">
                    <p class="pro-stat-number">3</p>
                    <p class="pro-stat-label">Technologies</p>
                  </div>
                </div>
                <div class="pro-stat-box">
                  <div class="icon stack"><i class="fas fa-layer-group"></i></div>
                  <div class="pro-stat-text">
                    <p class="pro-stat-number">3</p>
                    <p class="pro-stat-label">Key Features</p>
                  </div>
                </div>
              </div>
              <div class="buttons">
                <a href="#" class="btn live-demo">Live Demo</a>
                <a href="#" class="btn github">Source Code</a>
              </div>
              <div class="tech-used">
                <h3>Technology used</h3>
                <div class="tech-list">
                  <div class="tech-item"><i class="fab fa-js"></i> JavaScript</div>
                  <div class="tech-item"><i class="fab fa-html5"></i> HTML5</div>
                  <div class="tech-item"><i class="fab fa-css3-alt"></i> CSS3</div>
                </div>
              </div>
            </div>
            <div class="preview">
              <div class="preview-img-container">
                <img src="assets/images/expense-tracker.png" alt="Expense Tracker" class="preview-img">
              </div>
              <div class="features">
                <h2>Features</h2>
                <ul>
                  <li><strong>Expense Logging:</strong> Track daily spending with categories.</li>
                  <li><strong>Budget Visualization:</strong> Charts for spending patterns.</li>
                  <li><strong>Responsive Design:</strong> Works on all devices.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      modalProjectContent.innerHTML = `<p>No details available for project: ${projectId}</p>`;
    }
    projectModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    const backBtn = modalProjectContent.querySelector('.back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', function() {
        console.log('Back button clicked');
        projectModal.style.display = 'none';
        document.body.style.overflow = '';
      });
    }
  }
});