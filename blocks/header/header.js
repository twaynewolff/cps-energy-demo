/**
 * header — CPS Energy chrome (mobile bar, masthead, mega menu, off-canvas drawer, search).
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const SOURCE_ORIGIN = 'https://www.cpsenergy.com';
const MMA_ACTION = 'https://secure.cpsenergy.com/mma/';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (v === true) node.setAttribute(k, '');
    else if (v !== false && v != null) node.setAttribute(k, v);
  });
  node.append(...children.filter((c) => c != null));
  return node;
}

/** an SVG served through the media pipeline also gets raster webp sources: keep it vector */
function keepSvgVector(root) {
  root.querySelectorAll('picture').forEach((pic) => {
    const img = pic.querySelector('img');
    if (!img || !/\.svg(\?|$)/.test(img.getAttribute('src') || '')) return;
    pic.querySelectorAll('source').forEach((s) => {
      if (s.type !== 'image/svg+xml') s.remove();
    });
  });
}

/** the delivered pipeline wraps list-item links in <p> (#98): unwrap so `li > a` holds */
function unwrapListLinks(root) {
  root.querySelectorAll('li > p').forEach((p) => {
    const li = p.parentElement;
    while (p.firstChild) li.insertBefore(p.firstChild, p);
    p.remove();
  });
}

