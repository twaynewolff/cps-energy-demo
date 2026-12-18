/**
 * The overlay's accessible name, as live: the label's markup flattened with each
 * line break kept as a literal " <br>" (the source CMS writes the label HTML into
 * aria-label verbatim, e.g. "Senior <br>Leadership").
 * @param {Element} anchor the authored label link
 * @returns {string}
 */
function ariaLabel(anchor) {
  return [...anchor.childNodes].map((node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (node.nodeName === 'BR') return ' <br>';
    return node.textContent;
  }).join('')
    .replace(/\s+/g, ' ')
    .replace(/ (<br>) /g, ' $1')
    .trim();
}

/**
 * icon-tile — live gray icon tile (.stepbox .gray-tile): one row per tile,
 * an icon picture and a label paragraph that links the tile. The whole tile is
 * the link (card-as-link, live .gt-link-overlay): the href is read, the label's
 * anchor unwrapped (its text stays in the authored paragraph) and an overlay
 * anchor covers the tile.
 * Rows lay out four to a line (two lines when eight rows are authored).
 * Authored nodes are moved into the tile slots, never rebuilt.
 * @ew-exempt the overlay anchor's aria-label mirrors the label text (not displayed)
 * @param {Element} block the block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    if (row.classList.contains('icon-tile-item')) return;
    row.classList.add('icon-tile-item');
    const tile = document.createElement('div');
    tile.className = 'icon-tile-tile';
    const icon = document.createElement('div');
    icon.className = 'icon-tile-icon';
    const label = document.createElement('div');
    label.className = 'icon-tile-label';
    const footer = document.createElement('div');
    footer.className = 'icon-tile-footer';

    const nodes = [...row.querySelectorAll(':scope > div > *')];
    nodes.forEach((node) => {
      if (node.matches('picture') || (node.querySelector('picture') && !node.textContent.trim())) {
        icon.append(node);
      } else {
        label.append(node);
      }
    });

    tile.append(icon, label, footer);
    const anchor = label.querySelector('a[href]');
    if (anchor) {
      const overlay = document.createElement('a');
      overlay.className = 'icon-tile-overlay';
      overlay.href = anchor.href;
      if (anchor.target) overlay.target = anchor.target;
      if (anchor.rel) overlay.rel = anchor.rel;
      overlay.setAttribute('aria-label', ariaLabel(anchor));
      anchor.replaceWith(...anchor.childNodes);
      tile.append(overlay);
    }
    [...row.children].forEach((cell) => cell.remove());
    row.append(tile);
  });
}
