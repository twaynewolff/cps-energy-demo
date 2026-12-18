/**
 * promo-columns — linked promo images side by side, then a centred title with
 * hairlines and a body text (live cq-colctrl-lt0 cmp-image pair + .heading-text + cmp-text).
 * Contract: design/components/promo-columns.json
 *
 * Content model (rows and cells may be omitted or reordered):
 *   | promo-columns                                  |
 *   | linked image          | linked image  | …      |  one cell per promo column
 *   | heading (h1–h4; this page: h1 styled as the live h3) |
 *   | body text                                      |
 *
 * Decode tier: template-slotted. Authored nodes are MOVED by role, never rebuilt:
 * a cell holding an image → one .promo-columns-col; headings → .promo-columns-heading;
 * everything else → .promo-columns-text.
 */

const MEDIA = 'picture, img';

function isElement(node) {
  return node.nodeType === Node.ELEMENT_NODE;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .promo-columns-cols')) return; // re-entrant (EW9)

  const cols = document.createElement('div');
  cols.className = 'promo-columns-cols';
  const heading = document.createElement('div');
  heading.className = 'promo-columns-heading';
  const text = document.createElement('div');
  text.className = 'promo-columns-text';

  const cells = [...block.querySelectorAll(':scope > div > div')];
  cells.forEach((cell) => {
    if (cell.querySelector(MEDIA)) {
      const col = document.createElement('div');
      col.className = 'promo-columns-col';
      col.append(...cell.childNodes);
      cols.append(col);
      return;
    }
    [...cell.childNodes].forEach((node) => {
      if (isElement(node) && /^H[1-6]$/.test(node.tagName)) heading.append(node);
      else if (isElement(node) || node.textContent.trim()) text.append(node);
    });
  });

  const parts = [cols, heading, text].filter((part) => part.childNodes.length);
  block.replaceChildren(...parts);
}
