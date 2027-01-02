/* Google Analytics 4. Ielādējas tikai satellites.lv un tikai pēc “Atļaut visu” (notikums "slv:statistics").
   ID ir js/config.js, gaId. Kamēr tas ir tukšs, nekas netiek ielādēts un josla par statistiku nejautā. */
(function () {
  const ID = SLV.config.gaId;
  const live = /(^|\.)satellites\.lv$/.test(location.hostname);

  document.addEventListener('slv:statistics', () => {
    if (!ID || !live || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      dataLayer.push(arguments);
    };
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.append(script);
  });

  /* Savs notikums pārskatos, piemēram, SLV.track('album_open', { album: 'Pagrīdē' }). Bez piekrišanas nedara neko. */
  SLV.track = (name, params) => window.gtag?.('event', name, params);

  /* Izdzēš Google Analytics sīkdatnes, kad atļauju atsauc. */
  SLV.clearStatistics = () => {
    const domain = location.hostname.replace(/^www\./, '');
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!name.startsWith('_ga')) continue;
      for (const end of ['', `; domain=${domain}`, `; domain=.${domain}`])
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${end}`;
    }
  };
})();
