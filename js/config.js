/* Lapas iestatījumi. Šis ir vienīgais fails, kas jālabo, lai pieslēgtu pakalpojumus vai ierakstītu grupas datus. */
window.SLV = window.SLV || {};

SLV.config = {
  /* false paslēpj veikalu, grozu un pirkuma noteikumus. */
  showShop: true,

  /* Piegāde Latvijā, eiro par sūtījumu. */
  delivery: 3,

  /* GOOGLE ANALYTICS: satellites.lv mērījumu ID, piemēram, 'G-XXXXXXXXXX'. Kamēr tukšs, statistikas nav. */
  gaId: '',

  /* E-PASTI: jaunumu servisa (piemēram, MailerLite) formas adrese. Kamēr tukšs, lapa pasaka, ka adrese nav saglabāta. */
  signupUrl: '',

  /* STRIPE: servera funkcijas adrese. Lapa tai nosūta {items: [{id, option, count}]}. Funkcija pati nosaka cenas,
     izveido Stripe Checkout sesiju un atbild ar {url}. Slepeno Stripe atslēgu šajā repozitorijā nekad neliek. */
  checkoutUrl: '',

  /* ATTEIKUMI: funkcija, kas saņem atteikuma veidlapu. Tai uzreiz jānosūta pircējam apstiprinājums e-pastā ar atteikuma
     saturu, datumu un laiku (MK noteikumi Nr. 255, 25.1–25.7). */
  withdrawUrl: '',

  /* Lielās bildes mūzikas poga: faili mapē audio/. Ja to ir vairāki, skan pēc kārtas.
     Ja faila nav vai sarakstā nekā nav, poga atver koncerta video no norādītās sekundes. */
  audio: ['ego-uguno.mp3'],
  audioFallbackStart: 340,

  /* JURIDISKIE DATI: parādās privātuma politikā un pirkuma noteikumos. Kamēr kaut kas ir tukšs, tur redzams “Melnraksts”. */
  owner: {
    name: 'AHEAD Studio, SIA', // pārdevējs un datu pārzinis: biedrība, SIA vai pašnodarbinātā persona
    reg: '40203765845', // reģistrācijas numurs
    address: 'Ausekļa iela 1, Koknese, Aizkraukles nov., LV-5113', // juridiskā adrese
    mail: 'edgars.zilde@gmail.com', // kontakta e-pasta adrese
    phone: '+371 28452975', // tālrunis
    host: 'GitHub Pages', // mājaslapas uzturētājs
    news: '', // jaunumu izsūtīšanas serviss, piemēram, MailerLite
    carrier: '', // piegādātājs, piemēram, Omniva
    time: '', // piegādes laiks, piemēram, 5 darba dienu laikā
    tax: '', // vai cenās ir PVN, piemēram, Pārdevējs nav PVN maksātājs.
  },
};
