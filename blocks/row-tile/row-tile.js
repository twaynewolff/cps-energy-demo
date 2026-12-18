/**
 * row-tile — live icon row tile (.duxp-teaser-row-tile): one row per tile with an
 * icon picture, the copy, and a link paragraph ("More Info"); the whole tile is that
 * link (card-as-link: the href is read, the inner anchor unwrapped, its text kept).
 * Tiles fill two columns top to bottom (live lt0 1/2 + 1/2), stacked on phones.
 * Authored nodes are moved into the tile slots, never rebuilt.
 * @param {Element} block the block element
 */
function isLinkParagraph(node) {
  const links = node.querySelectorAll('a[href]');
  return links.length === 1 && node.textContent.trim() === links[0].textContent.trim();
}

function buildTile(row) {
  const tile = document.createElement('div');
  tile.className = 'row-tile-tile';
  const link = document.createElement('a');
  link.className = 'row-tile-target';
  const icon = document.createElement('div');
  icon.className = 'row-tile-icon';
  const text = document.createElement('div');
  text.className = 'row-tile-text';
  const more = document.createElement('div');
  more.className = 'row-tile-more';

  const nodes = [...row.querySelectorAll(':scope > div > *')];
  nodes.forEach((node) => {
    if (node.matches('picture') || (node.querySelector('picture') && !node.textContent.trim())) {
      icon.append(node);
    } else if (!more.children.length && node.matches('p') && isLinkParagraph(node)) {
      more.append(node);
    } else {
      text.append(node);
    }
  });

  const anchor = more.querySelector('a[href]');
  if (anchor) {
    link.href = anchor.href;
    if (anchor.target) link.target = anchor.target;
    if (anchor.rel) link.rel = anchor.rel;
    anchor.replaceWith(...anchor.childNodes);
  }
  link.append(icon, text, more);
  tile.append(link);
  return tile;
}

export default function decorate(block) {
  if (block.querySelector('.row-tile-col')) return;
  const rows = [...block.children];
  const tiles = rows.map((row) => buildTile(row));
  const perCol = Math.ceil(tiles.length / 2);
  const cols = [tiles.slice(0, perCol), tiles.slice(perCol)]
    .filter((group) => group.length)
    .map((group) => {
      const col = document.createElement('div');
      col.className = 'row-tile-col';
      col.append(...group);
      return col;
    });
  rows.forEach((row) => row.remove());
  block.append(...cols);
}
