/* Juridiskie teksti latviski. Angļu versija ir failā js/lang-en.js: ja maini vienu, izlabo arī otru.
   owner('name', 'nosaukums') ieliek vērtību no js/config.js; ja tā ir tukša, parādās iekrāsots [nosaukums]. */
SLV.legalOwner = (key, placeholder) => SLV.config.owner[key] || `<mark>[${placeholder}]</mark>`;

SLV.legalText = SLV.legalText || {};
SLV.legalText.lv = (function () {
  const owner = SLV.legalOwner;
  const contact = () =>
    `${owner('name', 'nosaukums')}, reģistrācijas numurs ${owner('reg', 'numurs')}, adrese: ${owner('address', 'adrese')}, e-pasta adrese: ${owner('mail', 'e-pasta adrese')}, tālrunis: ${owner('phone', 'tālrunis')}`;

  const statistics = () =>
    SLV.config.gaId
      ? '</p><p>Ja atļauj, izmantojam Google Analytics, lai saprastu, cik cilvēku lapu apmeklē un ko tajā skatās. Google saņem nejaušu apmeklētāja numuru, datus par ierīci un pārlūku, aptuveno atrašanās vietu un to, kas lapā atvērts. Reklāmām šos datus neizmantojam. Pamats ir tava piekrišana, un to vari atsaukt sadaļā <a href="#sikdatnes">Sīkdatnes</a>. Ar apmeklētāja numuru saistītos datus Google Analytics glabā ne ilgāk par 14 mēnešiem.'
      : 'Apmeklējuma statistiku neveidojam.';

  return {
    privatums: [
      'Privātuma politika',
      () => `<p>Šeit ir aprakstīts, kādus personas datus Satellites LV mājaslapa izmanto, kādēļ un kādas ir tavas tiesības.</p>
<h3>Kas atbild par datiem</h3><p>Datu pārzinis ir ${contact()}.</p>
<h3>Jaunumi e-pastā</h3><p>Ja piesakies jaunumiem, glabājam tavu e-pasta adresi un ziņu, ka esi piekritis. Izmantojam to tikai grupas jaunumiem. Pamats ir tava piekrišana. Datus glabājam, līdz atsakies no jaunumiem. To vari izdarīt jebkurā laikā ar saiti vēstulē vai uzrakstot mums. Vēstules izsūta ${owner('news', 'jaunumu serviss')}.</p>
<h3>Pirkumi</h3><p>Lai izpildītu pasūtījumu, izmantojam vārdu, uzvārdu, piegādes adresi, e-pasta adresi, tālruni un ziņas par pirkumu. Pamats ir līgums ar tevi un likuma prasības grāmatvedībai. Pirkuma dokumentus glabājam tik ilgi, cik to prasa grāmatvedības likumi.</p><p>Maksājumu apstrādā Stripe. Pilnu kartes numuru mēs neredzam un neglabājam. Piegādei vajadzīgos datus nododam piegādātājam: ${owner('carrier', 'piegādātājs')}.</p><p>Ja atsakies no pirkuma, izmantojam atteikuma veidlapā norādītos datus, lai atteikumu apstrādātu un apstiprinātu.</p>
<h3>Lapas apmeklējums</h3><p>Lapu uztur ${owner('host', 'lapas uzturētājs')}. Tā serveri drošības un darbības dēļ var īslaicīgi reģistrēt IP adresi, pārlūka veidu un apmeklējuma laiku. Pamats ir mūsu leģitīmā interese uzturēt drošu lapu. ${statistics()}</p><p>YouTube un Spotify atskaņotājus ielādējam tikai tad, ja to atļauj. Tad šie uzņēmumi saņem tavu IP adresi un datus par ierīci un apstrādā tos pēc saviem noteikumiem. Vairāk lasi sadaļā <a href="#sikdatnes">Sīkdatnes</a>.</p>
<h3>Datu nodošana ārpus Eiropas Savienības</h3><p>Daži pakalpojumu sniedzēji datus var apstrādāt arī ārpus Eiropas Savienības. Tas notiek, pamatojoties uz Eiropas Komisijas lēmumu par pietiekamu aizsardzības līmeni vai standarta līguma klauzulām.</p>
<h3>Tavas tiesības</h3><p>Tu vari lūgt savus datus izsniegt, labot, dzēst vai pārnest, ierobežot to izmantošanu, iebilst pret to un atsaukt piekrišanu. Atsaukums neietekmē to, kas ar datiem darīts pirms tā. Raksti uz ${owner('mail', 'e-pasta adrese')}, un atbildēsim mēneša laikā.</p><p>Ja uzskati, ka tavi dati izmantoti nepareizi, vari sūdzēties Datu valsts inspekcijai: Elijas iela 17, Rīga, LV-1050, <a href="mailto:pasts@dvi.gov.lv">pasts@dvi.gov.lv</a>.</p>`,
    ],
    sikdatnes: [
      'Sīkdatnes',
      () => `<p>Sīkdatnes un līdzīga pārlūka atmiņa ļauj lapai atcerēties tavas izvēles. Reklāmas ${SLV.config.gaId ? '' : 'vai statistikas '}sīkdatnes mēs neizmantojam.</p>
<h3>Vienmēr</h3><ul><li><b>slv-grozs</b> atceras, kas ielikts grozā. Glabājas tavā pārlūkā, līdz grozu iztukšo vai notīri pārlūka datus.</li><li><b>slv-sikdatnes</b> atceras tavu izvēli par sīkdatnēm. Glabājas, līdz notīri pārlūka datus.</li><li><b>slv-valoda</b> atceras izvēlēto valodu. Glabājas, līdz notīri pārlūka datus.</li></ul><p>Tie ir vajadzīgi lapas darbībai, tāpēc piekrišanu tiem neprasām.</p>
<h3>Tikai ar tavu atļauju</h3><ul><li><b>YouTube</b> atskaņotājs koncerta video. <a href="https://policies.google.com/privacy">Google privātuma politika</a></li><li><b>Spotify</b> atskaņotājs albumu logos. <a href="https://www.spotify.com/legal/privacy-policy/">Spotify privātuma politika</a></li>${SLV.config.gaId ? '<li><b>Google Analytics</b> apmeklējuma statistikai: sīkdatnes, kuru nosaukums sākas ar _ga. Glabājas līdz diviem gadiem vai līdz atļauju atsauc. <a href="https://policies.google.com/privacy">Google privātuma politika</a></li>' : ''}</ul><p>Kad atskaņotājs ielādējas, šie uzņēmumi var saglabāt savas sīkdatnes. Ja neatļauj, atskaņotāju vietā paliek saites.</p>
<h3>Tava izvēle</h3><p>${{ viss: 'Šobrīd ir atļauti atskaņotāji un statistika.', atskanotaji: 'Šobrīd ir atļauti tikai atskaņotāji.', ne: 'Šobrīd nekas no tā nav atļauts.' }[SLV.consent.choice] || 'Izvēle vēl nav izdarīta.'}</p><p><button type="button" class="link-button" data-ask-consent>Mainīt izvēli</button></p>`,
    ],
    noteikumi: [
      'Pirkuma noteikumi',
      () => `<h3>Pārdevējs</h3><p>${contact()}.</p>
<h3>Pasūtījums un cena</h3><p>Preces apraksts un cena eiro ir redzama pie katras preces. Grozā pirms apmaksas redzi preču summu, piegādes maksu un kopējo summu. ${owner('tax', 'vai cenās ir iekļauts PVN')} Līgums ir noslēgts, kad pasūtījums ir apmaksāts un esi saņēmis apstiprinājumu e-pastā.</p>
<h3>Apmaksa</h3><p>Maksājumu apstrādā Stripe. Pieejamie apmaksas veidi ir redzami apmaksas lapā.</p>
<h3>Piegāde</h3><p>Piegādājam Latvijā. Piegāde maksā ${SLV.euro(SLV.config.delivery)} par sūtījumu neatkarīgi no preču skaita. Piegādātājs: ${owner('carrier', 'piegādātājs')}. Piegādes laiks: ${owner('time', 'piegādes laiks')}. Ja prece vēl nav iznākusi, to nosūtām pēc iznākšanas datuma, kas norādīts pie preces.</p>
<h3>Atteikuma tiesības</h3><p>Tu vari atteikties no pirkuma 14 dienu laikā no preces saņemšanas, nepaskaidrojot iemeslu. Ja vienā pasūtījumā preces pienāk atsevišķi, termiņu skaita no pēdējās saņemšanas.</p><p>Atteikumu vari iesniegt lapā: <a href="#atteikums">Atteikties no līguma</a>. Vari arī uzrakstīt uz ${owner('mail', 'e-pasta adrese')}. Termiņš ir ievērots, ja paziņojumu nosūti līdz tā beigām.</p><p>Preci nosūti atpakaļ 14 dienu laikā pēc atteikuma. Atpakaļsūtīšanu apmaksā pircējs. Naudu, ieskaitot lētāko piedāvāto piegādes maksu, atdosim 14 dienu laikā pēc atteikuma saņemšanas ar to pašu maksāšanas līdzekli. Atmaksu varam aizturēt, līdz prece ir saņemta vai esi pierādījis, ka tā nosūtīta.</p><p>Atteikuma tiesību nav, ja CD vai vinila plates iepakojums ir atvērts. Apģērbu drīkst pielaikot, bet par vērtības zudumu, kas radies, preci lietojot vairāk, nekā vajag tās apskatei, atbild pircējs.</p>
<h3>Ja prece ir bojāta vai neatbilst aprakstam</h3><p>Raksti uz ${owner('mail', 'e-pasta adrese')} un pievieno fotogrāfiju. Prasību par preces neatbilstību līgumam vari pieteikt divu gadu laikā no preces saņemšanas.</p>
<h3>Strīdi</h3><p>Vispirms raksti mums, un mēģināsim vienoties. Ja neizdodas, vari vērsties Patērētāju tiesību aizsardzības centrā: Brīvības iela 55, Rīga, LV-1010, <a href="mailto:pasts@ptac.gov.lv">pasts@ptac.gov.lv</a>, tālrunis 67388624. Pie tā darbojas arī Patērētāju strīdu risināšanas komisija.</p>`,
    ],
    atteikums: [
      'Atteikties no līguma',
      () => `<p>Šeit vari atteikties no pirkuma 14 dienu laikā no preces saņemšanas. Iemesls nav jānorāda. Nosacījumi ir <a href="#noteikumi">pirkuma noteikumos</a>.</p>
<form id="withdraw-form" method="post" novalidate><label>Vārds, uzvārds<input name="vards" autocomplete="name" required></label><label>Pasūtījuma numurs un preces, no kurām atsakies<input name="pasutijums" required></label><label>E-pasta adrese, uz kuru nosūtīt apstiprinājumu<input name="email" type="email" autocomplete="email" required></label><button class="button">Atteikties no līguma</button><p id="withdraw-status" role="status"></p></form>
<h3>Atteikums e-pastā vai pa pastu</h3><p>Ja negribi izmantot veidlapu, nosūti šādu tekstu uz ${owner('mail', 'e-pasta adrese')} vai ${owner('address', 'adrese')}:</p><p>Paziņoju, ka vēlos atteikties no līguma par šādas preces iegādi: (prece). Pasūtīta un saņemta: (datumi). Pasūtījuma numurs: (numurs). Vārds, uzvārds un adrese: (dati). Datums un paraksts, ja sūti uz papīra.</p>`,
    ],
  };
})();
