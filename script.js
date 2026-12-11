const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// Accessible project screenshot galleries with auto-slide and manual controls.
document.querySelectorAll('[data-slideshow]').forEach((gallery) => {
  const slides = Array.from(gallery.querySelectorAll('.slide'));
  const dotsContainer = gallery.querySelector('.slide-dots');
  const previous = gallery.querySelector('.slide-prev');
  const next = gallery.querySelector('.slide-next');
  if (slides.length < 2 || !dotsContainer || !previous || !next) return;

  let current = 0;
  let timer;
  slides.forEach((slide) => {
    const image = slide.querySelector('img');
    if (image) slide.style.setProperty('--slide-bg', `url(\"${image.getAttribute('src')}\")`);
  });

  const dots = slides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slide-dot' + (index === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', `Show screenshot ${index + 1} of ${slides.length}`);
    dot.setAttribute('aria-current', index === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => show(index, true));
    dotsContainer.appendChild(dot);
    return dot;
  });

  function show(index, restart = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
      dot.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
    if (restart) start();
  }
  function start() {
    window.clearInterval(timer);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = window.setInterval(() => show(current + 1), 4500);
    }
  }
  previous.addEventListener('click', () => show(current - 1, true));
  next.addEventListener('click', () => show(current + 1, true));
  gallery.addEventListener('mouseenter', () => window.clearInterval(timer));
  gallery.addEventListener('mouseleave', start);
  gallery.addEventListener('focusin', () => window.clearInterval(timer));
  gallery.addEventListener('focusout', start);
  show(0);
  start();
});
