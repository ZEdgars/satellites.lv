/* Juridisko tekstu logs un atteikuma veidlapa. Teksti ir failos legal-lv.js un lang-en.js. */
(function () {
  const { $, config, consent, closeOnBackdrop, post } = SLV;
  const dialog = $('legal-dialog');
  const content = $('legal-content');
  const has = (id) => Object.hasOwn(SLV.legalText.lv, id);

  function open(id) {
    if (!has(id)) return false;
    const texts = SLV.legalText[SLV.lang.current] || SLV.legalText.lv;
    const [title, body] = texts[id];
    const html = body();
    const draft = html.includes('<mark>')
      ? '<p class="draft-note">Melnraksts. Iekrāsotajās iekavās vēl jāieraksta grupas dati.</p>'
      : '';
    content.innerHTML = `<h2 id="legal-title">${title}</h2>${draft}${html}`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    return true;
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link && open(link.hash.slice(1))) e.preventDefault();
  });
  dialog.addEventListener('click', (e) => {
    if (!e.target.closest('[data-ask-consent]')) return;
    dialog.close();
    consent.ask();
  });
  $('legal-close').addEventListener('click', () => dialog.close());
  closeOnBackdrop(dialog);

  /* ---- Atteikuma veidlapa ----
     Divi soļi, kā prasa MK noteikumu Nr. 255 III1 nodaļa: vispirms dati, tad “Apstiprināt atteikumu”. */
  const FIRST = 'Atteikties no līguma';
  const SECOND = 'Apstiprināt atteikumu';
  let confirming = false;

  const say = (text) => ($('withdraw-status').textContent = text);
  function setStep(form, second) {
    confirming = second;
    form.querySelector('button').textContent = second ? SECOND : FIRST;
  }

  dialog.addEventListener('input', (e) => {
    if (!confirming) return;
    setStep(e.target.form, false);
    say('');
  });

  dialog.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const invalid = [...form.elements].find((f) => f.name && (!f.value.trim() || !f.validity.valid));
    if (invalid) {
      say(invalid.type === 'email' ? 'Pārbaudi e-pasta adresi.' : 'Aizpildi visus laukus.');
      return invalid.focus();
    }
    if (!confirming) {
      setStep(form, true);
      return say('Pārbaudi datus un apstiprini atteikumu.');
    }
    if (!config.withdrawUrl) return say('Veidlapa vēl nav pieslēgta, atteikums netika nosūtīts.');

    const button = form.querySelector('button');
    button.disabled = true;
    say('Sūta…');
    try {
      await post(config.withdrawUrl, new FormData(form));
      form.reset();
      setStep(form, false);
      say(`Atteikums nosūtīts ${new Date().toLocaleString('lv-LV')}. Apstiprinājumu saņemsi e-pastā.`);
    } catch {
      say('Neizdevās nosūtīt. Mēģini vēlreiz vai raksti mums e-pastā.');
    }
    button.disabled = false;
  });

  dialog.addEventListener('close', () => {
    confirming = false;
    content.innerHTML = '';
  });

  SLV.legal = { open };
})();
