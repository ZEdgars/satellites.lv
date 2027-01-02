/* Gaidāmie koncerti, koncerta video ar dziesmu sarakstu un mūzikas poga lielajā bildē. */
(function () {
  const { $, embeds, consent, config } = SLV;
  const { upcoming, concert } = SLV.data;

  $('upcoming').innerHTML = upcoming.length
    ? `<ul aria-labelledby="upcoming-title">${upcoming
        .map(
          (c) =>
            `<li><span>${c.date}</span><b>${c.place}</b>${c.tickets ? `<a href="${c.tickets}">Biļetes</a>` : ''}</li>`,
        )
        .join('')}</ul>`
    : '<p>Nākotnē gaidāmie koncerti tiks izziņoti šeit. Šobrīd koncerti nav plānoti.</p><p><a href="#jaunumi">Uzzināt par nākamo koncertu e-pastā</a></p>';

  /* ---- Video ---- */
  const seconds = (time) => time.split(':').reduce((sum, part) => sum * 60 + Number(part), 0);
  const link = (start) => `https://www.youtube.com/watch?v=${concert.youtube}&t=${start}s`;
  const frame = (start, autoplay) =>
    `<iframe src="https://www.youtube-nocookie.com/embed/${concert.youtube}?start=${start}${autoplay ? '&autoplay=1' : ''}" title="Satellites LV, AUDILLA Sessions x LMT" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  let video = null; // atskaņotāja vieta; null, kamēr atskaņotājs nav atļauts

  $('setlist').innerHTML = concert.songs
    .map(
      ([time, title]) =>
        `<li><a href="${link(seconds(time))}" data-start="${seconds(time)}"><i>${time}</i><b>${title}</b></a></li>`,
    )
    .join('');

  const playVideo = (start, autoplay) => {
    if (video) video.innerHTML = frame(start, autoplay);
  };

  document.addEventListener('slv:players', () => {
    if (!embeds.youtube || video) return;
    video = document.createElement('div');
    video.className = 'video';
    $('video').replaceWith(video);
    playVideo(concert.start);
  });

  $('koncerti').addEventListener('click', (e) => {
    const target = e.target.closest('#video, [data-start]');
    if (!target || !embeds.youtube) return;
    if (video) {
      e.preventDefault();
      stopMusic();
      playVideo(target.dataset.start, true);
    } else if (!consent.choice) {
      /* Kamēr izvēle nav izdarīta, vispirms pajautā atļauju, nevis aizved uz YouTube. */
      e.preventDefault();
      consent.ask({ then: () => target.dataset.start && playVideo(target.dataset.start, true) });
    }
  });

  /* ---- Mūzikas poga ---- */
  const button = $('hero-play');
  const wave = $('hero-wave');
  const HEIGHTS = [6, 10, 16, 9, 20, 13, 24, 17, 11, 22, 26, 15, 8, 19, 25, 14, 21, 10, 17, 23, 12, 18, 8, 13, 6];
  wave.innerHTML = HEIGHTS.map((h, i) => `<i style="--h:${h}px;--d:${380 + ((i * 137) % 340)}ms"></i>`).join('');
  const bars = [...wave.children];
  let playing = null;
  let turn = -1;

  const showProgress = (part) => bars.forEach((bar, i) => bar.classList.toggle('is-played', i < part * bars.length));
  const showPlaying = (on) => {
    button.classList.toggle('is-playing', on);
    button.setAttribute('aria-label', on ? 'Apturēt mūziku' : 'Atskaņot mūziku');
  };

  const tracks = config.audio.map((file) => {
    const track = new Audio();
    track.preload = 'none';
    track.src = `audio/${file}`;
    track.addEventListener('ended', () => {
      if (track !== playing) return;
      if (turn < tracks.length - 1) playNext();
      else stopMusic();
    });
    track.addEventListener('timeupdate', () => {
      if (track === playing && track.duration) showProgress(track.currentTime / track.duration);
    });
    return track;
  });

  function stopMusic() {
    if (playing) {
      playing.pause();
      playing.currentTime = 0;
      playing = null;
    }
    document.querySelector('.hero-player')?.remove();
    button.hidden = false;
    showPlaying(false);
    showProgress(0);
  }

  function playNext() {
    playVideo(concert.start); // vienlaikus skan tikai viens
    turn = (turn + 1) % tracks.length;
    const track = tracks[turn];
    playing = track;
    playing.currentTime = 0;
    showProgress(0);
    showPlaying(true);
    SLV.track('music_play', { file: config.audio[turn] });
    track.play().catch(() => {
      if (track !== playing) return; // apturēja, pirms sāka skanēt
      stopMusic();
      tracks.splice(turn, 1); // faila nav vai to nevar atskaņot
      playVideoInstead();
    });
  }

  /* Ja mūzikas failu nav, bildes stūrī atveras mazs YouTube atskaņotājs. */
  function openHeroPlayer() {
    playVideo(concert.start);
    const box = document.createElement('div');
    box.className = 'hero-player';
    box.innerHTML = `<div class="video">${frame(config.audioFallbackStart, true)}</div><button type="button">Aizvērt</button>`;
    button.after(box);
    button.hidden = true;
    const close = box.querySelector('button');
    close.addEventListener('click', () => {
      stopMusic();
      button.focus();
    });
    close.focus({ preventScroll: true });
  }

  function playVideoInstead() {
    if (video) openHeroPlayer();
    else if (embeds.youtube) consent.ask({ then: openHeroPlayer });
    else showPlaying(true); // priekšskatījumā kustas tikai celiņš
  }

  button.addEventListener('click', () => {
    if (button.classList.contains('is-playing')) stopMusic();
    else if (tracks.length) playNext();
    else playVideoInstead();
  });
})();
