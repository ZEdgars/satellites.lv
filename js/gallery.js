/* Fotoarhīvs: gadi, slīdošā rinda un bultiņas. */
(function () {
  const { $, image } = SLV;
  const { photos } = SLV.data;
  const FIRST = 1996;
  const LAST = 2026;
  const reel = $('gallery');

  const license = ({ license: path, cropped }) =>
    path
      ? `, <a href="https://creativecommons.org/licenses/${path}/">CC ${path.replace('/', ' ').toUpperCase()}</a>${cropped ? ', kadrēts' : ''}`
      : '';

  $('gallery-years').innerHTML = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i)
    .map((year) => {
      const i = photos.findIndex((p) => p.year === year);
      return i < 0 ? `<span>${year}</span>` : `<button type="button" data-photo="${i}">${year}</button>`;
    })
    .join('');

  reel.innerHTML = photos
    .map(
      (p) =>
        `<figure style="--r:${p.ratio}"><img src="${image(`photos/${p.file}.jpg`)}" loading="lazy" alt="${p.title}, ${p.note}"><figcaption>${p.title}<span class="note">${p.note}${license(p)}</span></figcaption></figure>`,
    )
    .join('');

  const figures = [...reel.children];
  const position = (i) => figures[i].offsetLeft - figures[0].offsetLeft;
  const show = (i) =>
    reel.scrollTo({ left: position(Math.max(0, Math.min(i, figures.length - 1))), behavior: 'smooth' });
  const distance = (i) => Math.abs(position(i) - reel.scrollLeft);
  const current = () => figures.reduce((best, _, i) => (distance(i) < distance(best) ? i : best), 0);

  /* Īsā slīdjosla blakus bultiņām (pārlūka platā josla ir paslēpta). */
  const bar = $('gallery-bar');
  const range = () => reel.scrollWidth - reel.clientWidth;
  let dragging = false;

  const update = () => {
    bar.hidden = range() < 4;
    bar.style.setProperty('--part', reel.clientWidth / reel.scrollWidth);
    if (!dragging) bar.value = (reel.scrollLeft / range()) * bar.max || 0;
    $('gallery-prev').disabled = reel.scrollLeft < 4;
    $('gallery-next').disabled = reel.scrollLeft > range() - 4;
  };

  $('gallery-years').addEventListener('click', (e) => {
    const button = e.target.closest('[data-photo]');
    if (button) show(Number(button.dataset.photo));
  });
  $('gallery-prev').addEventListener('click', () => show(current() - 1));
  $('gallery-next').addEventListener('click', () => show(current() + 1));
  reel.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    show(current() + by);
  });
  bar.addEventListener('input', () => {
    dragging = true;
    reel.style.scrollSnapType = 'none'; // citādi bildes velkot lēkā
    reel.scrollLeft = (bar.value / bar.max) * range();
  });
  bar.addEventListener('change', () => {
    dragging = false;
    show(current());
    setTimeout(() => (reel.style.scrollSnapType = ''), 500);
  });
  reel.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
