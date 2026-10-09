/* =====================================================================
   Shared site script
   - mobile menu + current-page highlight
   - IMAGE SLOTS: every <img> with a data-slot attribute is an image slot.
     Drop a file with that name into images/ and it appears automatically.
     .jpg / .png / .jpeg / .webp are all tried, so the extension doesn't matter.
     If no file exists yet:
       - on your computer (or with ?edit on the live URL) you see a labeled
         placeholder telling you which filename to add
       - on the live site, the empty slot is hidden so visitors never see it
   - click any project image to view it full screen
   - project filters on projects.html
   ===================================================================== */
(function () {
  // ---- Mobile menu --------------------------------------------------
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () { links.classList.toggle('open'); });
  }

  // ---- Highlight current page ---------------------------------------
  var path = location.pathname.split('/').pop() || 'index.html';
  var isProject = path.indexOf('project-') === 0;
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (isProject && href === 'projects.html')) a.classList.add('active');
  });

  // ---- Footer year ---------------------------------------------------
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // ---- Hide "Related links" that haven't been filled in yet ----------
  document.querySelectorAll('.links-box a').forEach(function (a) {
    if (a.getAttribute('href') === '#') a.style.display = 'none';
  });
  document.querySelectorAll('.links-box').forEach(function (box) {
    var visible = Array.prototype.some.call(box.querySelectorAll('a'), function (a) { return a.style.display !== 'none'; });
    if (!visible) box.style.display = 'none';
  });

  // ---- Image slots -----------------------------------------------------
  var live = /github\.io$|netlify\.app$|pages\.dev$/.test(location.hostname) && location.search.indexOf('edit') === -1;
  var EXTS = ['.jpg', '.png', '.jpeg', '.webp', '.gif'];

  function giveUp(img) {
    var name = img.getAttribute('data-slot');
    if (img.closest('.card-thumb')) {           // project thumbnails → show pattern art
      img.remove();
      return;
    }
    var fig = img.closest('.figure');
    if (!fig) { img.remove(); return; }
    if (live) { fig.style.display = 'none'; return; }
    fig.classList.add('missing');
    var ph = document.createElement('div');
    ph.className = 'figure-placeholder';
    ph.innerHTML = '[ add image ]<br>images/' + name + '<small>' + (img.alt || '') + '</small>';
    img.replaceWith(ph);
  }

  function tryNext(img) {
    var i = +(img.getAttribute('data-try') || 0);
    if (i >= EXTS.length) { giveUp(img); return; }
    img.setAttribute('data-try', i + 1);
    img.src = 'images/' + img.getAttribute('data-slot') + EXTS[i];
  }

  document.querySelectorAll('img[data-slot]').forEach(function (img) {
    img.addEventListener('error', function () { tryNext(img); });
    img.addEventListener('load', function () { img.classList.add('loaded'); });
    tryNext(img);
  });

  // ---- Lightbox --------------------------------------------------------
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<img alt=""><div class="cap"></div>';
  document.body.appendChild(lb);
  lb.addEventListener('click', function () { lb.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
  document.addEventListener('click', function (e) {
    var img = e.target.closest('.figure img');
    if (!img) return;
    lb.querySelector('img').src = img.currentSrc || img.src;
    var cap = img.closest('.figure').querySelector('.figcap');
    lb.querySelector('.cap').textContent = cap ? cap.textContent : '';
    lb.classList.add('open');
  });

  // ---- Project filters -------------------------------------------------
  var filters = document.querySelectorAll('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.getAttribute('data-filter');
      document.querySelectorAll('[data-cats]').forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cats').split(' ').indexOf(f) !== -1;
        card.classList.toggle('hide', !show);
      });
    });
  });
})();
