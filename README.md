# Satellites LV: satellites.lv

Statiska lapa GitHub Pages. Nav ne ietvara, ne servera. Pārlūks lasa tieši to, kas ir repozitorijā.
Uzbūve ir tāda pati kā aheadstudio.lv.

## Mapju struktūra

```
index.html          galvenā lapa (latviski)
404.html            “lapa nav atrasta”
CNAME               domēns satellites.lv (www.satellites.lv GitHub pāradresē pats)
robots.txt, sitemap.xml, .nojekyll

scss/               ŠEIT TIEK RAKSTĪTS DIZAINS (avots)
  main.scss           saraksts, kas savieno visus failus
  abstracts/          _variables (krāsas, lūzuma punkti), _mixins
  base/               fonti, pamats
  layout/             galvene, kājene
  sections/           lapas daļas
  components/         logi, sīkdatņu josla, poga “uz augšu”
css/main.css        kompilētais CSS (to lasa pārlūks; to NERediģē ar roku)

js/
  config.js           IESTATĪJUMI: pakalpojumu adreses, piegādes cena, grupas juridiskie dati
  data.js             SATURS: albumi, singli, koncerti, foto, preces
  lang-en.js          visi angļu teksti; ielādējas tikai, kad izvēlas EN
  legal-lv.js         privātuma politika, sīkdatnes, pirkuma noteikumi
  core.js             palīgfunkcijas
  consent.js          sīkdatņu izvēle
  analytics.js        Google Analytics (tikai pēc atļaujas)
  records.js          albumi un singli
  concerts.js         koncerti, video, mūzikas poga
  signup.js           pieteikšanās jaunumiem
  gallery.js          fotoarhīvs
  shop.js             veikals un grozs
  legal.js            juridisko tekstu logs
  lang.js             LV / EN pārslēgs
  main.js             palaišana

audio/              mūzika lielās bildes pogai: ego-uguno.mp3
fonts/              League Gothic, Instrument Sans (.woff2)
images/             covers/ (vāciņi), covers/small/ (mazie vāciņi), photos/ (fotoarhīvs), lielā bilde, og.jpg
```

## Biežākās izmaiņas

| Ko | Kur |
|---|---|
| Jauns koncerts | `js/data.js`, `upcoming` |
| Jauns albums vai singls | `js/data.js`, `albums` vai `singles`, un vāciņš abās mapēs `images/covers/` un `images/covers/small/` |
| “Strāvojumu” vāciņš | ieliec `stravojumi.jpg` abās vāciņu mapēs un izdzēs rindu `textCover` failā `js/data.js` |
| Jauna fotogrāfija | fails `images/photos/` un rinda `js/data.js`, `photos` |
| Prece, cena, izpārdots | `js/data.js`, `goods` |
| Mūzika lielās bildes pogai | fails mapē `audio/` un tā nosaukums `js/config.js`, `audio` |
| Google Analytics ID | `js/config.js`, `gaId` |
| Paslēpt veikalu | `js/config.js`, `showShop: false` |
| Grupas nosaukums, adrese, e-pasts noteikumos | `js/config.js`, `owner` |
| Ievads, dalībnieki, balvas | `index.html` |
| Krāsas | `scss/abstracts/_variables.scss` |

## Valodas

Lapa ir latviski. Angļu teksts ir `js/lang-en.js`: atslēga ir latviešu teksts tieši tāds pats kā lapā, vērtība ir
tulkojums. Ja maini latvisko tekstu, nomaini arī atslēgu, citādi angļu versijā tajā vietā paliks latviskais.
Saite uz angļu versiju: `https://satellites.lv/?lang=en`.

## Dizaina maiņa (SCSS)

Vajag vienreiz uzinstalēt Node.js (nodejs.org), pēc tam repozitorija mapē:

```bash
npm install          # tikai pirmo reizi
npm run watch        # kompilē CSS katru reizi, kad saglabā .scss failu
npm run build        # gala versija (saspiests CSS), palaid pirms commit
```

**Svarīgi:** GitHub Pages SCSS pats nekompilē. Pēc katras izmaiņas `scss/` mapē palaid `npm run build` un commito arī
`css/main.css`.

## Bildes

| Fails | Izmērs |
|---|---|
| `images/hero.jpg` un `images/hero-1024.jpg` | 2048 un 1024 px platumā |
| `images/covers/*.jpg` | ap 1000×1000 px |
| `images/covers/small/*.jpg` | 480×480 px |
| `images/photos/*.jpg` | augstums vismaz 720 px |
| `images/og.jpg` | tieši 1200×630 px (priekšskatījums, kad dalās ar saiti) |

Failu nosaukumos lielie un mazie burti ir svarīgi (GitHub tos nošķir).

## Vēl jāpieslēdz

Visas trīs adreses ieraksta `js/config.js`. Kamēr tās ir tukšas, lapa godīgi pasaka, ka nekas nav nosūtīts.

- `signupUrl`: jaunumu serviss (piemēram, MailerLite).
- `checkoutUrl`: servera funkcija, kas izveido Stripe maksājumu. Slepeno Stripe atslēgu šajā repozitorijā nekad neliek.
- `withdrawUrl`: servera funkcija atteikuma veidlapai.

GitHub Pages neļauj izmitināt interneta veikalu kā pamatdarbību. Pirms īstas tirdzniecības izvērtē, vai lapu pārcelt,
piemēram, uz Netlify.

## Publicēšana

Settings → Pages → Deploy from a branch → `main` / root. Domēns tiek ņemts no `CNAME`.
