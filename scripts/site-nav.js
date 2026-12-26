// Close the Apps / Projects drop-downs when you tap elsewhere or open the other one.
document.addEventListener('click', function (e) {
  document.querySelectorAll('.site-links details[open]').forEach(function (d) {
    if (!d.contains(e.target)) d.removeAttribute('open');
  });
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') document.querySelectorAll('.site-links details[open]').forEach(function (d) { d.removeAttribute('open'); });
});
