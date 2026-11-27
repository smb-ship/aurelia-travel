// Mobile menu
const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const panel = document.querySelector<HTMLElement>('[data-menu]');
if (btn && panel) {
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    document.body.classList.toggle('overflow-hidden', open);
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
}

// Header state on scroll
const header = document.querySelector('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Reveal on scroll
const els = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
} else els.forEach((el) => el.classList.add('in'));

// Gallery lightbox
const lb = document.querySelector<HTMLDialogElement>('[data-lightbox]');
if (lb) {
  const tiles = [...document.querySelectorAll<HTMLElement>('[data-tile]')];
  const slot = lb.querySelector('[data-slot]')!;
  const counter = lb.querySelector('[data-counter]')!;
  let i = 0;
  const show = (n: number) => {
    i = (n + tiles.length) % tiles.length;
    const media = tiles[i].querySelector('svg,img')!.cloneNode(true) as HTMLElement;
    media.setAttribute('class', 'h-full w-full object-cover');
    slot.replaceChildren(media);
    counter.textContent = `${i + 1} / ${tiles.length}`;
  };
  tiles.forEach((t, n) => t.addEventListener('click', () => { show(n); lb.showModal(); }));
  lb.querySelector('[data-prev]')!.addEventListener('click', () => show(i - 1));
  lb.querySelector('[data-next]')!.addEventListener('click', () => show(i + 1));
  lb.querySelector('[data-close]')!.addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}
