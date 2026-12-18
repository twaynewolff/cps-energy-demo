/**
 * footer — CPS Energy footer (link columns + legal bar), template-slotted.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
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

/** the delivered pipeline wraps single list-item links in <p> (#98): unwrap them */
function unwrapListLinks(root) {
  root.querySelectorAll('li > p:only-child').forEach((p) => {
    const li = p.parentElement;
    while (p.firstChild) li.insertBefore(p.firstChild, p);
    p.remove();
  });
}

function buildColumn(ul) {
  ul.classList.add('footer-navigation-options');
  [...ul.children].forEach((li, i) => {
    if (i === 0) {
      li.classList.add('footer-navigation-options-header');
      return;
    }
    const text = el('div', { class: 'footer-tile-text' });
    while (li.firstChild) text.append(li.firstChild);
    li.append(el('div', { class: 'footer-tile' }, el('div', { class: 'footer-tile-content' }, text)));
  });
  return ul;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;
  unwrapListLinks(fragment);
  keepSvgVector(fragment);
  const [navSection, barSection] = [...fragment.querySelectorAll(':scope > .section')]
    .map((s) => s.querySelector('.default-content-wrapper') || s);

  const navContent = el('div', { class: 'footer-navigation-content' });
  if (navSection) {
    navSection.querySelectorAll(':scope > ul').forEach((ul) => navContent.append(buildColumn(ul)));
  }

  const logo = barSection?.querySelector(':scope > p > picture, :scope > p > img');
  const legal = barSection
    ? [...barSection.querySelectorAll(':scope > p')].find((p) => !p.querySelector('picture, img'))
    : null;
  const social = barSection?.querySelector(':scope > ul');
  const links = el('div', { class: 'footer-links' });
  if (legal) while (legal.firstChild) links.append(legal.firstChild);

  block.textContent = '';
  block.append(el(
    'div',
    { class: 'content-wrap' },
    el(
      'div',
      { class: 'cps-footer' },
      el(
        'div',
        { class: 'footer-navigation', role: 'contentinfo', 'aria-label': 'Main Footer' },
        navContent,
      ),
      el(
        'div',
        { class: 'cps-footer-bottom', role: 'contentinfo' },
        el('div', { class: 'footer-divider' }),
        el(
          'div',
          { class: 'footer-options-container' },
          el(
            'div',
            { class: 'footer-options' },
            el('div', { class: 'footer-logo' }, logo),
            links,
          ),
          el('div', { class: 'footer-social' }, social),
        ),
      ),
    ),
  ));
}
