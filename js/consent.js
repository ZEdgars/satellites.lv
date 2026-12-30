/* Sīkdatņu izvēle. YouTube un Spotify atskaņotāji ielādējas tikai pēc “Atļaut”.
   Citi faili klausās notikumu "slv:players", kas pienāk, kad atskaņotāji ir atļauti. */
(function () {
  const { $, store, embeds } = SLV;
  const KEY = 'slv-sikdatnes';
  const bar = $('cookies');
  let choice = store.get(KEY) || ''; // 'ja', 'ne' vai tukšs
  let afterAllow = null;

  function ask({ then = null, focus = true } = {}) {
    afterAllow = then;
    bar.hidden = false;
    document.documentElement.style.setProperty('--cookies-height', `${bar.offsetHeight}px`);
    if (focus) bar.querySelector('button').focus({ preventScroll: true });
  }

  const announce = () => document.dispatchEvent(new Event('slv:players'));

  bar.addEventListener('click', (e) => {
    const button = e.target.closest('[data-consent]');
    if (!button) return;
    const before = choice;
    const then = afterAllow;
    choice = button.dataset.consent;
    afterAllow = null;
    bar.hidden = true;
    store.set(KEY, choice);
    if (choice === 'ja' && before !== 'ja') {
      announce();
      then?.();
    } else if (choice === 'ne' && before === 'ja' && embeds.spotify) {
      location.reload(); // ielādētu atskaņotāju var noņemt tikai ar pārlādi
    }
  });

  /* Izsauc main.js, kad visi faili ir gatavi. */
  function start() {
    if (choice === 'ja') announce();
    else if (!choice && embeds.spotify) ask({ focus: false });
  }

  SLV.consent = {
    ask,
    start,
    get choice() {
      return choice;
    },
    get allowed() {
      return choice === 'ja';
    },
  };
})();
