// Menu "Modelos" (<details> no topo): fecha com Esc, com um clique fora dele
// ou ao escolher um item. Sem este script o menu continua funcionando.
(function () {
  var menus = document.querySelectorAll('details.menu-modelos');
  if (!menus.length) return;
  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) {
      if (m.open) { m.open = false; m.querySelector('summary').focus(); }
    });
  });
})();