function clean(node) {
  node.querySelectorAll('[data-prose-index],[data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  return node;
}

function slugify(text) {
  return text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function classifySections(fragment) {
  const wrappers = [...fragment.querySelectorAll(':scope > .section')]
    .map((s) => s.querySelector('.default-content-wrapper') || s);
  const out = {
    brand: null, panels: [], tools: null, contact: null, account: null,
  };
  wrappers.forEach((w, i) => {
    const first = w.firstElementChild;
    if (!first) return;
    if (i === 0) out.brand = w;
    else if (/^H[1-6]$/.test(first.tagName)) out.account = w;
    else if (first.tagName === 'UL' && !out.tools) out.tools = w;
    else if (first.tagName === 'UL') out.contact = w;
    else if (first.tagName === 'P' && first.querySelector('a')) out.panels.push(w);
  });
  return out;
}

/** per-page language target: /en/x → <source>/es/x.html (live toggleLanguage) */
function languageHref(href) {
  if (!href || !/\/es\.html$/.test(href)) return href;
  const path = window.location.pathname.replace(/\.html$/, '').replace(/\/$/, '');
  const m = path.match(/^\/en(\/.*)?$/);
  if (!m || !m[1]) return href;
  return `${SOURCE_ORIGIN}/es${m[1]}.html`;
}

/* ---- search: submits to the source's site search, as the source header does ---- */
const SEARCH_ACTION = `${SOURCE_ORIGIN}/content/corporate/en/search.html`;

function searchForm(id, label) {
  const input = el('input', {
    class: 'search-field',
    id,
    type: 'search',
    size: '41',
    maxlength: '2048',
    name: 'q',
    value: '',
    placeholder: label,
    autocomplete: 'off',
  });
  return el(
    'form',
    { role: 'search', action: SEARCH_ACTION, method: 'get' },
    el('label', { class: 'visually-hidden', for: id }, label),
    input,
    el('input', { class: 'visually-hidden', value: label, type: 'submit' }),
  );
}

/* ---- Manage My Account sign-in (rebuilt natively; posts to the source endpoint) ---- */
function mmaForm(account, mobile) {
  const user = mobile ? 'mobileUsername' : 'username';
  const pass = mobile ? 'mobilePassword' : 'password';
  const take = (node) => (mobile ? clean(node.cloneNode(true)) : node);
  const labelClass = mobile ? null : 'visually-hidden';
  const headings = account ? [...account.querySelectorAll('h1, h2, h3, h4, h5, h6')] : [];
  const lists = account ? [...account.querySelectorAll(':scope > ul')] : [];
  const title = headings[0];
  const heading = mobile
    ? el('h3', { class: 'cps-menu-heading-text' }, title ? title.textContent : 'Manage My Account')
    : title;
  const form = el(
    'form',
    {
      class: 'mma-form', action: MMA_ACTION, method: 'get', name: 'mmaLogin',
    },
    heading,
    el(
      'div',
      { class: 'login-avail' },
      el('label', { class: labelClass, for: user }, 'Username'),
      el('input', {
        id: user, class: 'form-control', name: 'username', placeholder: 'Username', type: 'text',
      }),
      el('label', { class: labelClass, for: pass }, 'Password'),
      el('input', {
        id: pass,
        class: 'form-control',
        name: 'password',
        placeholder: 'Password',
        type: 'password',
        autocomplete: 'off',
      }),
      el(
        'button',
        { class: 'login-btn', type: 'submit' },
        'Log In',
        el('span', { class: 'icon icon-go-white' }),
      ),
      lists[0] ? take(lists[0]) : null,
    ),
  );
  if (headings[1] && lists[1]) {
    form.append(el('div', { class: 'mma-need-help' }, take(headings[1]), take(lists[1])));
  }
  return form;
}

function buildPanel(section, index) {
  const titleP = section.firstElementChild;
  const titleLink = titleP.querySelector('a');
  titleLink.classList.add('cps-secondary-menu-title-link');
  const label = titleLink.textContent.trim();
  const id = slugify(label) || `menu-${index}`;
  const row = el('div', { class: 'cps-secondary-menu-row' });
  section.querySelectorAll(':scope > ul').forEach((ul) => {
    ul.classList.add('cps-secondary-menu-list');
    [...ul.children].forEach((li) => {
      li.classList.add('cps-secondary-menu-item');
      li.querySelectorAll(':scope > ul').forEach((sub) => {
        sub.classList.add('cps-third-menu-list');
        [...sub.children].forEach((s) => s.classList.add('cps-third-menu-item'));
      });
    });
    row.append(ul);
  });
  const panel = el(
    'div',
    { class: 'cps-secondary-menu', id: `${id}-panel` },
    el('div', { class: 'cps-secondary-menu-title' }, titleP),
    row,
  );
  const button = el(
    'button',
    {
      class: 'menu-title', type: 'button', id, 'aria-expanded': 'false', 'aria-controls': `${id}-panel`,
    },
    `${label} `,
    el('span', { class: 'caret' }),
  );
  return el('li', { class: 'cps-topnav-menu' }, button, panel);
}

function closeMenus(menu, except) {
  menu.querySelectorAll(':scope > li.active').forEach((li) => {
    if (li === except) return;
    li.classList.remove('active');
    li.querySelector('.cps-secondary-menu')?.classList.remove('open');
    li.querySelector('.menu-title')?.setAttribute('aria-expanded', 'false');
  });
}

function wireMenu(menu) {
  menu.addEventListener('click', (e) => {
    const btn = e.target.closest('.menu-title');
    if (!btn || !menu.contains(btn)) return;
    const li = btn.parentElement;
    const wasOpen = li.classList.contains('active');
    closeMenus(menu);
    if (!wasOpen) {
      li.classList.add('active');
      li.querySelector('.cps-secondary-menu')?.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = menu.querySelector(':scope > li.active .menu-title');
    closeMenus(menu);
    open?.focus();
  });
}

function wireDrawer(toggle, row) {
  toggle.addEventListener('click', () => {
    const open = !row.classList.contains('open');
    row.classList.toggle('open', open);
    toggle.parentElement.classList.toggle('menu-opened', open);
    toggle.closest('.mobile-header').classList.toggle('menu-opened', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  unwrapListLinks(fragment);
  keepSvgVector(fragment);
  const {
    brand, panels, tools, contact, account,
  } = classifySections(fragment);

  const logoLink = brand?.querySelector('a');
  const toolItems = tools ? [...tools.querySelector('ul').children] : [];
  const toolLink = (i) => toolItems[i]?.querySelector('a') || null;
  const searchLabel = toolItems[0]?.textContent.trim() || 'Search';
  const langLink = toolLink(1);
  const contactLink = toolLink(2);
  const mmaLink = toolLink(3);
  if (langLink) langLink.href = languageHref(langLink.getAttribute('href'));

  const path = window.location.pathname.replace(/\/$/, '');
  const isHome = document.body.classList.contains('home') || ['', '/en', '/index'].includes(path);

  /* mobile bar (< 1200) */
  const menuToggle = el(
    'button',
    {
      class: 'btn-icon btn-icon-menu',
      type: 'button',
      'aria-label': 'Menu',
      'aria-controls': 'navigationMenu',
      'aria-expanded': 'false',
    },
    el('span', { class: 'icon icon-menu' }),
  );
  const searchToggle = el(
    'button',
    { class: 'btn-icon', type: 'button', 'aria-label': searchLabel },
    el('span', { class: 'icon icon-search' }),
  );
  const searchDropdown = el(
    'div',
    { class: 'header-search-dropdown header-search visually-hidden' },
    searchForm('mainSearchBarMobile', searchLabel),
  );
  searchToggle.addEventListener('click', () => {
    const hidden = searchDropdown.classList.toggle('visually-hidden');
    if (!hidden) searchDropdown.querySelector('input.search-field').focus();
  });
  const contactDropdown = el('div', { class: 'header-contact-dropdown visually-hidden' });
  if (contact) {
    const close = el(
      'a',
      { href: '#', class: 'close' },
      el('span', { 'aria-hidden': 'true' }, '×'),
      el('span', { class: 'visually-hidden' }, 'Close'),
    );
    close.addEventListener('click', (e) => {
      e.preventDefault();
      contactDropdown.classList.add('visually-hidden');
    });
    contactDropdown.append(close, ...contact.querySelectorAll(':scope > ul'));
  }
  const mobileBar = el(
    'div',
    { class: 'header-bar-wrap' },
    el(
      'div',
      { class: 'header-bar-inner' },
      el(
        'ul',
        { class: 'mobile-header' },
        el('li', { class: 'mobile-logo' }, logoLink ? clean(logoLink.cloneNode(true)) : null),
        el('li', { class: 'search-mobile' }, searchToggle),
        el(
          'li',
          { class: 'search-tablet header-search' },
          searchForm('mainSearchBarTablet', searchLabel),
        ),
        el('li', { class: 'mobile-lang' }, langLink ? clean(langLink.cloneNode(true)) : null),
        el('li', { class: 'mobile-menu' }, menuToggle),
      ),
      searchDropdown,
      contactDropdown,
    ),
  );

  /* desktop masthead (>= 1200) */
  const options = el(
    'ul',
    {},
    el('li', { class: 'header-search' }, searchForm('mainSearchBar', searchLabel)),
    el('li', { class: 'header-lang' }, langLink),
    el('li', { class: 'header-pill' }, el('p', {}, contactLink)),
  );
  if (mmaLink) options.append(el('li', { class: 'header-pill header-pill-mma' }, mmaLink));
  const masthead = el(
    'div',
    { class: 'cps-masthead', role: 'banner' },
    el('div', { class: 'header-logo' }, logoLink),
    el('div', { class: 'header-options' }, options),
    el(
      'div',
      { class: 'header-contact-dropdown', hidden: true },
      el('ul', {}, el('li', {}, el('p', {}, contactLink ? clean(contactLink.cloneNode(true)) : null))),
    ),
  );
  const mobileMmaForm = account ? mmaForm(account, true) : null;
  if (account) {
    masthead.append(el('div', { class: 'header-login-dropdown visually-hidden' }, mmaForm(account, false)));
  }
  if (mmaLink) {
    mmaLink.addEventListener('click', (e) => {
      if (!window.matchMedia('(width >= 1200px)').matches) return;
      e.preventDefault();
      block.querySelector('#username')?.focus();
    });
  }

  /* mega-menu row + drawer */
  const menu = el('ul', { class: 'cps-main-menu', id: 'navigationMenu' });
  panels.forEach((section, i) => menu.append(buildPanel(section, i)));
  if (mmaLink) {
    menu.append(el(
      'li',
      { class: 'cps-topnav-menu cps-mobile-mma' },
      el('button', { class: 'menu-title', type: 'button', 'aria-expanded': 'false' }, mmaLink.textContent.trim()),
      el('div', { class: 'cps-secondary-menu' }, mobileMmaForm),
    ));
  }
  if (contactLink) {
    menu.append(el(
      'li',
      { class: 'header-pill header-pill-mobile' },
      el('p', {}, clean(contactLink.cloneNode(true))),
    ));
  }
  const menuRow = el('div', { class: 'cps-main-menu-row', role: 'navigation' }, menu);
  wireMenu(menu);
  wireDrawer(menuToggle, menuRow);

  block.textContent = '';
  if (isHome) block.classList.add('no-mma');
  block.append(
    mobileBar,
    el('div', { class: 'header-wrap' }, el('div', { class: 'header-container' }, masthead)),
    el(
      'div',
      { class: 'content-wrap' },
      menuRow,
      el('div', { class: 'row-rule', 'aria-hidden': 'true' }),
    ),
  );
}
