/* canon.js — shared chrome behaviour for the CPS Energy replica.
   Only what motion-observe recorded firing on the live site:
   - desktop mega-menu: click a top item -> li.active + panel.open (one open at a time)
   - mobile (< 1200): hamburger click -> .menuOpened on the toggle, nav row .open
     (off-canvas slide, CSS transition .25s linear). */
(function () {
  var menu = document.getElementById('navigationMenu');
  if (menu) {
    menu.addEventListener('click', function (e) {
      var btn = e.target.closest('.menu-title');
      if (!btn || !menu.contains(btn)) return;
      var li = btn.parentElement;
      var wasOpen = li.classList.contains('active');
      menu.querySelectorAll(':scope > li.active').forEach(function (other) {
        other.classList.remove('active');
        var p = other.querySelector('.cps-secondary-menu');
        if (p) p.classList.remove('open');
        var b = other.querySelector('.menu-title');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        li.classList.add('active');
        var panel = li.querySelector('.cps-secondary-menu');
        if (panel) panel.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }
  var toggle = document.querySelector('.mobile-menu .btn-icon--menu');
  var row = document.querySelector('.cps-main-menu-row');
  if (toggle && row) {
    toggle.addEventListener('click', function () {
      var open = !row.classList.contains('open');
      row.classList.toggle('open', open);
      toggle.parentElement.classList.toggle('menuOpened', open);
      toggle.closest('.mobile-header').classList.toggle('menuOpened', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
})();
