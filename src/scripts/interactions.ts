const header = document.querySelector<HTMLElement>('[data-header]');
const heroContact = document.querySelector<HTMLElement>('.hero-actions .contact');
const floatingContact = document.querySelector<HTMLElement>('.contact-float');
const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');

if (menu) {
  menu.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('click', event => {
    if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary')?.focus();
  });
}

const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-desktop a, .menu-mobile nav a[href*="#"]')];
const sections = [...new Set(links.map(link => link.hash.slice(1)))]
  .map(id => document.getElementById(id))
  .filter((section): section is HTMLElement => section !== null);
let scheduled = false;
let activeId = '';

function updateNavigation() {
  scheduled = false;
  const scrollY = window.scrollY;
  const line = (header?.offsetHeight ?? 0) + 36;
  const current = sections.findLast(section => section.getBoundingClientRect().top <= line)?.id ?? sections[0]?.id ?? '';
  const heroIsVisible = heroContact && heroContact.getBoundingClientRect().bottom > line;

  header?.classList.toggle('scrolled', scrollY > 10);
  if (heroContact) floatingContact?.toggleAttribute('data-suppressed', Boolean(heroIsVisible));
  if (current === activeId) return;
  activeId = current;
  links.forEach(link => {
    if (link.hash === '#' + activeId) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleNavigation() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleNavigation, { passive: true });
window.addEventListener('resize', scheduleNavigation);
if (location.hash || window.scrollY > 10) scheduleNavigation();
else if (sections[0]) {
  activeId = sections[0].id;
  links.filter(link => link.hash === '#' + activeId).forEach(link => link.setAttribute('aria-current', 'location'));
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}

for (const carousel of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
  const track = carousel.querySelector<HTMLElement>('[data-track]');
  const controls = carousel.querySelector<HTMLElement>('[data-controls]');
  const dots = carousel.querySelector<HTMLElement>('[data-dots]');
  const prev = carousel.querySelector<HTMLButtonElement>('[data-prev]');
  const next = carousel.querySelector<HTMLButtonElement>('[data-next]');
  const slides = track ? [...track.querySelectorAll<HTMLElement>('li')] : [];
  if (!track || !controls || !dots || !prev || !next || slides.length < 2) continue;
  const indicators = [...dots.querySelectorAll<HTMLButtonElement>('[data-slide]')];
  let current = 0;
  let intended = 0;

  function updateControls(index: number) {
    current = index;
    slides.forEach((slide, i) => slide.classList.toggle('training-current', i === index));
    prev!.disabled = index === 0;
    next!.disabled = index === slides.length - 1;
    indicators.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }

  function updateFromScroll() {
    const origin = slides[0].offsetLeft;
    const offset = track!.scrollLeft;
    const index = slides.reduce((nearest, slide, i) =>
      Math.abs(slide.offsetLeft - origin - offset) < Math.abs(slides[nearest].offsetLeft - origin - offset) ? i : nearest, 0);
    intended = index;
    updateControls(index);
  }

  function goTo(index: number) {
    intended = Math.max(0, Math.min(slides.length - 1, index));
    track!.scrollTo({
      left: slides[intended].offsetLeft - slides[0].offsetLeft,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  }

  slides.forEach((slide, index) => slide.addEventListener('click', event => {
    if (index === current || !(event.target instanceof Element)) return;
    if (event.target.closest('a, button, dialog, input, select, textarea, label')) return;
    goTo(index);
  }));
  prev.addEventListener('click', () => goTo(intended - 1));
  next.addEventListener('click', () => goTo(intended + 1));
  indicators.forEach((button, i) => button.addEventListener('click', () => goTo(i)));
  let scrollTimer = 0;
  track.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(updateFromScroll, 100);
  }, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    const destinations = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: slides.length - 1 };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    goTo(destinations[event.key as keyof typeof destinations]);
  });
  const rotation = carousel.querySelector<HTMLButtonElement>('[data-rotation]');
  const interval = Number(carousel.dataset.autoplay);
  if (rotation && Number.isFinite(interval) && interval >= 4000) {
    let timer: number | undefined;
    const stopRotation = () => {
      window.clearInterval(timer);
      timer = undefined;
      rotation.textContent = 'Reproduzir';
    };
    rotation.addEventListener('click', () => {
      if (timer !== undefined) {
        stopRotation();
        return;
      }
      if (reducedMotion.matches) return;
      rotation.textContent = 'Pausar';
      timer = window.setInterval(() => goTo((intended + 1) % slides.length), interval);
    });
    rotation.disabled = reducedMotion.matches;
    carousel.addEventListener('pointerdown', event => {
      if (event.target instanceof Node && !rotation.contains(event.target)) stopRotation();
    });
    carousel.addEventListener('focusin', event => {
      if (event.target !== rotation) stopRotation();
    });
    reducedMotion.addEventListener('change', () => {
      rotation.disabled = reducedMotion.matches;
      if (reducedMotion.matches) stopRotation();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopRotation();
    });
  } else if (rotation) rotation.hidden = true;

  controls.hidden = false;
  dots.hidden = false;
  if (slides.length > 2) track.scrollLeft = slides[1].offsetLeft - slides[0].offsetLeft;
  updateFromScroll();
}

document.addEventListener('click', event => {
  if (!(event.target instanceof Element) || event.defaultPrevented) return;
  const trigger = event.target.closest<HTMLAnchorElement>('[data-certificate]');
  const id = trigger?.dataset.certificate;
  const dialog = id ? document.getElementById(id) : null;
  if (!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal !== 'function' || dialog.open) return;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  dialog.showModal();
});
