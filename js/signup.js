/* Pieteikšanās jaunumiem e-pastā. */
(function () {
  const { $, config, post } = SLV;
  const form = $('signup-form');
  const email = $('signup-email');
  const agree = $('signup-agree');
  const say = (text) => ($('signup-status').textContent = text);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!email.value.trim() || !email.validity.valid) {
      say('Pārbaudi e-pasta adresi, piemēram, tavs@epasts.lv.');
      return email.focus();
    }
    if (!agree.checked) {
      say('Atzīmē, ka piekrīti saņemt jaunumus.');
      return agree.focus();
    }
    if (!config.signupUrl) return say('Pieteikšanās vēl nav pieslēgta, adrese netika saglabāta.');

    const button = form.querySelector('button');
    button.disabled = true;
    say('Sūta…');
    try {
      await post(config.signupUrl, new FormData(form));
      form.reset();
      say('Paldies! Tava adrese ir pievienota.');
    } catch {
      say('Neizdevās nosūtīt. Mēģini vēlreiz.');
    }
    button.disabled = false;
  });
})();
