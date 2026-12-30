/* Palaiž lapu: valoda, sīkdatņu izvēle, saites ar # un poga “uz augšu”. */
(async function () {
  const { $, lang, consent, records, legal } = SLV;

  /* Poga redzama visu laiku, izņemot pašā augšā, kur tā aizsegtu mūzikas pogu. */
  const toTop = $('to-top');
  const updateToTop = () => toTop.classList.toggle('is-hidden', scrollY < 80);
  toTop.addEventListener('click', () => scrollTo({ top: 0 }));
  addEventListener('scroll', updateToTop, { passive: true });
  updateToTop();

  await lang.start();
  consent.start();

  /* #pagride atver albumu, #privatums atver dokumentu. */
  const openFromHash = () => {
    const id = location.hash.slice(1);
    if (id) records.open(id) || legal.open(id);
  };
  addEventListener('hashchange', openFromHash);
  openFromHash();
})();
