/* LV / EN pārslēgs. Lapa ir latviski. Angļu tekstus (js/lang-en.js) ielādē tikai tad, kad tos vajag, un ieliek
   latvisko tekstu vietā. Arī viss, ko lapa uzzīmē vēlāk (logi, grozs), tiek iztulkots uzreiz.
   Valoda: ?lang=en adresē > iepriekšējā izvēle > latviešu. */
(function () {
  const { store, embeds, setUrl } = SLV;
  const KEY = 'slv-valoda';
  const ATTRIBUTES = ['aria-label', 'alt', 'placeholder', 'title'];
  const button = SLV.$('lang-switch');
  const description = document.querySelector('meta[name="description"]');
  const descriptionLv = description.content;
  const originals = new WeakMap(); // mezgls -> { text vai atribūts: { lv, en } }
  let current = 'lv';

  /* ---- Tulkošana ---- */
  const price = (text) => text.replace(/(\d+),(\d\d) €/g, '€$1.$2');

  /* Teksti ar mainīgām daļām: skaitļi, cenas, nosaukumi. */
  const PATTERNS = [
    [/^Iegādāties (.+), (\d+,\d\d €)$/, (m) => `Buy ${translate(m[1])}, ${price(m[2])}`],
    [/^(.+), vāciņš$/, (m) => `${m[1]}, cover`],
    [/^(.+), (\d+,\d\d €), atvērt preci$/, (m) => `${translate(m[1])}, ${price(m[2])}, open item`],
    [/^Izņemt no groza: (.+)$/, (m) => `Remove from cart: ${translate(m[1])}`],
    [/^(.+), (\d+) dziesmas, (\d+) min$/, (m) => `${translate(m[1])}, ${m[2]} songs, ${m[3]} min`],
    [/^(\d+) preces$/, (m) => `${m[1]} ${m[1] === '1' ? 'item' : 'items'}`],
    [/^Piegāde Latvijā, (.+) par sūtījumu\.$/, (m) => `Delivery in Latvia, ${price(m[1])} per shipment.`],
    [
      /^Atteikums nosūtīts (.+)\. Apstiprinājumu saņemsi e-pastā\.$/,
      (m) => `Withdrawal sent ${m[1]}. You will receive a confirmation by email.`,
    ],
    [/^(.+), Spotify atskaņotājs$/, (m) => `${m[1]}, Spotify player`],
  ];

  function translate(text, element) {
    const key = text
      .replace(/\u00ad/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (Object.hasOwn(SLV.en.texts, key)) return SLV.en.texts[key];
    if (element?.closest('.credits dd, .band-members'))
      return SLV.en.roles.reduce((result, [lv, en]) => result.replaceAll(lv, en), key);
    for (const [pattern, build] of PATTERNS) {
      const match = key.match(pattern);
      if (match) return build(match);
    }
    return price(key).replace('Viens izmērs, ', 'One size, ').replace('Foto: ', 'Photo: ');
  }

  /* Nomaina vienu vērtību un atceras latvisko, lai var atgriezties. */
  function swap(node, name, value, write, element) {
    if (!originals.has(node)) originals.set(node, {});
    const saved = originals.get(node);
    const last = saved[name];
    if (current === 'en') {
      if (!value.trim() || last?.en === value) return;
      const translated = translate(value, element);
      const en = translated === value.trim() ? value : value.replace(/\S[\s\S]*\S|\S/, () => translated);
      saved[name] = { lv: value, en };
      if (en !== value) write(en);
    } else if (last) {
      if (last.en === value && last.lv !== value) write(last.lv);
      delete saved[name];
    }
  }

  const swapAttribute = (el, name) => swap(el, name, el.getAttribute(name), (v) => el.setAttribute(name, v));

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (parent && !parent.closest('script, style, #lang-switch'))
        swap(node, 'text', node.data, (v) => (node.data = v), parent);
    } else if (node.nodeType === Node.ELEMENT_NODE && node !== button) {
      ATTRIBUTES.filter((name) => node.hasAttribute(name)).forEach((name) => swapAttribute(node, name));
    }
  }

  function visitAll(root) {
    visit(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) visit(walker.currentNode);
  }

  const observer = new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === 'childList') change.addedNodes.forEach(visitAll);
      else if (change.type === 'characterData') visit(change.target);
      else if (change.target !== button && change.target.hasAttribute(change.attributeName))
        swapAttribute(change.target, change.attributeName);
    }
  });

  /* ---- Pārslēgšana ---- */
  const load = () =>
    SLV.en
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'js/lang-en.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.append(script);
        });

  async function set(lang) {
    if (lang === 'en') await load();
    observer.disconnect();
    current = lang;
    visitAll(document.body);
    const english = lang === 'en';
    document.documentElement.lang = lang;
    description.content = english ? SLV.en.description : descriptionLv;
    document.querySelector('[name="valoda"]').value = lang;
    button.textContent = english ? 'LV' : 'EN';
    button.lang = english ? 'lv' : 'en';
    button.setAttribute('aria-label', english ? 'Latviešu valodā' : 'In English');
    if (english)
      observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTRIBUTES,
      });
  }

  button.addEventListener('click', async () => {
    const next = current === 'en' ? 'lv' : 'en';
    await set(next);
    store.set(KEY, next);
    if (!embeds.youtube) return; // adresi maina tikai īstā lapā
    const url = new URL(location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    setUrl(url);
  });

  /* Izsauc main.js, kad visi faili ir gatavi. */
  async function start() {
    const asked = new URLSearchParams(location.search).get('lang');
    if ((asked || store.get(KEY)) === 'en') await set('en').catch(() => {});
  }

  SLV.lang = {
    start,
    get current() {
      return current;
    },
  };
})();
