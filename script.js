const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

const roles = ['Full Stack Developer', 'Computer Science Student', 'Aspiring Data Analyst'];
const roleEl = document.getElementById('typedRole');
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  roleEl.textContent = current.slice(0, charIndex);
  let delay = deleting ? 45 : 85;
  if (!deleting && charIndex < current.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; delay = 1400; }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350; }
  setTimeout(typeRole, delay);
}
typeRole();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible', 'in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .skill-card').forEach(el => revealObserver.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();

const modal = document.getElementById('certificateModal');
const frame = document.getElementById('certificateFrame');
const modalTitle = document.getElementById('modalTitle');
const downloadLink = document.getElementById('certificateDownload');
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}
document.querySelectorAll('.certificate-view').forEach(button => {
  button.addEventListener('click', async () => {
    const file = button.dataset.file;
    try {
      const response = await fetch(file, { method: 'HEAD' });
      if (!response.ok) throw new Error('missing');
      modalTitle.textContent = button.dataset.title;
      frame.src = file;
      downloadLink.href = file;
      downloadLink.download = file.split('/').pop();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    } catch {
      showToast('Certificate file not added yet. Check README.md for setup steps.');
    }
  });
});
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  frame.src = 'about:blank';
  document.body.style.overflow = '';
}
document.getElementById('closeModal').addEventListener('click', closeModal);
modal.querySelectorAll('[data-close="true"]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.querySelector('a[download][href="assets/resume.pdf"]').addEventListener('click', async event => {
  try {
    const response = await fetch('assets/resume.pdf', { method: 'HEAD' });
    if (!response.ok) throw new Error('missing');
  } catch {
    event.preventDefault();
    showToast('Resume PDF not added yet. Add your resume as assets/resume.pdf.');
  }
});
