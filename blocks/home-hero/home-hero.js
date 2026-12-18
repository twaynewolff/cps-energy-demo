/**
 * home-hero — the live home hero row (.row.home-hero): a linked banner image
 * (8/12 from 1200px) beside the "Manage My Account" sign-in panel (4/12):
 * orange rule, navy panel, the authored heading, username / password fields,
 * the orange Log In button and the authored account links.
 * Roles are read from the content, never from cell positions:
 *   paragraph holding a picture -> banner (its link kept as authored)
 *   heading                     -> panel title
 *   list / anything else        -> account links under the button
 *   a second heading and what follows -> the logged-in state of the panel
 *     (hidden at rest, as live; shown by the account script)
 * Authored nodes are moved into the slots, never rebuilt.
 * The form posts to the source's existing sign-in endpoint (dynamic-features
 * row 4, interim) exactly like the header's sign-in dropdown.
 * @ew-exempt form chrome (field labels, placeholders, "Log In", the validation
 *   message) is generated UI, the same strings as the header's sign-in form
 * @param {Element} block the block element
 */
const MMA_ACTION = 'https://secure.cpsenergy.com/mma/';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value === true) node.setAttribute(key, '');
    else if (value !== null && value !== undefined) node.setAttribute(key, value);
  });
  children.filter(Boolean).forEach((child) => node.append(child));
  return node;
}

function field(id, name, label, type, extra) {
  return el(
    'div',
    { class: `home-hero-field${extra ? ` ${extra}` : ''}` },
    el('label', { class: 'visually-hidden', for: id }, label),
    el('input', {
      class: 'home-hero-input',
      type,
      name,
      id,
      placeholder: label,
      autocomplete: type === 'password' ? 'off' : null,
    }),
  );
}

export default function decorate(block) {
  if (block.querySelector('.home-hero-media')) return;

  const media = el('div', { class: 'home-hero-media' });
  const title = el('div', { class: 'home-hero-title' });
  const links = el('div', { class: 'home-hero-links' });
  const loggedIn = el('div', { class: 'home-hero-loggedin', hidden: true });

  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  nodes.forEach((node) => {
    if (node.matches('picture') || node.querySelector('picture, img')) {
      media.append(node);
    } else if (/^H[1-6]$/.test(node.tagName) && !title.children.length) {
      title.append(node);
    } else if (/^H[1-6]$/.test(node.tagName) || loggedIn.children.length) {
      loggedIn.append(node);
    } else {
      links.append(node);
    }
  });

  const error = el(
    'div',
    { class: 'home-hero-error', role: 'alert', hidden: true },
    'Valid username and password are required',
  );
  const user = field('appUname', 'username', 'Username', 'text');
  const pass = field('appPwrd', 'password', 'Password', 'password', 'home-hero-field-pwd');
  const button = el(
    'div',
    { class: 'home-hero-field' },
    el(
      'button',
      { class: 'home-hero-btn', type: 'submit' },
      'Log In',
      el('span', { class: 'icon icon-go-white' }),
    ),
  );
  const form = el(
    'form',
    {
      class: 'home-hero-form', name: 'appLogin', action: MMA_ACTION, method: 'get',
    },
    title,
    el('div', { class: 'home-hero-gap' }),
    error,
    user,
    pass,
    button,
    links,
    loggedIn,
  );
  form.addEventListener('submit', (event) => {
    const filled = [...form.querySelectorAll('input')].every((input) => input.value.trim());
    error.hidden = filled;
    if (!filled) event.preventDefault();
  });

  const login = el(
    'div',
    { class: 'home-hero-login' },
    el('div', { class: 'home-hero-rule' }),
    el('div', { class: 'home-hero-area' }, form),
  );

  [...block.children].forEach((row) => row.remove());
  block.append(media, login);
}
