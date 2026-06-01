/* ============================================
   HIMANSHU THAKUR — PORTFOLIO 2026
   Interactive Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---------- Cursor Glow ----------
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    if (cursorGlow) {
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // ---------- Floating Particles ----------
  const particlesContainer = document.getElementById('particles');
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (8 + Math.random() * 15) + 's';
    particle.style.animationDelay = Math.random() * 10 + 's';
    particle.style.width = (1 + Math.random() * 2) + 'px';
    particle.style.height = particle.style.width;
    
    // Randomize color between cyan and subtle white
    const colors = [
      'rgba(0, 229, 255, 0.6)',
      'rgba(0, 229, 255, 0.3)',
      'rgba(255, 255, 255, 0.2)',
      'rgba(0, 200, 255, 0.4)',
    ];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.boxShadow = '0 0 6px ' + particle.style.background;
    
    particlesContainer.appendChild(particle);
  }

  // ---------- Decorative Grid Dots ----------
  const gridOverlay = document.querySelector('.hero-grid-overlay');
  if (gridOverlay) {
    for (let i = 0; i < 30; i++) {
      const dot = document.createElement('div');
      dot.classList.add('grid-dot');
      gridOverlay.appendChild(dot);
    }
  }

  // ---------- Menu Navigation ----------
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.getAttribute('data-target');
      if (target) {
        const section = document.getElementById(target);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  // ---------- Section Nav Navigation ----------
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.getAttribute('data-section');
      if (target) {
        const section = document.getElementById(target);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ---------- Intersection Observer: Reveal Animations ----------
  const revealElements = document.querySelectorAll('.reveal');
  const projectCards = document.querySelectorAll('.project-card');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Staggered reveal for project cards
  const projectObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger the animation
          const card = entry.target;
          const cardIndex = Array.from(projectCards).indexOf(card);
          setTimeout(() => {
            card.classList.add('visible');
          }, cardIndex * 150);
          projectObserver.unobserve(card);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  projectCards.forEach((card) => projectObserver.observe(card));

  // ---------- Progress Bar Animation ----------
  const progressFills = document.querySelectorAll('.progress-fill');
  
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          progressObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  progressFills.forEach((fill) => progressObserver.observe(fill));

  // ---------- Active Nav Tracking ----------
  const sections = document.querySelectorAll('.section');
  
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          // Update all nav items
          document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.toggle('active', nav.getAttribute('data-section') === id);
          });
          // Update menu items
          document.querySelectorAll('.menu-item').forEach(menu => {
            menu.classList.toggle('active', menu.getAttribute('data-target') === id);
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // ---------- Parallax on Scroll ----------
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        
        // Parallax portrait in hero
        const heroPortrait = document.querySelector('.portrait-wrapper');
        if (heroPortrait) {
          heroPortrait.style.transform = `translateY(${scrollY * 0.15}px)`;
        }

        // Fade hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
          const heroOpacity = Math.max(0, 1 - scrollY / 600);
          heroContent.style.opacity = heroOpacity;
        }

        ticking = false;
      });
      ticking = true;
    }
  });

  // ---------- Phone Mockup Tilt Effect ----------
  const phoneMockups = document.querySelectorAll('.phone-mockup');
  
  phoneMockups.forEach(mockup => {
    mockup.addEventListener('mousemove', (e) => {
      const rect = mockup.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / centerY * -5;
      const rotateY = (x - centerX) / centerX * 5;
      
      mockup.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });

    mockup.addEventListener('mouseleave', () => {
      mockup.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
  });

  // ---------- Skill Icon Hover Sound Effect (visual feedback) ----------
  const skillIcons = document.querySelectorAll('.skill-icon');
  skillIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
      icon.style.transition = 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });

  // ---------- Typed Effect for Hero Subtitle ----------
  // (Already handled via CSS animation)

  // ---------- Console Branding ----------
  console.log(
    '%c✦ HIMANSHU THAKUR — Portfolio 2026 ✦',
    'background: linear-gradient(135deg, #0a0e1a, #1a2340); color: #00e5ff; font-size: 16px; font-weight: bold; padding: 12px 24px; border-radius: 4px; border: 1px solid rgba(0, 229, 255, 0.3);'
  );
  console.log(
    '%cVideo Editor | Photo Editor | Motion Graphics | Artist',
    'color: rgba(255, 255, 255, 0.6); font-size: 11px; padding: 4px 24px;'
  );
});
