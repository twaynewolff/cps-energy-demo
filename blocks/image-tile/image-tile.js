/**
 * image-tile — tile hub grid: navy title bars over image tiles with a "Learn More"
 * button pinned to the tile's bottom-right corner, plus optional link-list items
 * (orange title bar, caret bullets). Items flow column-major into three columns
 * (ceil(n / 3) items per column), the live cq-colctrl layout.
 * Contract: design/components/image-tile.json
 *
 * Content model (one row per item; cells may be split or merged freely):
 *   | image-tile                                          |
 *   | <h2> grid heading (optional, visually hidden)       |
 *   | <h3> tile title | image | Learn More link           |  ← tile (row has an image)
 *   | title paragraph + <ul> of links                     |  ← link list (row has a list)
 *
 * Decode tier: reconstructive (repeat group). Rows are classified by content, never
 * by index; authored nodes are MOVED into wrappers (EW1), nothing is rebuilt.
 */

const COLUMNS = 3;
const HEADING = 'h1, h2, h3, h4, h5, h6';
const MEDIA = 'picture, img';

function el(className) {
  const div = document.createElement('div');
  div.className = className;
  return div;
}

/** every authored node of a row, cells flattened, in order */
function rowNodes(row) {
  const nodes = [];
  [...row.children].forEach((cell) => {
    [...cell.childNodes].forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE || node.textContent.trim()) nodes.push(node);
    });
  });
  return nodes;
}

function isElement(node, selector) {
  return node.nodeType === Node.ELEMENT_NODE && node.matches(selector);
}

function hasMedia(node) {
  if (isElement(node, MEDIA)) return true;
  return node.nodeType === Node.ELEMENT_NODE && !!node.querySelector(MEDIA);
}

function hasLink(node) {
  if (isElement(node, 'a')) return true;
  return node.nodeType === Node.ELEMENT_NODE && !!node.querySelector('a');
}

function buildTile(nodes) {
  const item = el('image-tile-item image-tile-tile');
  const title = el('image-tile-title');
  const card = el('image-tile-card');
  const link = el('image-tile-link');
  nodes.forEach((node) => {
    if (hasMedia(node)) card.append(node);
    else if (isElement(node, HEADING)) title.append(node);
    else if (hasLink(node)) link.append(node);
    else title.append(node);
  });
  if (title.childNodes.length) item.append(title);
  if (link.childNodes.length) card.append(link);
  item.append(card);
  return item;
}

function buildList(nodes) {
  const item = el('image-tile-item image-tile-list');
  const title = el('image-tile-list-title');
  const links = el('image-tile-list-links');
  nodes.forEach((node) => {
    if (isElement(node, 'ul, ol') || links.childNodes.length) links.append(node);
    else title.append(node);
  });
  if (title.childNodes.length) item.append(title);
  item.append(links);
  return item;
}

function buildText(nodes) {
  const item = el('image-tile-item image-tile-text');
  item.append(...nodes);
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .image-tile-grid')) return; // re-entrant (EW9)

  const heading = el('image-tile-heading sr-only');
  const items = [];

  [...block.children].forEach((row) => {
    const nodes = rowNodes(row);
    if (!nodes.length) return;
    if (nodes.some(hasMedia)) items.push(buildTile(nodes));
    else if (nodes.some((n) => isElement(n, 'ul, ol'))) items.push(buildList(nodes));
    else if (!items.length && nodes.every((n) => isElement(n, HEADING))) heading.append(...nodes);
    else items.push(buildText(nodes));
  });

  const grid = el('image-tile-grid');
  const perColumn = Math.max(1, Math.ceil(items.length / COLUMNS));
  for (let i = 0; i < items.length; i += perColumn) {
    const col = el('image-tile-col');
    col.append(...items.slice(i, i + perColumn));
    grid.append(col);
  }

  const parts = [];
  if (heading.childNodes.length) parts.push(heading);
  parts.push(grid);
  block.replaceChildren(...parts);
}
