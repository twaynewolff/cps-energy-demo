/* en-about-us-html: Manage My Account pill — as live (mmaAvail()), a click moves
   focus into the (visually hidden) sign-in form's username field. */
(function () {
  var pill = document.querySelector('.header-pill--mma a');
  var user = document.getElementById('username');
  if (!pill || !user) return;
  pill.addEventListener('click', function (e) { e.preventDefault(); user.focus(); });
})();
