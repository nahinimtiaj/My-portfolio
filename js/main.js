/**
 * ============================================================
 * DATA ANALYST PORTFOLIO - MAIN JAVASCRIPT
 * ============================================================
 *
 * BEGINNER'S GUIDE TO THIS FILE:
 * --------------------------------
 * This file reads your portfolio.json and builds the whole
 * website automatically. You almost NEVER need to edit this file.
 *
 * To change content → edit data/portfolio.json instead!
 *
 * HOW IT WORKS (simplified):
 * 1. It loads your JSON file (your data)
 * 2. It builds each section of the page from that data
 * 3. It adds animations and interactions
 * ============================================================
 */

// ============================================================
// STEP 1: Load the JSON data and start everything
// ============================================================
async function init() {
  try {
    // Fetch = "go get this file from the folder"
    const response = await fetch('./data/portfolio.json');
    const data = await response.json();

    // Now build each section using the data
    buildNavbar(data.personal);
    buildHero(data.personal);
    buildStats(data.stats);
    buildAbout(data.about, data.personal);
    buildSkills(data.skills, data.tools);
    buildProjects(data.projects);
    buildTestimonials(data.testimonials);
    buildContact(data.personal, data.contact);
    buildFooter(data.personal);

    // Start animations after building the page
    initScrollAnimations();
    initNavbarScroll();
    initNavMobile();
    initActiveNavLinks();
    initTypingEffect(data.personal.name);
    initParticles();

  } catch (error) {
    console.error('Error loading portfolio data:', error);
    // Show an error message on screen
    document.body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;height:100vh;flex-direction:column;gap:1rem;font-family:sans-serif;color:#888;background:#0a0a0f;">
        <div style="font-size:3rem">⚠️</div>
        <h2 style="color:#e8e8f0">Portfolio loading error</h2>
        <p>Make sure you're using a local server (not just opening the file directly).</p>
        <p style="font-size:0.8rem;background:#1a1a2e;padding:1rem;border-radius:8px;color:#6c63ff">
          Run: <strong>npx serve .</strong> in the portfolio folder
        </p>
      </div>
    `;
  }
}

// ============================================================
// STEP 2: Build the Navigation Bar
// ============================================================
function buildNavbar(personal) {
  const navbar = document.getElementById('navbar');
  navbar.innerHTML = `
    <div class="container">
      <nav class="nav-inner">
        <a href="#hero" class="nav-logo">${getInitials(personal.name)}<span style="color:var(--color-accent)">.</span></a>

        <ul class="nav-links" id="navLinks">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#testimonials">Reviews</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="${personal.resumeLink}" class="btn btn-outline btn-sm nav-cta" id="resumeBtn">
          📄 Resume
        </a>

        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </nav>
    </div>
  `;
}

// Helper: Turn "Alex Johnson" → "AJ"
function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('');
}

// ============================================================
// STEP 3: Build the Hero Section
// ============================================================
function buildHero(personal) {
  const hero = document.getElementById('hero');
  hero.innerHTML = `
    <!-- Animated background elements -->
    <div class="hero-bg">
      <div class="hero-orb hero-orb-1"></div>
      <div class="hero-orb hero-orb-2"></div>
      <div class="hero-orb hero-orb-3"></div>
      <div class="hero-grid"></div>
    </div>

    <div class="container">
      <div class="hero-content">
        <!-- Status badge -->
        <div class="hero-badge">
          <span class="dot"></span>
          Open to opportunities
        </div>

        <!-- Name - has a typing effect applied by JS -->
        <h1 class="hero-name gradient-text" id="heroName"></h1>

        <!-- Title -->
        <p class="hero-title">
          <span>${personal.title}</span> &amp; MSc. Data Analysis
        </p>

        <!-- Short bio -->
        <p class="hero-bio">${personal.shortBio}</p>

        <!-- Action buttons -->
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary" id="viewProjectsBtn">
            🚀 View My Work
          </a>
          <a href="#contact" class="btn btn-outline" id="contactMeBtn">
            📬 Contact Me
          </a>
        </div>

        <!-- Social links -->
        <div class="hero-social">
          <a href="${personal.linkedin}" target="_blank" rel="noopener" id="linkedinLink" title="LinkedIn">
            in
          </a>
          <a href="${personal.github}" target="_blank" rel="noopener" id="githubLink" title="GitHub">
            GH
          </a>
          <a href="mailto:${personal.email}" id="emailLink" title="Email">
            ✉
          </a>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="hero-scroll">
      <div class="hero-scroll-line"></div>
      <span>Scroll</span>
    </div>
  `;

  // Add ripple effect to buttons
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', createRipple);
  });
}

// ============================================================
// STEP 4: Build the Stats Bar
// ============================================================
function buildStats(stats) {
  const section = document.getElementById('stats');
  const items = stats.map(s => `
    <div class="stat-item reveal">
      <span class="stat-number" data-target="${s.number}">${s.number}</span>
      <span class="stat-label">${s.label}</span>
    </div>
  `).join('');

  section.innerHTML = `
    <div class="container">
      <div class="stats-grid">${items}</div>
    </div>
  `;
}

// ============================================================
// STEP 5: Build the About Section
// ============================================================
function buildAbout(about, personal) {
  const section = document.getElementById('about');

  const paragraphs = about.paragraphs.map(p => `<p>${p}</p>`).join('');

  const eduCards = about.education.map(edu => `
    <div class="edu-card reveal">
      <div class="edu-icon">🎓</div>
      <div>
        <div class="edu-degree">${edu.degree}</div>
        <div class="edu-school">${edu.school}</div>
        <div class="edu-year">${edu.year}</div>
        <div class="edu-desc">${edu.description}</div>
      </div>
    </div>
  `).join('');

  section.innerHTML = `
    <div class="container">
      <div class="about-grid">

        <!-- LEFT: Photo -->
        <div class="about-image-wrapper reveal">
          <div class="about-image-frame">
            <div class="about-photo-placeholder" id="profilePhotoWrapper">
              <div class="placeholder-icon">👤</div>
              <p>Add your photo in<br><code>assets/images/profile.jpg</code></p>
            </div>
          </div>
          <div class="about-badge-float">
            <div class="badge-icon">🎓</div>
            <div>
              <div class="badge-text">Education</div>
              <div class="badge-value">MSc. Data Analysis</div>
            </div>
          </div>
        </div>

        <!-- RIGHT: Content -->
        <div class="about-content">
          <span class="section-tag">👋 About Me</span>
          <h2 class="section-title">The Story<br>Behind the Data</h2>
          <div class="section-subtitle" style="max-width:100%">
            ${paragraphs}
          </div>

          <div class="education-cards">
            <h3 style="font-size:var(--text-lg);margin-bottom:var(--space-2);color:var(--color-text-muted)">Education</h3>
            ${eduCards}
          </div>

          <div style="margin-top:var(--space-8)">
            <a href="${personal.resumeLink}" class="btn btn-primary" id="downloadResumeBtn">
              📄 Download Resume
            </a>
          </div>
        </div>

      </div>
    </div>
  `;

  // Try to load actual profile image (if user has added one)
  const img = new Image();
  img.onload = () => {
    document.getElementById('profilePhotoWrapper').outerHTML = `
      <img src="${personal.profileImage}" alt="${personal.name}" class="about-photo">
    `;
  };
  img.src = personal.profileImage;
}

// ============================================================
// STEP 6: Build the Skills Section
// ============================================================
function buildSkills(skills, tools) {
  const section = document.getElementById('skills');

  // Build skill category cards
  const skillCards = skills.map(cat => {
    const items = cat.items.map(item => `
      <div class="skill-item">
        <div class="skill-header">
          <span class="skill-name">${item.name}</span>
          <span class="skill-pct">${item.level}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-fill" data-level="${item.level}"></div>
        </div>
      </div>
    `).join('');

    return `
      <div class="skill-category reveal">
        <div class="skill-cat-icon">${cat.icon}</div>
        <div class="skill-cat-name">${cat.category}</div>
        <div class="skill-items">${items}</div>
      </div>
    `;
  }).join('');

  // Build tool chips
  const toolChips = tools.map(tool => `
    <div class="tool-chip reveal">
      <span class="tool-icon">${tool.icon}</span>
      <span class="tool-name">${tool.name}</span>
    </div>
  `).join('');

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-tag">🛠️ Expertise</span>
        <h2 class="section-title">Skills & Tools</h2>
        <p class="section-subtitle" style="margin:0 auto">
          From raw data to stunning visualizations — here's my toolkit for turning numbers into decisions.
        </p>
      </div>

      <div class="skills-grid">${skillCards}</div>

      <div style="margin-top:var(--space-16)">
        <h3 style="text-align:center;color:var(--color-text-muted);font-size:var(--text-sm);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:var(--space-8)">
          Technologies I Work With
        </h3>
        <div class="tools-grid">${toolChips}</div>
      </div>
    </div>
  `;

  // Animate skill bars when they come into view
  initSkillBars();
}

// ============================================================
// STEP 7: Build the Projects Section
// ============================================================
let allProjects = [];

function buildProjects(projects) {
  allProjects = projects;
  const section = document.getElementById('projects');

  // Get unique categories for filter buttons
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filterBtns = categories.map((cat, i) => `
    <button class="filter-btn ${i === 0 ? 'active' : ''}"
            data-filter="${cat}"
            id="filter-${cat.replace(/\s+/g, '-').toLowerCase()}">
      ${cat}
    </button>
  `).join('');

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-tag">💼 Portfolio</span>
        <h2 class="section-title">Featured Projects</h2>
        <p class="section-subtitle" style="margin:0 auto">
          Real-world data problems I've solved. Click any project to see the full case study.
        </p>
      </div>

      <div class="projects-filter">${filterBtns}</div>
      <div class="projects-grid" id="projectsGrid"></div>
    </div>
  `;

  renderProjects(projects);

  // Filter button logic
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const filtered = filter === 'All'
        ? projects
        : projects.filter(p => p.category === filter);

      renderProjects(filtered);
    });
  });
}

// Renders project cards into the grid
function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projects.map(project => {
    const toolTags = project.tools.map(t => `<span class="tool-tag">${t}</span>`).join('');

    // Figure out what image to show
    const imageHTML = `
      <div class="project-image">
        <div class="project-image-placeholder" id="proj-img-${project.id}">
          ${getProjectEmoji(project.category)}
        </div>
        <div class="project-overlay">
          <span class="project-overlay-text">🔍 View Case Study</span>
        </div>
      </div>
    `;

    const cardHTML = `
      <div class="${project.featured ? 'project-inner' : ''}">
        ${imageHTML}
        <div class="project-body">
          <div class="project-category">${project.category}</div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="project-tools">${toolTags}</div>
          <div class="project-links">
            <a href="${project.githubLink}" target="_blank" rel="noopener"
               class="btn btn-outline btn-sm" id="github-${project.id}">
              🔗 GitHub
            </a>
            <a href="${project.liveLink}" target="_blank" rel="noopener"
               class="btn btn-sm" style="background:rgba(108,99,255,0.15);color:var(--color-accent);border:1px solid rgba(108,99,255,0.3)" id="live-${project.id}">
              🚀 Live
            </a>
          </div>
        </div>
      </div>
    `;

    return `
      <div class="project-card ${project.featured ? 'featured' : ''} reveal"
           data-project-id="${project.id}"
           style="animation-delay: ${projects.indexOf(project) * 0.1}s">
        ${cardHTML}
      </div>
    `;
  }).join('');

  // Load real images if they exist
  projects.forEach(project => {
    const img = new Image();
    img.onload = () => {
      const placeholder = document.getElementById(`proj-img-${project.id}`);
      if (placeholder) {
        placeholder.outerHTML = `
          <img src="${project.image}" alt="${project.title}" loading="lazy">
        `;
      }
    };
    img.src = project.image;
  });

  // Click to open modal
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't open modal when clicking links
      if (e.target.closest('a')) return;
      const id = parseInt(card.dataset.projectId);
      const project = allProjects.find(p => p.id === id);
      if (project) openModal(project);
    });
  });

  // Re-trigger scroll animations
  initScrollAnimations();
}

// Returns an emoji based on project category
function getProjectEmoji(category) {
  const map = {
    'Visualization': '📊', 'Machine Learning': '🤖',
    'Data Analysis': '🔍', 'Business Intelligence': '💼',
    'default': '📈'
  };
  return `<span style="font-size:4rem">${map[category] || map['default']}</span>`;
}

// ============================================================
// STEP 8: Project Modal (Case Study Popup)
// ============================================================
function openModal(project) {
  const overlay = document.getElementById('modalOverlay');
  const toolTags = project.tools.map(t => `<span class="tool-tag">${t}</span>`).join('');

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-header">
      <div>
        <div class="project-category">${project.category}</div>
        <h2 style="font-size:var(--text-2xl);font-weight:800">${project.title}</h2>
      </div>
      <button class="modal-close" id="modalCloseBtn">✕</button>
    </div>

    <div class="modal-body">
      <!-- Project image -->
      <div style="width:100%;aspect-ratio:16/7;background:var(--gradient-card);border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;font-size:5rem;margin-bottom:var(--space-8)" id="modalImg">
        ${getProjectEmoji(project.category)}
      </div>

      <!-- Tools used -->
      <div style="margin-bottom:var(--space-8)">
        <p style="font-size:var(--text-xs);text-transform:uppercase;letter-spacing:0.1em;color:var(--color-text-muted);margin-bottom:var(--space-3)">Tools Used</p>
        <div style="display:flex;flex-wrap:wrap;gap:var(--space-2)">${toolTags}</div>
      </div>

      <!-- Case study steps -->
      <div class="case-study">
        <div class="case-step">
          <div class="case-step-label">🔴 The Problem</div>
          <div class="case-step-text">${project.problem}</div>
        </div>
        <div class="case-step">
          <div class="case-step-label">🟡 The Analysis</div>
          <div class="case-step-text">${project.analysis}</div>
        </div>
        <div class="case-step">
          <div class="case-step-label">🟢 The Result</div>
          <div class="case-step-text">${project.result}</div>
        </div>
      </div>

      <!-- Links -->
      <div style="display:flex;gap:var(--space-4);margin-top:var(--space-8)">
        <a href="${project.githubLink}" target="_blank" class="btn btn-primary" id="modalGithubBtn">
          🔗 View on GitHub
        </a>
        <a href="${project.liveLink}" target="_blank" class="btn btn-outline" id="modalLiveBtn">
          🚀 Live Demo
        </a>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Try to load real image
  const img = new Image();
  img.onload = () => {
    const el = document.getElementById('modalImg');
    if (el) el.outerHTML = `<img src="${project.image}" alt="${project.title}" class="modal-image">`;
  };
  img.src = project.image;

  // Close button
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================================
// STEP 9: Build Testimonials
// ============================================================
function buildTestimonials(testimonials) {
  const section = document.getElementById('testimonials');

  const cards = testimonials.map(t => {
    const initials = t.name.split(' ').map(n => n[0]).join('');
    return `
      <div class="testimonial-card reveal">
        <div class="quote-icon">"</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <div class="author-avatar" style="background:var(--gradient-hero)">${initials}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-role">${t.role}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-tag">💬 Reviews</span>
        <h2 class="section-title">What People Say</h2>
      </div>
      <div class="testimonials-grid">${cards}</div>
    </div>
  `;
}

// ============================================================
// STEP 10: Build Contact Section
// ============================================================
function buildContact(personal, contact) {
  const section = document.getElementById('contact');

  section.innerHTML = `
    <div class="container">
      <div class="contact-grid">

        <!-- LEFT: Info -->
        <div class="contact-info reveal">
          <span class="section-tag">📬 Contact</span>
          <h2 class="section-title">${contact.heading}</h2>
          <p class="section-subtitle">${contact.subheading}</p>

          <div class="contact-item">
            <div class="contact-icon">✉️</div>
            <div>
              <div class="contact-label">Email</div>
              <div class="contact-value">
                <a href="mailto:${personal.email}" id="contactEmailLink">${personal.email}</a>
              </div>
            </div>
          </div>

          <div class="contact-item">
            <div class="contact-icon">💼</div>
            <div>
              <div class="contact-label">LinkedIn</div>
              <div class="contact-value">
                <a href="${personal.linkedin}" target="_blank" id="contactLinkedIn">Connect on LinkedIn</a>
              </div>
            </div>
          </div>

          <div class="contact-item">
            <div class="contact-icon">🔗</div>
            <div>
              <div class="contact-label">GitHub</div>
              <div class="contact-value">
                <a href="${personal.github}" target="_blank" id="contactGitHub">View my repos</a>
              </div>
            </div>
          </div>

          <div class="social-links-row">
            <a href="${personal.linkedin}" target="_blank" class="social-link" id="socialLinkedIn">
              <span>in</span> LinkedIn
            </a>
            <a href="${personal.github}" target="_blank" class="social-link" id="socialGitHub">
              <span>GH</span> GitHub
            </a>
          </div>
        </div>

        <!-- RIGHT: Form -->
        <div class="contact-form reveal reveal-delay-2" id="contactFormWrapper">
          <h3 style="font-size:var(--text-xl);font-weight:700;margin-bottom:var(--space-6)">
            Send me a message
          </h3>

          <form id="contactForm" novalidate>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="formName">Your Name</label>
                <input type="text" id="formName" name="name" class="form-input"
                       placeholder="Jane Smith" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="formEmail">Your Email</label>
                <input type="email" id="formEmail" name="email" class="form-input"
                       placeholder="jane@company.com" required>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="formSubject">Subject</label>
              <input type="text" id="formSubject" name="subject" class="form-input"
                     placeholder="Job opportunity / Collaboration / Question">
            </div>

            <div class="form-group">
              <label class="form-label" for="formMessage">Message</label>
              <textarea id="formMessage" name="message" class="form-textarea"
                        placeholder="Tell me about the opportunity or project..." required></textarea>
            </div>

            <button type="submit" class="btn btn-primary form-submit" id="formSubmitBtn">
              🚀 Send Message
            </button>

            <div class="form-success" id="formSuccess">
              ✅ Message sent! I'll get back to you within 24 hours.
            </div>
          </form>
        </div>

      </div>
    </div>
  `;

  initContactForm(contact.formspreeEndpoint);
}

// ============================================================
// STEP 11: Build Footer
// ============================================================
function buildFooter(personal) {
  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <div class="container">
      <div class="footer-inner">
        <div class="footer-logo">${getInitials(personal.name)}.</div>
        <p class="footer-copy">
          Crafted with <span>♥</span> by ${personal.name} · ${new Date().getFullYear()}
        </p>
        <div style="display:flex;gap:1rem">
          <a href="${personal.linkedin}" target="_blank" id="footerLinkedIn"
             style="color:var(--color-text-muted);font-size:0.875rem">LinkedIn</a>
          <a href="${personal.github}" target="_blank" id="footerGitHub"
             style="color:var(--color-text-muted);font-size:0.875rem">GitHub</a>
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// ANIMATIONS & INTERACTIONS
// ============================================================

// Typing effect for hero name
function initTypingEffect(name) {
  const el = document.getElementById('heroName');
  if (!el) return;

  el.innerHTML = '';
  let cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  el.appendChild(cursor);

  let i = 0;
  const type = () => {
    if (i < name.length) {
      el.insertBefore(document.createTextNode(name[i]), cursor);
      i++;
      setTimeout(type, 80);
    } else {
      // Remove cursor after typing is done (optional - keep it blinking)
      setTimeout(() => { cursor.style.display = 'none'; }, 2000);
    }
  };

  setTimeout(type, 600);
}

// Scroll-triggered reveal animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Skill bar animation on scroll
function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          const level = bar.dataset.level;
          bar.style.width = level + '%';
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-category').forEach(el => observer.observe(el));
}

// Navbar becomes solid on scroll
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Mobile menu toggle
function initNavMobile() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });

  // Close on overlay click
  document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
}

// Highlight active nav link based on scroll position
function initActiveNavLinks() {
  const sections = ['about', 'skills', 'projects', 'testimonials', 'contact'];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// Contact form handler
function initContactForm(formspreeEndpoint) {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = document.getElementById('formSubmitBtn');
    const success = document.getElementById('formSuccess');

    // Button loading state
    btn.textContent = '⏳ Sending...';
    btn.disabled = true;

    // Get form data
    const data = {
      name: document.getElementById('formName')?.value,
      email: document.getElementById('formEmail')?.value,
      subject: document.getElementById('formSubject')?.value,
      message: document.getElementById('formMessage')?.value,
    };

    try {
      // If formspree is configured, send the form
      if (formspreeEndpoint && formspreeEndpoint !== 'YOUR_FORMSPREE_ID_HERE') {
        await fetch(`https://formspree.io/f/${formspreeEndpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
      } else {
        // Demo mode: just simulate sending
        await new Promise(r => setTimeout(r, 1500));
      }

      // Show success
      form.reset();
      success.classList.add('show');
      btn.textContent = '✅ Sent!';

      setTimeout(() => {
        btn.textContent = '🚀 Send Message';
        btn.disabled = false;
        success.classList.remove('show');
      }, 4000);

    } catch (error) {
      btn.textContent = '❌ Error. Try again.';
      btn.disabled = false;
    }
  });
}

// Animated floating particles in hero
function initParticles() {
  const bg = document.querySelector('.hero-bg');
  if (!bg) return;

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --duration: ${6 + Math.random() * 6}s;
      --delay: ${Math.random() * 6}s;
      opacity: 0;
    `;
    bg.appendChild(p);
  }
}

// Ripple effect on button click
function createRipple(e) {
  const btn = e.currentTarget;
  const ripple = document.createElement('span');
  ripple.className = 'btn-ripple';

  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ============================================================
// START THE APP
// ============================================================
document.addEventListener('DOMContentLoaded', init);
