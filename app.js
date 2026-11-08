'use strict';
const programs = [
  {
    "id": "web-dev",
    "title": "Web Development",
    "category": "development",
    "icon": "</>",
    "tint": "#e8e2f7",
    "summary": "Turn ideas into responsive websites and full-stack experiences.",
    "tags": [
      "HTML & CSS",
      "JavaScript",
      "React"
    ],
    "skills": [
      "HTML5, CSS3, JavaScript (ES6+)",
      "React.js and Node.js with Express",
      "RESTful API design and integration",
      "Database management with MongoDB"
    ],
    "project": "Building a full-stack e-commerce application.",
    "description": "Explore front-end and back-end web technologies and practice building a modern web application."
  },
  {
    "id": "app-dev",
    "title": "App Development",
    "category": "development",
    "icon": "▣",
    "tint": "#e4edda",
    "summary": "Create thoughtful mobile experiences for iOS and Android.",
    "tags": [
      "Flutter",
      "React Native",
      "UI / UX"
    ],
    "skills": [
      "Cross-platform frameworks like Flutter or React Native",
      "Responsive UI/UX design principles",
      "State management (e.g., Provider, Redux)",
      "API integration"
    ],
    "project": "Developing a social media or a productivity app.",
    "description": "Focusing on cross-platform mobile development, this internship will teach you to build and ship mobile applications that run on both iOS and Android."
  },
  {
    "id": "python",
    "title": "Python Programming",
    "category": "programming",
    "icon": "Py",
    "tint": "#f7edcd",
    "summary": "Explore data, automate the everyday, and solve problems with code.",
    "tags": [
      "Python",
      "Pandas",
      "Automation"
    ],
    "skills": [
      "Foundational Python and object-oriented programming",
      "Data analysis with Pandas and NumPy",
      "Introduction to machine learning with Scikit-learn",
      "Web frameworks like Django or Flask"
    ],
    "project": "Creating a data visualization dashboard or an automated web scraper.",
    "description": "This is a comprehensive internship for those interested in Python’s versatility. You will learn how to use Python for various applications, including data analysis, automation, and back-end web development."
  },
  {
    "id": "java",
    "title": "Java Programming",
    "category": "programming",
    "icon": "{ }",
    "tint": "#f5e1d8",
    "summary": "Build a strong foundation for reliable, scalable applications.",
    "tags": [
      "Java",
      "Spring Boot",
      "SQL"
    ],
    "skills": [
      "Core Java and OOP principles",
      "Spring Boot for back-end development",
      "Database integration with SQL",
      "Microservices architecture and RESTful API development"
    ],
    "project": "Developing the backend for an online banking system.",
    "description": "Designed for aspiring enterprise developers, this program focuses on core Java and object-oriented programming principles. You will be building a full-stack application using modern frameworks."
  }
];
let saved = new Set();
try { const value = JSON.parse(localStorage.getItem('internship-studio-saved') || '[]'); if (Array.isArray(value)) saved = new Set(value.filter(id => programs.some(p => p.id === id))); } catch {}
let filter = 'all';
let currentProgram;
const grid = document.querySelector('#program-grid');
const search = document.querySelector('#search');
const dialog = document.querySelector('#details');
function render() {
  const query = search.value.trim().toLowerCase();
  const visible = programs.filter(p => (filter === 'all' || (filter === 'saved' ? saved.has(p.id) : p.category === filter)) && [p.title,p.summary,...p.tags,...p.skills].join(' ').toLowerCase().includes(query));
  grid.innerHTML = visible.map(p => `<article class="card"><div class="card-top"><span class="program-icon" style="--tint:${p.tint}" aria-hidden="true">${p.icon === '</>' ? '&lt;/&gt;' : p.icon}</span><button class="save" data-save="${p.id}" aria-label="${saved.has(p.id) ? 'Unsave' : 'Save'} ${p.title}" aria-pressed="${saved.has(p.id)}">${saved.has(p.id) ? '★' : '☆'}</button></div><p class="category">${p.category} · Sample program</p><h3>${p.title}</h3><p class="card-desc">${p.summary}</p><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div><div class="card-bottom"><span class="meta">◷ 1–2 months &nbsp; · &nbsp; Virtual</span><button class="details-btn" data-details="${p.id}" aria-label="View ${p.title} details">View details <span aria-hidden="true">↗</span></button></div></article>`).join('');
  document.querySelector('#results-count').textContent = `${visible.length} ${visible.length === 1 ? 'program' : 'programs'}${filter === 'saved' ? ' saved on this device' : ' to explore'}`;
  document.querySelector('#saved-count').textContent = saved.size;
  document.querySelector('#empty').hidden = visible.length !== 0;
  document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
}
function toggleSave(id) {
  if (saved.has(id)) saved.delete(id); else saved.add(id);
  let persisted = true;
  try { localStorage.setItem('internship-studio-saved', JSON.stringify([...saved])); } catch { persisted = false; }
  document.querySelector('#announcement').textContent = `${saved.has(id) ? 'Program saved.' : 'Program removed from saved.'}${persisted ? '' : ' Browser storage is unavailable; changes last for this visit only.'}`;
  render();
  if (currentProgram) updateDialogSave();
}
function updateDialogSave() { const button = document.querySelector('#dialog-save'); button.textContent = saved.has(currentProgram.id) ? 'Remove from saved ★' : 'Save this path ☆'; button.setAttribute('aria-pressed', String(saved.has(currentProgram.id))); }
grid.addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) { const id = saveButton.dataset.save; toggleSave(id); (grid.querySelector(`[data-save="${id}"]`) || document.querySelector('[data-filter="saved"]')).focus(); return; }
  const button = event.target.closest('[data-details]');
  if (!button) return;
  currentProgram = programs.find(p => p.id === button.dataset.details);
  document.querySelector('#dialog-title').textContent = `${currentProgram.title} Internship`;
  document.querySelector('#dialog-category').textContent = `${currentProgram.category} / learning path`;
  document.querySelector('#dialog-description').textContent = currentProgram.description;
  document.querySelector('#dialog-skills').replaceChildren(...currentProgram.skills.map(skill => { const li = document.createElement('li'); li.textContent = skill; return li; }));
  document.querySelector('#dialog-project').textContent = currentProgram.project;
  updateDialogSave(); dialog.showModal();
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { const r = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close(); });
dialog.addEventListener('close', () => { const id = currentProgram?.id; currentProgram = undefined; (grid.querySelector(`[data-details="${id}"]`) || document.querySelector('[data-filter="saved"]')).focus(); });
document.querySelector('#dialog-save').addEventListener('click', () => toggleSave(currentProgram.id));
search.addEventListener('input', render);
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; render(); }));
document.querySelector('#saved-nav').addEventListener('click', () => { filter = 'saved'; search.value = ''; render(); document.querySelector('#programs').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); document.querySelector('[data-filter="saved"]').focus({preventScroll:true}); });
document.querySelector('#reset').addEventListener('click', () => { filter = 'all'; search.value = ''; render(); search.focus(); });
render();
