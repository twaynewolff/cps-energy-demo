/**
 * icon-card — the live "gray icon tile" grid (.stepbox .gray-tile in rows of three).
 *
 * Authored rows (reconstructive, classified by content, never by index):
 * - a row holding an <h1>: the lead — banner picture + the page heading
 *   (the heading is visually hidden; the banner image carries the title as on live)
 * - any other row: one tile — icon picture | title (a heading, else the first text
 *   paragraph followed by more text — live renders it as p.h4), body text, a link paragraph
 *
 * Authored nodes are MOVED into the layout wrappers (EW1); the full-tile
 * overlay link is presentational (no text, aria-label only).
 */

const PER_ROW = 3;

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

/** A paragraph whose only content is one link (the tile CTA). */
function isLinkParagraph(node) {
  if (node.tagName !== 'P') return false;
  const links = node.querySelectorAll('a[href]');
  if (links.length !== 1 || links[0].querySelector('img, picture')) return false;
  return node.textContent.replace(/\s+/g, '') === links[0].textContent.replace(/\s+/g, '');
}

/** A node that only wraps a picture / image (a <p> around a <picture>). */
function isMedia(node) {
  if (node.matches('picture, img')) return true;
  return node.tagName === 'P' && !!node.querySelector('picture, img')
    && node.textContent.trim() === '';
}

function contentNodes(row) {
  const nodes = [];
  [...row.children].forEach((cell) => {
    if (cell.tagName === 'DIV') {
      // capture siblings before moving them (EW1)
      [...cell.childNodes].forEach((n) => {
        if (n.nodeType === Node.ELEMENT_NODE) nodes.push(n);
        else if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) {
          const p = el('p');
          p.append(n);
          nodes.push(p);
        }
      });
    } else {
      nodes.push(cell);
    }
  });
  return nodes;
}

/**
 * The overlay's accessible name, as live serialises it: the title text with each
 * authored line break kept as a literal "<br>" (the live aria-label, verbatim).
 */
function overlayLabel(heading) {
  const parts = [];
  const walk = (node) => {
    node.childNodes.forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) parts.push(n.textContent);
      else if (n.tagName === 'BR') parts.push('<br>');
      else if (n.nodeType === Node.ELEMENT_NODE) walk(n);
    });
  };
  walk(heading);
  return parts.join('').replace(/\s+/g, ' ').trim();
}

function buildLead(row) {
  const lead = el('div', 'icon-card-lead');
  const hero = el('div', 'icon-card-hero');
  const title = el('div', 'icon-card-title visually-hidden');
  const rest = el('div', 'icon-card-lead-text');
  contentNodes(row).forEach((node) => {
    if (isMedia(node)) hero.append(node);
    else if (node.tagName === 'H1') title.append(node);
    else rest.append(node);
  });
  hero.querySelectorAll('img').forEach((img) => {
    img.loading = 'eager'; // the banner is the LCP image
  });
  lead.append(hero, title);
  if (rest.children.length) lead.append(rest);
  return lead;
}

function buildTile(row) {
  const item = el('div', 'icon-card-item');
  const box = el('div', 'icon-card-box');
  const tile = el('div', 'icon-card-tile');
  const icon = el('div', 'icon-card-icon');
  const heading = el('div', 'icon-card-heading');
  const body = el('div', 'icon-card-body');
  const footer = el('div', 'icon-card-footer');

  const nodes = contentNodes(row);
  const ctaIndex = nodes.map(isLinkParagraph).lastIndexOf(true);
  const texts = nodes.filter((n, i) => i !== ctaIndex && !isMedia(n));
  let titleNode = texts.find((n) => /^H[1-6]$/.test(n.tagName));
  if (!titleNode && texts.length > 1 && texts[0].tagName === 'P') [titleNode] = texts;
  nodes.forEach((node, i) => {
    if (i === ctaIndex) footer.append(node);
    else if (isMedia(node) && !heading.children.length) icon.append(node);
    else if (node === titleNode) heading.append(node);
    else body.append(node); // leftovers pass: nothing authored is dropped
  });

  if (icon.children.length) tile.append(icon);
  tile.append(heading, body, footer);

  const link = footer.querySelector('a[href]');
  if (link) {
    link.target = '_blank';
    link.rel = 'noopener';
    tile.classList.add('has-link');
    const overlay = el('a', 'icon-card-overlay');
    overlay.href = link.href;
    overlay.target = '_blank';
    overlay.rel = 'noopener';
    const label = overlayLabel(heading) || link.textContent.trim();
    overlay.setAttribute('aria-label', label);
    overlay.tabIndex = -1;
    tile.append(overlay);
  }
  box.append(tile);
  item.append(box);
  return item;
}

export default function decorate(block) {
  if (block.dataset.iconCardDecorated) return; // EW9: re-entrant
  block.dataset.iconCardDecorated = 'true';

  const rows = [...block.children];
  const leads = [];
  const items = [];
  rows.forEach((row) => {
    if (row.querySelector('h1')) leads.push(buildLead(row));
    else if (row.textContent.trim() || row.querySelector('picture, img')) items.push(buildTile(row));
  });

  const grid = el('div', 'icon-card-grid');
  for (let i = 0; i < items.length; i += PER_ROW) {
    if (i > 0) {
      const spacer = el('div', 'icon-card-spacer');
      spacer.setAttribute('aria-hidden', 'true');
      grid.append(spacer);
    }
    const line = el('div', 'icon-card-row');
    line.append(...items.slice(i, i + PER_ROW));
    grid.append(line);
  }

  block.replaceChildren(...leads);
  if (items.length) block.append(grid);
}
