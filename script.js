// Collapses each paper's abstract behind a [+] / [–] toggle.
document.querySelectorAll('.paper').forEach(function (paper) {
  var abs = paper.querySelector('.abstract');
  var meta = paper.querySelector('.paper-meta') || paper.querySelector('.paper-title');
  if (!abs || !meta) return;
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'abstract-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = '[+] Abstract';
  btn.addEventListener('click', function () {
    var open = paper.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? '[\u2013] Abstract' : '[+] Abstract';
  });
  meta.appendChild(document.createTextNode(' '));
  meta.appendChild(btn);
  paper.classList.add('collapsible');
});
