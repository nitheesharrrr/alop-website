const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealItems = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuButton && mainNav) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('open');
  };
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    mainNav.classList.toggle('open', !isOpen);
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
}

const gallery = document.querySelector('.gallery-track');
const galleryCards = [...document.querySelectorAll('.gallery-card')];
const galleryCount = document.querySelector('.gallery-count b');
const updateGalleryCount = () => {
  if (!gallery || !galleryCards.length || !galleryCount) return;
  const center = gallery.scrollLeft + gallery.clientWidth / 2;
  let closest = 0;
  galleryCards.forEach((card, index) => {
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    if (Math.abs(cardCenter - center) < Math.abs(galleryCards[closest].offsetLeft + galleryCards[closest].offsetWidth / 2 - center)) closest = index;
  });
  galleryCount.textContent = String(closest + 1).padStart(2, '0');
};
gallery?.addEventListener('scroll', () => requestAnimationFrame(updateGalleryCount), { passive: true });
document.querySelector('[data-gallery-prev]')?.addEventListener('click', () => gallery?.scrollBy({ left: -Math.max(300, gallery.clientWidth * .7), behavior: reduceMotion ? 'auto' : 'smooth' }));
document.querySelector('[data-gallery-next]')?.addEventListener('click', () => gallery?.scrollBy({ left: Math.max(300, gallery.clientWidth * .7), behavior: reduceMotion ? 'auto' : 'smooth' }));

const dialog = document.querySelector('.gallery-dialog');
const dialogText = document.querySelector('.dialog-placeholder p');
const dialogPlaceholder = document.querySelector('.dialog-placeholder');
const dialogImage = document.querySelector('.dialog-image');
document.querySelectorAll('[data-gallery-item]').forEach(item => {
  const open = () => {
    if (!dialog) return;
    const name = item.querySelector('.gallery-caption strong')?.textContent || item.querySelector('.slot-label strong')?.textContent || 'Alop desktop';
    const image = item.matches('img') ? item : item.querySelector('img');
    if (image && dialogImage && dialogPlaceholder) {
      dialogImage.src = image.currentSrc || image.src;
      dialogImage.alt = image.alt || name;
      dialogImage.hidden = false;
      dialogPlaceholder.hidden = true;
    } else {
      if (dialogImage) dialogImage.hidden = true;
      if (dialogPlaceholder) dialogPlaceholder.hidden = false;
      if (dialogText) dialogText.textContent = `${name}: add a fresh screenshot from the current Alop release here.`;
    }
    dialog.showModal();
  };
  item.addEventListener('click', open);
  if (item.tagName !== 'BUTTON') item.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
});
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
