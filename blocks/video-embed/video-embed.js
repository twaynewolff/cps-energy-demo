const VIDEO_HOSTS = /(^|\.)(youtube\.com|youtube-nocookie\.com|youtu\.be|vimeo\.com)$/;

function videoUrl(a) {
  let url;
  try {
    url = new URL(a.href, window.location.href);
  } catch {
    return null;
  }
  return VIDEO_HOSTS.test(url.hostname) || url.pathname.endsWith('.mp4') ? url : null;
}

function embedUrl(url) {
  const { hostname, pathname, searchParams } = url;
  if (/(^|\.)youtu\.be$/.test(hostname)) {
    return `https://www.youtube.com/embed${pathname}`;
  }
  if (/(^|\.)youtube\.com$/.test(hostname) && pathname === '/watch' && searchParams.get('v')) {
    return `https://www.youtube.com/embed/${searchParams.get('v')}`;
  }
  if (/(^|\.)vimeo\.com$/.test(hostname) && !hostname.startsWith('player.')) {
    return `https://player.vimeo.com/video${pathname}`;
  }
  return url.href;
}

function buildPlayer(a, url, size) {
  const [width, height] = size;
  const player = document.createElement('div');
  player.className = 'video-embed-player';
  let media;
  if (url.pathname.endsWith('.mp4')) {
    media = document.createElement('video');
    media.controls = true;
    media.preload = 'metadata';
    media.src = url.href;
  } else {
    media = document.createElement('iframe');
    media.src = embedUrl(url);
    media.title = a.textContent;
    media.setAttribute('frameborder', '0');
    media.setAttribute('allowfullscreen', '');
  }
  media.width = width;
  media.height = height;
  player.style.setProperty('--video-embed-width', `${width}px`);
  player.style.setProperty('--video-embed-height', `${height}px`);
  player.append(media);
  return player;
}

/**
 * video-embed — a video player, optionally beside copy (live cq-colctrl-lt3:
 * copy 1/3 + player 2/3). The paragraph holding one lone link to a video host
 * (YouTube, Vimeo) or an .mp4 becomes the player, same src as the source page;
 * every other authored node is moved, untouched, into the copy column.
 * Options: `rule-below` adds the live spacer + navy rule under the block.
 * @ew-exempt the video link text is mirrored into the iframe title (not displayed);
 *   the authored link paragraph is kept in the block, visually hidden, and stays editable
 * A paragraph reading `<width> x <height>` sets the player size (default 710 x 410, live).
 * @param {Element} block the block element
 */
export default function decorate(block) {
  if (block.querySelector('.video-embed-player')) return;
  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  const host = nodes.find((node) => {
    const links = node.querySelectorAll('a[href]');
    return links.length === 1 && videoUrl(links[0])
      && node.textContent.trim() === links[0].textContent.trim();
  });
  if (!host) return;
  const a = host.querySelector('a[href]');
  const url = videoUrl(a);
  const sizeNode = nodes.find((node) => /^\s*\d+\s*x\s*\d+\s*$/i.test(node.textContent));
  const size = sizeNode
    ? sizeNode.textContent.split(/x/i).map((n) => n.trim())
    : ['710', '410'];

  const copy = document.createElement('div');
  copy.className = 'video-embed-copy';
  const media = document.createElement('div');
  media.className = 'video-embed-media';
  const caption = document.createElement('div');
  caption.className = 'video-embed-caption';
  caption.append(host);
  if (sizeNode) caption.append(sizeNode);
  nodes.filter((node) => node !== host && node !== sizeNode)
    .forEach((node) => copy.append(node));
  media.append(caption, buildPlayer(a, url, size));

  const rows = [...block.children];
  if (copy.children.length) {
    block.classList.add('video-embed-with-copy');
    block.append(copy);
  }
  block.append(media);
  rows.forEach((row) => row.remove());
}
