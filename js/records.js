/* Albumu un singlu režģi un albuma logs. */
(function () {
  const { $, cover, image, embeds, consent, setUrl, closeOnBackdrop } = SLV;
  const { albums, singles } = SLV.data;
  const dialog = $('record-dialog');
  let current = 0;

  const label = (r) => `<b>${r.title}</b><span class="note">${r.year}</span>`;
  const ALBUM = '(max-width: 560px) 46vw, 30vw';
  const SINGLE = '(max-width: 560px) 30vw, (max-width: 1000px) 23vw, 13vw';
  $('albums-grid').innerHTML = albums
    .map((r) => `<button type="button" data-album="${r.id}">${cover(r, ALBUM)}${label(r)}</button>`)
    .join('');
  $('singles-grid').innerHTML = singles.map((r) => `<div>${cover(r, SINGLE)}${label(r)}</div>`).join('');

  const seconds = (time) => time.split(':').reduce((sum, part) => sum * 60 + Number(part), 0);

  function summary({ type, songs }) {
    const total = songs.reduce((sum, [, time]) => sum + seconds(time), 0);
    return songs.length > 1 ? `${type}, ${songs.length} dziesmas, ${Math.round(total / 60)} min` : type;
  }

  const credits = (list) =>
    `<dl class="credits" aria-label="Autori un dalībnieki">${list
      .map(([role, ...people]) => `<div><dt>${role}</dt>${people.map((p) => `<dd>${p}</dd>`).join('')}</div>`)
      .join('')}</dl>`;

  const songs = (list) =>
    `<div class="record-songs"><ol class="rows" aria-label="Dziesmas">${list
      .map(([title, time], i) => `<li><span>${i + 1}</span><b>${title}</b><span class="note">${time}</span></li>`)
      .join('')}</ol></div>`;

  /* Spotify atskaņotājs vai, kamēr tas nav atļauts, saite uz albumu. */
  function player(r) {
    if (embeds.spotify && consent.allowed)
      return `<iframe class="player" src="https://open.spotify.com/embed/album/${r.spotify}" title="${r.title}, Spotify atskaņotājs" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
    return `<a class="player" href="https://open.spotify.com/album/${r.spotify}"><img src="${image(`covers/small/${r.id}.jpg`)}" width="120" height="120" alt=""><span><span class="display">${r.title}</span><span class="note">Satellites LV</span><span class="player-link"><svg viewBox="0 0 18 20" aria-hidden="true"><path d="M0 0L18 10L0 20Z"/></svg>Klausīties Spotify</span></span></a>`;
  }

  /* Ja albums ir veikalā, poga atver preces logu virs albuma; to aizverot, apmeklētājs ir atpakaļ albumā. */
  const buy = (r) =>
    (SLV.shop?.offers(r.id) || [])
      .map(
        (p) =>
          `<button type="button" class="button buy" data-buy="${p.id}"${p.available ? '' : ' disabled'}>${p.available ? `Iegādāties ${p.format}, ${p.price}` : 'Izpārdots'}</button>`,
      )
      .join('');

  function render() {
    const r = albums[current];
    $('record-content').innerHTML = `<div class="record">
      <div class="record-head">${cover(r, '280px')}<div><h2>${r.title}<span>${r.year}</span></h2><p class="note">${summary(r)}</p>${r.about.map((p) => `<p>${p}</p>`).join('')}${buy(r)}</div></div>
      ${r.credits ? credits(r.credits) : ''}
      ${r.songs.length ? songs(r.songs) : ''}
      ${r.spotify ? player(r) : ''}
    </div>`;
    setUrl(`#${r.id}`);
    dialog.scrollTop = 0;
  }

  /* Atver albumu pēc id. Atgriež false, ja tāda albuma nav. */
  function open(id) {
    const i = albums.findIndex((r) => r.id === id);
    if (i < 0) return false;
    if (dialog.open && i === current) return true;
    current = i;
    render();
    if (!dialog.open) dialog.showModal();
    SLV.track('album_open', { album: albums[i].title });
    return true;
  }

  $('albums-grid').addEventListener('click', (e) => {
    const button = e.target.closest('[data-album]');
    if (button) open(button.dataset.album);
  });
  $('record-close').addEventListener('click', () => dialog.close());
  closeOnBackdrop(dialog);
  dialog.addEventListener('click', (e) => {
    const button = e.target.closest('[data-buy]');
    if (!button) return;
    dialog.close();
    SLV.shop.open(button.dataset.buy);
  });
  dialog.addEventListener('close', () => {
    $('record-content').innerHTML = '';
    setUrl('#albumi');
  });
  document.addEventListener('slv:players', () => {
    if (dialog.open) render();
  });

  SLV.records = {
    open,
    isAlbum: (id) => albums.some((r) => r.id === id),
    find: (id) => [...albums, ...singles].find((r) => r.id === id),
  };
})();
