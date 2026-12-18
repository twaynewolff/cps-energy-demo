/**
 * title-bar — page title band: navy heading bar, dodger-blue rule, optional banner image.
 * Contract: design/components/title-bar.json
 *
 * Content model (one cell per row, any order; rows and cells may be omitted):
 *   | title-bar                     |
 *   | <h1> page title (+ any text)  |
 *   | banner image (optional)       |
 *
 * Decode tier: template-slotted. Authored nodes are MOVED by role, never rebuilt:
 * headings/paragraphs → .title-bar-heading, pictures/images → .title-bar-media.
 * The rule strip is decorative (CSS only).
 */

const MEDIA = 'picture, img';

function isMedia(node) {
  if (node.matches(MEDIA)) return true;
  // a paragraph that only wraps an image
  return node.tagName === 'P' && !!node.querySelector(MEDIA) && !node.textContent.trim();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .title-bar-heading')) return; // re-entrant (EW9)

  const heading = document.createElement('div');
  heading.className = 'title-bar-heading';
  const rule = document.createElement('div');
  rule.className = 'title-bar-rule';
  rule.setAttribute('aria-hidden', 'true');
  const media = document.createElement('div');
  media.className = 'title-bar-media';

  const cells = [...block.querySelectorAll(':scope > div > div')];
  cells.forEach((cell) => {
    [...cell.childNodes].forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE && isMedia(node)) media.append(node);
      else if (node.nodeType === Node.ELEMENT_NODE || node.textContent.trim()) heading.append(node);
    });
  });

  const parts = [heading, rule];
  if (media.children.length) parts.push(media);
  block.replaceChildren(...parts);
}
