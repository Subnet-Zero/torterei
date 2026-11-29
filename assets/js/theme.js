(function () {
  try { localStorage.removeItem('theme'); } catch (e) {}

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && location.hash.indexOf('#lb-') === 0) {
      location.hash = '!';
    }
  });
}());
