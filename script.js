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

// Panel interactivo de vista previa
const channelNameEl = document.getElementById('channelName');
const privacyBadgeEl = document.getElementById('privacyBadge');
const panelFeedbackEl = document.getElementById('panelFeedback');
const btnRename = document.getElementById('btnRename');
const btnLimit = document.getElementById('btnLimit');
const btnRegion = document.getElementById('btnRegion');
const btnPublic = document.getElementById('btnPublic');
const btnPrivate = document.getElementById('btnPrivate');
const btnKick = document.getElementById('btnKick');
const btnDelete = document.getElementById('btnDelete');

const names = ['Canal de lumiuser', 'Sala XP · Nivel 12', 'Lounge de Lumi'];
const limits = ['Sin límite', 'Máx. 5 usuarios', 'Máx. 10 usuarios'];
const regions = ['Automática', 'US Este', 'Europa'];
let nameIdx = 0;
let limitIdx = 0;
let regionIdx = 0;

if (btnRename && channelNameEl) {
  btnRename.addEventListener('click', () => {
    nameIdx = (nameIdx + 1) % names.length;
    channelNameEl.textContent = names[nameIdx];
    panelFeedbackEl.textContent = `Nombre actualizado a "${names[nameIdx]}"`;
  });
}

if (btnLimit) {
  btnLimit.addEventListener('click', () => {
    limitIdx = (limitIdx + 1) % limits.length;
    panelFeedbackEl.textContent = `Límite configurado: ${limits[limitIdx]}`;
  });
}

if (btnRegion) {
  btnRegion.addEventListener('click', () => {
    regionIdx = (regionIdx + 1) % regions.length;
    panelFeedbackEl.textContent = `Región seleccionada: ${regions[regionIdx]}`;
  });
}

if (btnPublic && btnPrivate && privacyBadgeEl) {
  btnPublic.addEventListener('click', () => {
    privacyBadgeEl.textContent = 'Público';
    btnPublic.classList.add('active-state');
    btnPrivate.classList.remove('active-state');
    panelFeedbackEl.textContent = 'El canal ahora es público para el servidor.';
  });

  btnPrivate.addEventListener('click', () => {
    privacyBadgeEl.textContent = 'Privado';
    btnPrivate.classList.add('active-state');
    btnPublic.classList.remove('active-state');
    panelFeedbackEl.textContent = 'El canal ahora está en modo privado.';
  });
}

if (btnKick) {
  btnKick.addEventListener('click', () => {
    panelFeedbackEl.textContent = 'Gestión de miembros abierta en el panel.';
  });
}

if (btnDelete && channelNameEl) {
  btnDelete.addEventListener('click', () => {
    channelNameEl.textContent = 'Sala nueva de Lumi';
    panelFeedbackEl.textContent = 'Canal reiniciado en la vista previa.';
  });
}
