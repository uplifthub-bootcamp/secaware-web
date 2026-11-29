import { el } from '/js/dom.js';

const NAV_LINKS = [
  { text: 'Courses', href: '/index.html' },
  { text: 'Log in', href: '/login.html' },
  { text: 'Sign up', href: '/register.html' },
];

function isCurrentPage(href) {
  return location.pathname === href || (location.pathname === '/' && href === '/index.html');
}

function navLink({ text, href }) {
  const link = el('a', { href, text });
  if (isCurrentPage(href)) {
    link.setAttribute('aria-current', 'page');
  }
  return link;
}

// Every page calls this, so the header and footer are written once.
export function renderLayout() {
  const brand = el('a', { class: 'brand', href: '/index.html', text: 'SecAware' });
  const nav = el('nav', { class: 'site-nav', 'aria-label': 'Main' }, ...NAV_LINKS.map(navLink));
  document.querySelector('#site-header').replaceChildren(el('div', { class: 'header-inner' }, brand, nav));
  document.querySelector('#site-footer').replaceChildren(
    el('p', { text: 'SecAware is a free, open-source training project.' }),
  );
}