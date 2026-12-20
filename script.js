// Menú móvil desplegable
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// Copiar comandos al portapapeles con aviso
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.cmd-card').forEach((card) => {
  card.addEventListener('click', () => {
    const cmd = card.getAttribute('data-copy');
    if (!cmd) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(() => {
        showToast(`Copiado: ${cmd}`);
      }).catch(() => {
        showToast(`Comando: ${cmd}`);
      });
    } else {
      showToast(`Comando: ${cmd}`);
    }
  });
});

// Animación ligera en las estadísticas
const counters = document.querySelectorAll('.stat-number');
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.getAttribute('data-target') || 0);
    const suffix = el.getAttribute('data-suffix') || '';
    if (!target) return;

    let current = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = `${current}${suffix}`;
    }, 30);

    obs.unobserve(el);
  });
}, { threshold: 0.4 });

counters.forEach((c) => observer.observe(c));
