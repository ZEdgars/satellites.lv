/* Palīgfunkcijas, ko izmanto pārējie faili. */
(function () {
  const $ = (id) => document.getElementById(id);

  /* Pārlūka atmiņa. Privātajā režīmā tā var nebūt pieejama, tāpēc kļūdas ignorē. */
  const store = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {}
    },
  };

  /* Kur drīkst iegult atskaņotājus: YouTube vajag īstu adresi, Spotify strādā arī no datora atvērtā failā.
     Claude priekšskatījumā svešas lapas ir bloķētas, tur paliek saites. */
  const web = /^https?:$/.test(location.protocol) && !/claude|anthropic/.test(location.hostname);
  const embeds = { youtube: web, spotify: web || location.protocol === 'file:' };

  const image = (path) => `images/${path}`;

  /* Ieraksta vāciņš. sizes: cik plats tas ir ekrānā, lai pārlūks izvēlas mazāko derīgo failu. */
  function cover(record, sizes) {
    if (record.textCover) return `<span class="cover-text"><span>${record.title}</span><i>Satellites LV</i></span>`;
    const big = image(`covers/${record.id}.jpg`);
    const small = image(`covers/small/${record.id}.jpg`);
    return `<img src="${big}" srcset="${small} 480w, ${big} 987w" sizes="${sizes}" loading="lazy" width="640" height="640" alt="${record.title}, vāciņš">`;
  }

  const euro = (n) => `${n.toFixed(2).replace('.', ',')} €`;

  function setUrl(url) {
    try {
      history.replaceState(null, '', url);
    } catch {}
  }

  /* Klikšķis uz fona aizver logu. */
  function closeOnBackdrop(dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  const post = (url, form) =>
    fetch(url, { method: 'POST', body: new URLSearchParams(form) }).then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r;
    });

  Object.assign(SLV, { $, store, embeds, image, cover, euro, setUrl, closeOnBackdrop, post });
})();
