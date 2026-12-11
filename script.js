const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.main-nav');
const aboutSection = document.querySelector('#nosotros');
const aboutToggle = document.querySelector('.about-toggle');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  menuButton.classList.toggle('is-open', !isOpen);
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Abrir menú');
    menuButton?.classList.remove('is-open');
    navigation.classList.remove('is-open');
  });
});

const cards = [...document.querySelectorAll('.publication-card')];
const filters = [...document.querySelectorAll('.filter')];
const search = document.querySelector('#paper-search');
let activeFilter = 'todos';

function filterPublications() {
  const term = search?.value.trim().toLowerCase() || '';

  cards.forEach((card) => {
    const matchesCategory = activeFilter === 'todos' || card.dataset.category === activeFilter;
    const matchesSearch = card.textContent.toLowerCase().includes(term);
    card.classList.toggle('hidden', !(matchesCategory && matchesSearch));
  });
}

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');
    activeFilter = filter.dataset.filter;
    filterPublications();
  });
});

search?.addEventListener('input', filterPublications);

function setAboutOpen(open) {
  aboutSection?.classList.toggle('is-open', open);
  aboutToggle?.setAttribute('aria-expanded', String(open));
  aboutToggle?.setAttribute('aria-label', open ? 'Ocultar información sobre nosotros' : 'Mostrar información sobre nosotros');
  const icon = document.querySelector('.about-icon');
  if (icon) icon.textContent = open ? '×' : '+';
}

aboutToggle?.addEventListener('click', () => {
  const open = aboutToggle.getAttribute('aria-expanded') !== 'true';
  setAboutOpen(open);
});

function syncAboutVisibility() {
  setAboutOpen(window.location.hash === '#nosotros');
}

document.querySelectorAll('a[href="#nosotros"]').forEach((link) => {
  link.addEventListener('click', () => {
    setAboutOpen(true);
  });
});

window.addEventListener('hashchange', syncAboutVisibility);
syncAboutVisibility();
