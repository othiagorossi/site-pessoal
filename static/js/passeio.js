// Passeio aleatório desenhado no topo como uma linha de lápis.
// Fica parado (desenho pronto) se a pessoa pediu menos movimento no sistema.
(function () {
  var trilha = document.getElementById('passeio-trilha');
  var ponta = document.getElementById('passeio-ponta');
  var halo = document.getElementById('passeio-halo');
  if (!trilha || !ponta) return;
  var pts = [], x = 1040, y = 300, a = Math.random() * Math.PI * 2;
  function passo() {
    a += (Math.random() - 0.5) * 1.1;
    var nx = x + Math.cos(a) * 7, ny = y + Math.sin(a) * 7;
    if (nx < 620 || nx > 1420) { a = Math.PI - a; nx = x + Math.cos(a) * 7; }
    if (ny < 30 || ny > 610) { a = -a; ny = y + Math.sin(a) * 7; }
    x = nx; y = ny;
    pts.push(Math.round(nx) + ' ' + Math.round(ny));
    if (pts.length > 240) pts.shift();
  }
  function desenha() {
    trilha.setAttribute('d', 'M' + pts.join(' L'));
    var cx = Math.round(x), cy = Math.round(y);
    ponta.setAttribute('cx', cx); ponta.setAttribute('cy', cy);
    if (halo) { halo.setAttribute('cx', cx); halo.setAttribute('cy', cy); }
  }
  var parado = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (var i = 0; i < (parado ? 240 : 40); i++) passo();
  desenha();
  if (!parado) setInterval(function () { passo(); desenha(); }, 70);
})();
