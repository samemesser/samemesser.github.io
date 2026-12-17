// Collapses each paper's abstract behind a [+ Abstract] / [– Abstract] toggle on its own line.
document.querySelectorAll('.paper').forEach(function (paper) {
  var abs = paper.querySelector('.abstract');
  if (!abs) return;
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'abstract-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = '[+ Abstract]';
  btn.addEventListener('click', function () {
    var open = paper.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? '[\u2013 Abstract]' : '[+ Abstract]';
  });
  abs.parentNode.insertBefore(btn, abs);
  paper.classList.add('collapsible');
});
