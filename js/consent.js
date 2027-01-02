/* Sīkdatņu izvēle. Trīs atbildes:
     viss         atskaņotāji un Google Analytics
     atskanotaji  tikai YouTube un Spotify atskaņotāji
     ne           nekas
   Kad kaut kas ir atļauts, pienāk notikums "slv:players" vai "slv:statistics", un tikai tad to ielādē. */
(function () {
  const { $, store, embeds, config } = SLV;
  const KEY = 'slv-sikdatnes';
  const PLAYERS = ['viss', 'atskanotaji'];
  const bar = $('cookies');
  const hasStatistics = Boolean(config.gaId);
  let choice = load();
  let afterAllow = null;

  /* Agrākā atbilde “ja” attiecās tikai uz atskaņotājiem, tāpēc par statistiku pajautā no jauna. */
  function load() {
    const saved = store.get(KEY) || '';
    if (saved === 'ja') return hasStatistics ? '' : 'atskanotaji';
    return saved;
  }

  if (!hasStatistics) {
    bar.querySelectorAll('[data-statistics]').forEach((el) => el.remove());
    bar.querySelector('[data-consent="atskanotaji"]').textContent = 'Atļaut';
  }

  function ask({ then = null, focus = true } = {}) {
    afterAllow = then;
    bar.hidden = false;
    document.documentElement.style.setProperty('--cookies-height', `${bar.offsetHeight}px`);
    if (focus) bar.querySelector('button').focus({ preventScroll: true });
  }

  const allowsPlayers = (answer) => PLAYERS.includes(answer);
  const allowsStatistics = (answer) => answer === 'viss';

  function announce(before = '') {
    if (allowsPlayers(choice) && !allowsPlayers(before)) document.dispatchEvent(new Event('slv:players'));
    if (allowsStatistics(choice) && !allowsStatistics(before)) document.dispatchEvent(new Event('slv:statistics'));
  }

  bar.addEventListener('click', (e) => {
    const button = e.target.closest('[data-consent]');
    if (!button) return;
    const before = choice;
    const then = afterAllow;
    choice = button.dataset.consent;
    afterAllow = null;
    bar.hidden = true;
    store.set(KEY, choice);

    const stopPlayers = allowsPlayers(before) && !allowsPlayers(choice);
    const stopStatistics = allowsStatistics(before) && !allowsStatistics(choice);
    if (stopStatistics) SLV.clearStatistics();
    /* Jau ielādētu atskaņotāju vai analītiku var noņemt tikai ar pārlādi. */
    if ((stopPlayers || stopStatistics) && embeds.spotify) return location.reload();

    announce(before);
    if (allowsPlayers(choice)) then?.();
  });

  /* Izsauc main.js, kad visi faili ir gatavi. */
  function start() {
    announce();
    if (!choice && embeds.spotify) ask({ focus: false });
  }

  SLV.consent = {
    ask,
    start,
    get choice() {
      return choice;
    },
    get allowed() {
      return allowsPlayers(choice);
    },
  };
})();
