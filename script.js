const themeToggle = document.getElementById('themeToggle');
const themeToggleMobile = document.getElementById('themeToggleMobile');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function toggleTheme() {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  if (themeToggle) themeToggle.textContent = isLight ? '☀️' : '🌙';
  if (themeToggleMobile) themeToggleMobile.textContent = isLight ? '☀️ Dark / Light Mode' : '🌙 Dark / Light Mode';
}

if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
}

if (navLinks) {
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.animate').forEach(el => observer.observe(el));

// Hero animates on load immediately
document.querySelectorAll('.hero .animate').forEach(el => {
  setTimeout(() => el.classList.add('visible'), 100);
});

// ===== FEATURED PROJECTS =====
function renderFeaturedProjects() {
  const grid = document.getElementById('featuredProjectsGrid');
  if (!grid) return;

  const projects = JSON.parse(localStorage.getItem('aw_projects') || '[]');

  if (projects.length === 0) {
    grid.innerHTML = '';
    return;
  }

  grid.innerHTML = projects.map((p, i) => `
    <a href="${p.link || '#'}" target="_blank" class="project-card animate delay-${(i % 3) + 1}" style="text-decoration:none">
      ${p.img
        ? `<img src="${p.img}" alt="${p.title}" class="project-img" />`
        : `<div class="project-img-placeholder"></div>`}
      <div class="project-info">
        <h3>${p.title}</h3>
        ${p.desc ? `<p>${p.desc}</p>` : ''}
        ${p.tags && p.tags.length ? `<div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
      </div>
    </a>
  `).join('');

  // observe new cards for animation
  grid.querySelectorAll('.animate').forEach(el => observer.observe(el));
}

renderFeaturedProjects();
