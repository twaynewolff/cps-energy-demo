/**
 * two-column — two authored cells side by side (live cq-colctrl lt0 = 1/2 + 1/2,
 * option `wide-right` = lt3 1/3 + 2/3). The cells themselves are the column
 * wrappers; their authored content is left in place, untouched.
 * @param {Element} block the block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('two-column-row');
    [...row.children].forEach((col, i) => {
      col.classList.add('two-column-col', `two-column-col-${i + 1}`);
    });
  });
}
