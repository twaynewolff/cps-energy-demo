/**
 * link-list — link hub: banner (title baked into the image) over columns of
 * orange-headed link lists (live listdynamic .childNav in a cq-colctrl-lt1 grid).
 * Contract: design/components/link-list.json
 *
 * Content model (rows and cells may be omitted or added):
 *   | link-list                                              |
 *   | <h1> page title + banner image (optional intro row)   |
 *   | <p> list heading, <ul> links, <p> heading, <ul> …     |  ← one row per column
 *
 * Decode tier: intro row template-slotted, columns reconstructive. Authored
 * nodes are MOVED, never rebuilt: headings → .link-list-title (visually hidden;
 * the banner carries the title), images → .link-list-hero, each paragraph
 * starts a .link-list-group and the following lists join it. Bullets are CSS.
 */

const MEDIA = 'picture, img';
const HEADING = 'h1, h2, h3, h4, h5, h6';

function isMedia(node) {
  if (node.matches(MEDIA)) return true;
  return node.tagName === 'P' && !!node.querySelector(MEDIA) && !node.textContent.trim();
}

function isIntroRow(row) {
  return !!row.querySelector(`${MEDIA}, ${HEADING}`) && !row.querySelector('ul, ol');
}

function div(className) {
  const d = document.createElement('div');
  d.className = className;
  return d;
}

function buildColumn(row) {
  const col = div('link-list-col');
  let group = null;
  const nodes = [...row.querySelectorAll(':scope > div')]
    .flatMap((cell) => [...cell.childNodes]);
  nodes.forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) {
      if (node.textContent.trim()) (group || col).append(node);
      return;
    }
    if (node.matches('ul, ol')) {
      if (!group) {
        group = div('link-list-group');
        col.append(group);
      }
      const items = div('link-list-items');
      items.append(node);
      group.append(items);
      return;
    }
    // any other authored element (p, heading) opens a new group as its heading
    group = div('link-list-group');
    const head = div('link-list-heading');
    head.append(node);
    group.append(head);
    col.append(group);
  });
  return col;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .link-list-cols')) return; // re-entrant (EW9)

  const parts = [];
  const cols = div('link-list-cols');
  [...block.children].forEach((row) => {
    if (isIntroRow(row)) {
      const title = div('link-list-title visually-hidden');
      const hero = div('link-list-hero');
      [...row.querySelectorAll(':scope > div')].forEach((cell) => {
        [...cell.children].forEach((node) => {
          if (isMedia(node)) hero.append(node);
          else title.append(node);
        });
      });
      if (title.children.length) parts.push(title);
      if (hero.children.length) parts.push(hero);
      return;
    }
    const col = buildColumn(row);
    if (col.childNodes.length) cols.append(col);
  });
  parts.push(cols);
  block.replaceChildren(...parts);
}
