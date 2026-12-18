/**
 * cps-card-teaser — live image-on-top teaser cards (.cps-card.img-on-top in
 * .flex-teasers): one row per card, equal-height cards, CTA pinned to the bottom,
 * the whole card clickable through its CTA.
 * Card roles are read from the content, never from cell positions:
 *   heading before the picture -> navy banner above the card (home: "How can we help…")
 *   picture                    -> card image
 *   heading after the picture  -> card title (14px sapphire)
 *   paragraph of bold text only -> pre-title (16px bold, about-us)
 *   paragraph holding one link only -> CTA
 *   anything else              -> card text
 * Three rows lay out in thirds (live cols-3), otherwise quarters (live cols-4);
 * the `thirds` / `quarters` options force either.
 * Authored nodes are moved into the card slots, never rebuilt.
 * @param {Element} block the block element
 */
function isLinkParagraph(node) {
  if (!node.matches('p')) return false;
  const links = node.querySelectorAll('a[href]');
  return links.length > 0 && !node.querySelector('picture')
    && node.textContent.trim() === [...links].map((a) => a.textContent).join('').trim();
}

function isPreTitle(node) {
  if (!node.matches('p') || node.querySelector('a, picture')) return false;
  const bold = node.querySelector('strong, b');
  return !!bold && bold.textContent.trim() === node.textContent.trim();
}

function buildCard(row) {
  row.classList.add('cps-card-teaser-item');
  const teaser = document.createElement('div');
  teaser.className = 'cps-card-teaser-teaser';
  const card = document.createElement('div');
  card.className = 'cps-card-teaser-card';
  const img = document.createElement('div');
  img.className = 'cps-card-teaser-img';
  const body = document.createElement('div');
  body.className = 'cps-card-teaser-body';
  const text = document.createElement('div');
  text.className = 'cps-card-teaser-text';
  const buttons = document.createElement('div');
  buttons.className = 'cps-card-teaser-buttons';
  const banners = [];
  const heads = [];

  const nodes = [...row.querySelectorAll(':scope > div > *')];
  nodes.forEach((node) => {
    const isHeading = /^H[1-6]$/.test(node.tagName);
    if (node.matches('picture') || (node.querySelector('picture') && !node.textContent.trim())) {
      img.append(node);
    } else if (isHeading && !img.children.length) {
      const banner = document.createElement('div');
      banner.className = 'cps-card-teaser-banner';
      banner.append(node);
      banners.push(banner);
    } else if (isHeading) {
      const title = document.createElement('div');
      title.className = 'cps-card-teaser-title';
      title.append(node);
      heads.push(title);
    } else if (isPreTitle(node) && !text.children.length) {
      const pre = document.createElement('div');
      pre.className = 'cps-card-teaser-pretitle';
      pre.append(node);
      heads.push(pre);
    } else if (isLinkParagraph(node)) {
      buttons.append(node);
    } else {
      text.append(node);
    }
  });

  body.append(...heads, text, buttons);
  if (img.children.length) card.append(img);
  card.append(body);
  teaser.append(card);
  [...row.children].forEach((cell) => cell.remove());
  row.append(...banners, teaser);
}

export default function decorate(block) {
  const rows = [...block.children].filter((row) => !row.classList.contains('cps-card-teaser-item'));
  rows.forEach((row) => buildCard(row));
  const count = block.children.length;
  if (!block.classList.contains('thirds') && !block.classList.contains('quarters')) {
    block.classList.add(count === 3 ? 'thirds' : 'quarters');
  }
}
