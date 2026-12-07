/* D Beauty House - script.js
   Mobile menu, smooth scrolling, service filters, WhatsApp booking, gallery lightbox, scroll reveal. */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '94771294740'; // 077 129 4740 (from the shop's listing)

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('mainNav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // Smooth scrolling for in-page links (offset for sticky header)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerH = document.querySelector('.site-header').offsetHeight;
      var y = target.getBoundingClientRect().top + window.pageYOffset - headerH;
      window.scrollTo({ top: y, behavior: 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  // Service filters
  var filters = document.querySelectorAll('.filters .pill');
  var rows = document.querySelectorAll('#serviceList .service-row');
  function applyFilter(cat) {
    filters.forEach(function (b) { b.classList.toggle('active', b.dataset.cat === cat); });
    rows.forEach(function (r) { r.classList.toggle('hidden', !(cat === 'all' || r.dataset.cat === cat)); });
  }
  filters.forEach(function (b) { b.addEventListener('click', function () { applyFilter(b.dataset.cat); }); });
  document.querySelectorAll('[data-filter]').forEach(function (l) {
    l.addEventListener('click', function () { applyFilter(l.dataset.filter); });
  });

  // Booking form: validates, then opens WhatsApp with the details filled in
  var form = document.getElementById('bookingForm');
  var thanks = document.getElementById('thanks');
  var newBooking = document.getElementById('newBooking');

  function validate(field) {
    var v = field.value.trim();
    if (field.required && !v) return 'This field is required.';
    if (field.type === 'tel' && v && !/^[0-9+\s]{9,15}$/.test(v)) return 'Please enter a valid phone number.';
    if (field.type === 'date' && v) {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      if (new Date(v) < today) return 'Please choose today or a future date.';
    }
    return '';
  }
  function setError(field, msg) {
    var wrap = field.closest('.field');
    var err = wrap.querySelector('.error');
    wrap.classList.toggle('invalid', !!msg);
    if (err) err.textContent = msg;
    if (msg) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
  }

  if (form) {
    form.querySelectorAll('input, select').forEach(function (f) {
      f.addEventListener('blur', function () { setError(f, validate(f)); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      form.querySelectorAll('input, select').forEach(function (f) {
        var m = validate(f); setError(f, m);
        if (m && !first) first = f;
      });
      if (first) { first.focus(); return; }

      var get = function (n) { return form.elements[n].value.trim(); };
      var notes = get('notes');
      var message = 'Booking request - D Beauty House\n' +
        'Name: ' + get('name') + '\n' +
        'Phone: ' + get('phone') + '\n' +
        'Service: ' + get('service') + '\n' +
        'Date: ' + get('date') + '\n' +
        'Time: ' + get('time') +
        (notes ? '\nNotes: ' + notes : '');
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');

      form.hidden = true;
      thanks.classList.add('show');
      thanks.focus();
    });
    if (newBooking) newBooking.addEventListener('click', function () {
      form.reset(); form.hidden = false; thanks.classList.remove('show');
      form.elements.name.focus();
    });
  }

  // Gallery lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  var lbClose = document.getElementById('lightboxClose');
  function openLb(src, alt) {
    lbImg.src = src; lbImg.alt = alt || '';
    lb.hidden = false; document.body.style.overflow = 'hidden'; lbClose.focus();
  }
  function closeLb() {
    lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = '';
  }
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var img = item.querySelector('img');
      openLb(item.dataset.full, img && img.alt);
    });
  });
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb && !lb.hidden) closeLb(); });

  // Scroll reveal animation
  var revealEls = document.querySelectorAll('.section .container > *, .hero-copy, .hero-media');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
})();
