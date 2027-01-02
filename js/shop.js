/* Veikals: plaukts, preces logs un grozs. */
(function () {
  const { $, store, image, cover, euro, closeOnBackdrop, records, config } = SLV;
  const { goods } = SLV.data;

  if (!config.showShop) {
    document
      .querySelectorAll('#veikals, .nav-shop, a[href="#veikals"], a[href="#noteikumi"], [data-cart]')
      .forEach((el) => (el.closest('li') || el).remove());
    return;
  }

  const CATEGORIES = { cd: 'CD', vinyl: 'Vinils', accessories: 'Aksesuāri' };
  const MAX = 10; // vienas preces skaits grozā
  const KEY = 'slv-grozs';
  const productDialog = $('product-dialog');
  const cartDialog = $('cart-dialog');

  const icon = (path, cls = '') =>
    `<svg${cls && ` class="${cls}"`} viewBox="0 0 20 20" aria-hidden="true"><path d="${path}"/></svg>`;
  const PLUS = 'M10 4v12M4 10h12';
  const CLOSE = `<button type="button" class="close" data-close aria-label="Aizvērt">${icon('M4 4l12 12M16 4L4 16')}</button>`;
  const BAG = icon('M3.5 6h13v11.5h-13zM6.8 9V5.5a3.2 3.2 0 0 1 6.4 0V9', 'icon-bag');

  const find = (id) => goods.find((p) => p.id === id);
  const isSoldOut = (p, option) => p.soldOut.includes(option);
  const note = config.checkoutUrl ? 'Apmaksa notiks Stripe lapā.' : 'Apmaksa vēl nav pieslēgta.';

  function art(p) {
    if (p.photo) return `<img src="${image(`shop/${p.photo}`)}" alt="${p.title}" loading="lazy">`;
    const sleeve = cover(records.find(p.record), '(max-width: 900px) 35vw, 18vw');
    return p.category === 'cd' ? `<span class="cd">${sleeve}</span>` : `<span class="lp"><i></i>${sleeve}</span>`;
  }

  const quantity = (count, attr) =>
    `<span class="quantity"><button type="button" ${attr} data-by="-1" aria-label="Mazāk"${count < 2 ? ' disabled' : ''}>${icon('M4 10h12')}</button><output>${count}</output><button type="button" ${attr} data-by="1" aria-label="Vairāk"${count >= MAX ? ' disabled' : ''}>${icon(PLUS)}</button></span>`;
  const limit = (count) => Math.max(1, Math.min(MAX, count));

  /* Pēc pārzīmēšanas atgriež fokusu uz to pašu pogu. */
  const refocus = (root, selector) => root.querySelector(selector)?.focus({ preventScroll: true });

  /* ---- Plaukts ---- */
  function renderShelf(category) {
    const list = goods.filter((p) => !category || p.category === category);
    // “Drīzumā” redzams tikai pašā tukšajā iedaļā, nevis pie visām precēm
    const comingSoon = category && !list.length ? [category] : [];
    const status = list.length ? `${list.length} preces` : 'Drīzumā';
    $('shop-tabs').innerHTML =
      Object.entries({ '': 'Visas preces', ...CATEGORIES })
        .map(
          ([id, title]) =>
            `<button type="button" data-category="${id}" aria-pressed="${id === category}">${title}</button>`,
        )
        .join('') + `<span class="note" aria-live="polite">${status}</span>`;
    $('shop-items').innerHTML = list
      .map(
        (p) =>
          `<div><button type="button" class="product-art" data-product="${p.id}" aria-label="${p.title}, ${euro(p.price)}, atvērt preci">${art(p)}<span class="product-plus" aria-hidden="true">${icon('M10 3v14M3 10h14')}</span></button><div class="product-name"><b>${p.title}</b><span>${euro(p.price)}</span></div><ul class="chips">${p.options
            .map((o) => (isSoldOut(p, o) ? `<li class="sold-out">${o} <small>izpārdots</small></li>` : `<li>${o}</li>`))
            .join('')}</ul></div>`,
      )
      .concat(
        comingSoon.map(
          (id) => `<div class="coming-soon"><span class="display">${CATEGORIES[id]}</span><span>Drīzumā</span></div>`,
        ),
      )
      .join('');
  }

  $('shop-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-category]');
    if (!tab) return;
    renderShelf(tab.dataset.category);
    refocus($('shop-tabs'), '[aria-pressed="true"]');
  });
  $('shop-items').addEventListener('click', (e) => {
    const button = e.target.closest('[data-product]');
    if (button) openProduct(button.dataset.product);
  });

  /* ---- Preces logs ---- */
  let product, option, count;

  function renderProduct() {
    const p = product;
    const allGone = p.options.every((o) => isSoldOut(p, o));
    const action = option ? 'Pievienot grozam' : allGone ? 'Izpārdots' : 'Izvēlies izmēru';
    productDialog.innerHTML = `${CLOSE}<div class="product"><div class="product-art">${art(p)}</div><div class="product-info">
      <p class="note">${CATEGORIES[p.category]}</p><h2>${p.title}</h2><p class="price">${euro(p.price)}</p>
      <p class="note">Piegāde Latvijā, ${euro(config.delivery)} par sūtījumu.</p>
      <p class="product-text">${p.about}${records.isAlbum(p.record) ? ` <a href="#${p.record}" data-record="${p.record}">Dziesmas un autori</a>` : ''}</p>
      <p id="options-label">${p.category === 'accessories' ? 'Izmērs' : 'Formāts'}</p>
      <div class="options" role="group" aria-labelledby="options-label">${p.options
        .map(
          (o) =>
            `<button type="button" data-option="${o}" aria-pressed="${o === option}"${isSoldOut(p, o) ? ' disabled' : ''}>${o}</button>`,
        )
        .join('')}</div>
      <div class="quantity-row"><span>Daudzums</span>${quantity(count, 'data-count')}</div>
      <button type="button" class="button" data-add${option ? '' : ' disabled'}>${action}${BAG}</button><p class="note">${note}</p>
    </div></div>`;
  }

  function openProduct(id) {
    product = find(id);
    count = 1;
    const available = product.options.filter((o) => !isSoldOut(product, o));
    option = product.options.length === 1 ? available[0] || '' : '';
    renderProduct();
    productDialog.showModal();
    productDialog.scrollTop = 0;
  }

  productDialog.addEventListener('click', (e) => {
    const hit = (selector) => e.target.closest(selector);
    if (hit('[data-close]')) return productDialog.close();
    if (hit('[data-option]')) {
      option = hit('[data-option]').dataset.option;
      renderProduct();
      refocus(productDialog, '[data-option][aria-pressed="true"]');
    } else if (hit('[data-by]')) {
      const { by } = hit('[data-by]').dataset;
      count = limit(count + Number(by));
      renderProduct();
      refocus(productDialog, `[data-by="${by}"]:not(:disabled)`);
    } else if (hit('[data-record]')) {
      e.preventDefault();
      productDialog.close();
      records.open(hit('[data-record]').dataset.record);
    } else if (hit('[data-add]')) {
      const line = cart.find((l) => l.id === product.id && l.option === option);
      if (line) line.count = limit(line.count + count);
      else cart.push({ id: product.id, option, count });
      saveCart();
      productDialog.close();
      openCart();
    }
  });
  closeOnBackdrop(productDialog);

  /* ---- Grozs ---- */
  let cart = loadCart();

  function loadCart() {
    try {
      return JSON.parse(store.get(KEY) || '[]').filter(
        (l) => find(l.id)?.options.includes(l.option) && l.count >= 1 && l.count <= MAX,
      );
    } catch {
      return [];
    }
  }

  function showCount() {
    const total = cart.reduce((sum, l) => sum + l.count, 0);
    document.querySelectorAll('.cart-count').forEach((el) => (el.textContent = `(${total})`));
  }

  function saveCart() {
    store.set(KEY, JSON.stringify(cart));
    showCount();
  }

  function cartLine(line, i) {
    const p = find(line.id);
    const detail = p.category === 'accessories' ? line.option : CATEGORIES[p.category];
    return `<li><span class="product-art">${art(p)}</span><div><b>${p.title}</b><span class="note">${detail}, ${euro(p.price)}</span>${quantity(line.count, `data-line="${i}"`)}</div><div class="cart-line-end"><span>${euro(p.price * line.count)}</span><button type="button" data-remove="${i}" aria-label="Izņemt no groza: ${p.title}">Izņemt</button></div></li>`;
  }

  function renderCart(message = note) {
    const sum = cart.reduce((total, l) => total + l.count * find(l.id).price, 0);
    cartDialog.innerHTML = `${CLOSE}<h2>Grozs</h2>${
      cart.length
        ? `<ul class="cart-list">${cart.map(cartLine).join('')}</ul>
      <dl class="totals"><div><dt>Preces</dt><dd>${euro(sum)}</dd></div><div><dt>Piegāde Latvijā</dt><dd>${euro(config.delivery)}</dd></div><div><dt>Kopā</dt><dd>${euro(sum + config.delivery)}</dd></div></dl>
      <button type="button" class="button" data-pay${config.checkoutUrl ? '' : ' disabled'}>Apmaksāt</button><p class="note" role="status">${message}</p><p class="note">Pasūtot tu piekrīti <a href="#noteikumi">pirkuma noteikumiem</a>.</p>`
        : '<p>Grozs ir tukšs.</p>'
    }`;
  }

  function openCart() {
    renderCart();
    if (!cartDialog.open) cartDialog.showModal();
    cartDialog.scrollTop = 0;
  }

  async function pay(button) {
    button.disabled = true;
    button.textContent = 'Atver Stripe…';
    try {
      const response = await fetch(config.checkoutUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      });
      const { url } = await response.json();
      if (!response.ok || !new URL(url).hostname.endsWith('.stripe.com')) throw new Error('checkout');
      location.href = url;
    } catch {
      renderCart('Apmaksu neizdevās atvērt. Mēģini vēlreiz.');
    }
  }

  cartDialog.addEventListener('click', (e) => {
    const hit = (selector) => e.target.closest(selector);
    if (hit('[data-close]')) return cartDialog.close();
    if (hit('[data-by]')) {
      const { by, line } = hit('[data-by]').dataset;
      cart[line].count = limit(cart[line].count + Number(by));
      saveCart();
      renderCart();
      refocus(cartDialog, `[data-line="${line}"][data-by="${by}"]:not(:disabled)`);
    } else if (hit('[data-remove]')) {
      cart.splice(hit('[data-remove]').dataset.remove, 1);
      saveCart();
      renderCart();
      refocus(cartDialog, '[data-close]');
    } else if (hit('[data-pay]')) pay(hit('[data-pay]'));
  });
  closeOnBackdrop(cartDialog);
  document.querySelectorAll('[data-cart]').forEach((el) => el.addEventListener('click', openCart));

  renderShelf('');
  showCount();

  /* Albuma logam: kādos formātos ierakstu var nopirkt. */
  const FORMATS = { cd: 'CD', vinyl: 'vinilu' };
  const offers = (recordId) =>
    goods
      .filter((p) => p.record === recordId)
      .map((p) => ({
        id: p.id,
        format: FORMATS[p.category],
        price: euro(p.price),
        available: p.options.some((o) => !isSoldOut(p, o)),
      }));

  SLV.shop = { offers, open: openProduct };
})();
