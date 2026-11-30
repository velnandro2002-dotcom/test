
    const PRODUCTS = [{"id":"smt-smart-dkz-g6","category":"metering","tag":"Учёт газа","name":"Счётчик газа СМТ-Смарт-ДКЗ G6","brand":"Техномер","description":"Микротермальный счётчик с прямым методом измерения объёма природного газа.","image":"assets/product-metering.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/uchet-gaza/smt/schetchik-gaza-mikrotermalnyy-smt-smart-dkz-g6/"},{"id":"smt-complex-g100","category":"metering","tag":"Учёт газа","name":"Счётчик газа СМТ-Комплекс G100","brand":"Техномер","description":"Микротермальный измерительный прибор для систем учёта газа.","image":"assets/gas-skid.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/uchet-gaza/"},{"id":"bpek-02m","category":"telemetry","tag":"Телеметрия","name":"Блок питания БПЭК-02/М","brand":"Техномер","description":"Питание, ретрансляция импульсных сигналов и интерфейса RS485 для оборудования учёта газа.","image":"assets/product-metrology.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/bloki-pitaniya/blok-pitaniya-bpek-02m/"},{"id":"bpek-02ck-ultra","category":"telemetry","tag":"Телеметрия","name":"Блок БПЭК-02/ЦК-Ультра","brand":"Техномер","description":"Передача данных с расходомеров TurboFlow UFG и FLOWSIC600-XT по GSM/GPRS.","image":"assets/metrology-tech.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/bloki-pitaniya/cifrovoy-kommunikacionnyy-blok-bpek-02ck-ultra/"},{"id":"kao-usb","category":"telemetry","tag":"Телеметрия","name":"Устройство считывающее КАО-USB","brand":"Техномер","description":"Подключение электронного оборудования с оптическим интерфейсом к компьютеру через USB.","image":"assets/product-metrology.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/bloki-pitaniya/ustroystvo-schityvayuschee-opticheskoe-kao-usb/"},{"id":"mknr-isc","category":"boilers","tag":"Котельное оборудование","name":"МКНР-ИСЦ — котёл наружного размещения","brand":"ГАЗЭКСПЕРТ","description":"Модульный котёл наружного размещения для объектов теплоснабжения.","image":"assets/product-boiler.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/"},{"id":"bmk-isc","category":"boilers","tag":"Котельное оборудование","name":"Блочно-модульная котельная БМК-ИСЦ","brand":"ГАЗЭКСПЕРТ","description":"Блочно-модульное решение для организации теплоснабжения объекта.","image":"assets/modular-boiler.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/"},{"id":"grpsh","category":"regulation","tag":"Газорегулирование","name":"Газорегуляторный пункт шкафный ГРПШ","brand":"ГазТеплоСнаб","description":"Шкафной газорегуляторный пункт для регулирования параметров подачи газа.","image":"assets/product-regulation.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/"},{"id":"gas-regulator","category":"regulation","tag":"Газорегулирование","name":"Регуляторы давления газа","brand":"Разные производители","description":"Оборудование для поддержания требуемого давления в газовых системах.","image":"assets/engineer-pipeline.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/"},{"id":"gas-filters","category":"safety","tag":"Фильтрация","name":"Фильтры газовые","brand":"Разные производители","description":"Защита регуляторов, узлов учёта расхода газа и другого оборудования от механических частиц.","image":"assets/product-metering.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/"},{"id":"eco-flam-blu","category":"burners","tag":"Горелки","name":"Газовые горелки ECOFLAM BLU","brand":"Ecoflam","description":"Промышленные газовые горелки; доступные исполнения и мощность уточняются при подборе.","image":"assets/workshop.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/gorelki-promyshlennye/gazovye-gorelki-ecoflam--blu/"},{"id":"tega-kombi","category":"burners","tag":"Горелки","name":"Комбинированные горелки ТЕГА-КОМБИ","brand":"Тега","description":"Горелки для сжигания природного газа и дизельного топлива.","image":"assets/factory.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/gorelki-promyshlennye/kombinirovannye-gorelki-tega-kombi/"},{"id":"steel-hot-water-boiler","category":"boilers","tag":"Котельное оборудование","name":"Стальные водогрейные котлы","brand":"Промышленное теплоснабжение","description":"Котлы для отопления жилых и производственных помещений, котельных и тепловых пунктов.","image":"assets/product-boiler.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/stalnye-vodogreynye-kotly/"},{"id":"gas-alarm","category":"safety","tag":"Безопасность","name":"Сигнализаторы загазованности","brand":"Разные производители","description":"Одно- и многоканальные приборы контроля загазованности.","image":"assets/metrology.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/"},{"id":"safety-valves","category":"safety","tag":"Безопасность","name":"Предохранительные клапаны","brand":"Разные производители","description":"Элементы защитной арматуры для газового оборудования и систем.","image":"assets/product-regulation.jpg","url":"https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}];
    const CART_STORAGE_KEY = 'gazexpert-cart-v1';
    const ORDER_EMAIL = 'Gazts-96@yandex.ru'; // Адрес из материалов каталога-поставщика; подтвердить перед запуском.
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Navigation, sticky header and reveal animations.
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '×' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); menuToggle.textContent='☰';
    }));
    const header = document.getElementById('siteHeader');
    const progress = document.getElementById('scrollProgress');
    function onScroll() {
      const y = window.scrollY; header.classList.toggle('scrolled', y > 35);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? y / max * 100 : 0) + '%';
    }
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      }), {threshold:.12, rootMargin:'0px 0px -30px 0px'});
      document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    } else document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('visible'));

    // Product filtering and search.
    const productGrid = document.getElementById('productGrid');
    const productFilters = [...document.querySelectorAll('#productFilters .filter-btn')];
    const productSearch = document.getElementById('productSearch');
    const productCount = document.getElementById('productCount');
    const noResults = document.getElementById('shopNoResults');
    let activeFilter = 'all';
    function escapeHTML(value) { return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
    function productCard(p, i) {
      return `<article class="product-card" data-category="${p.category}" style="animation-delay:${(i%3)*55}ms">
        <div class="product-photo"><img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy"><span class="product-tag">${escapeHTML(p.tag)}</span></div>
        <div class="product-info"><span class="product-brand">${escapeHTML(p.brand)}</span><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description)}</p>
          <div class="product-bottom"><span class="product-price">Стоимость — по запросу</span><div class="product-actions"><button class="add-cart" type="button" data-add="${p.id}">＋ В заявку</button><a class="product-source" href="${p.url}" target="_blank" rel="noopener" aria-label="Характеристики товара на сайте поставщика" title="Характеристики на сайте поставщика">↗</a></div></div>
        </div></article>`;
    }
    function renderProducts() {
      const query = productSearch.value.trim().toLocaleLowerCase('ru');
      const visible = PRODUCTS.filter(p => (activeFilter === 'all' || p.category === activeFilter) && (!query || [p.name,p.brand,p.description,p.tag].join(' ').toLocaleLowerCase('ru').includes(query)));
      productGrid.innerHTML = visible.map(productCard).join('');
      productCount.textContent = `${visible.length} ${visible.length === 1 ? 'позиция' : visible.length > 1 && visible.length < 5 ? 'позиции' : 'позиций'}`;
      noResults.style.display = visible.length ? 'none' : 'block';
      productGrid.style.display = visible.length ? 'grid' : 'none';
    }
    renderProducts();
    productFilters.forEach(btn => btn.addEventListener('click', () => {
      productFilters.forEach(b => b.classList.toggle('active', b === btn));
      activeFilter = btn.dataset.filter; renderProducts();
    }));
    productSearch.addEventListener('input', renderProducts);

    // Persistent quote basket.
    let cart = {};
    try { cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '{}') || {}; } catch (e) { cart = {}; }
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItems = document.getElementById('cartItems');
    const cartDrawerBottom = document.getElementById('cartDrawerBottom');
    const cartCount = document.getElementById('cartCount');
    const cartSummaryCount = document.getElementById('cartSummaryCount');
    function saveCart() { try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); } catch (e) {} }
    function cartTotal() { return Object.values(cart).reduce((sum,item) => sum + (Number(item.qty)||0), 0); }
    function renderCart() {
      const count = cartTotal(); cartCount.textContent = count; cartSummaryCount.textContent = count;
      const items = Object.entries(cart).filter(([id,item]) => PRODUCTS.some(p => p.id === id) && item.qty > 0);
      if (!items.length) {
        cartItems.innerHTML = '<div class="cart-empty"><span>▱</span><strong>Пока ничего нет</strong><p>Добавьте позиции из каталога — они появятся здесь.</p><button class="btn btn-primary" type="button" data-cart-close>Вернуться к оборудованию</button></div>';
        cartDrawerBottom.hidden = true;
      } else {
        cartItems.innerHTML = items.map(([id,item]) => {
          const p = PRODUCTS.find(x => x.id === id);
          return `<div class="cart-row"><img src="${p.image}" alt=""><div><div class="cart-row-name">${escapeHTML(p.name)}</div><div class="cart-row-meta">${escapeHTML(p.brand)} · стоимость по запросу</div><div class="qty-control"><button type="button" data-qty="${id}" data-delta="-1" aria-label="Уменьшить количество">−</button><span>${item.qty}</span><button type="button" data-qty="${id}" data-delta="1" aria-label="Увеличить количество">＋</button></div></div><button type="button" class="cart-remove" data-remove="${id}" aria-label="Удалить позицию">×</button></div>`;
        }).join('');
        cartDrawerBottom.hidden = false;
      }
      saveCart();
    }
    function addToCart(id) {
      if (!cart[id]) cart[id] = {qty:0}; cart[id].qty++; renderCart();
      const trigger = document.getElementById('cartOpen'); trigger.classList.remove('bump'); void trigger.offsetWidth; trigger.classList.add('bump');
    }
    function openCart() { cartOverlay.classList.add('open'); cartOverlay.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; renderCart(); }
    function closeCart() { cartOverlay.classList.remove('open'); cartOverlay.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
    document.getElementById('cartOpen').addEventListener('click', openCart);
    cartOverlay.addEventListener('click', e => { if (e.target.closest('[data-cart-close]')) closeCart(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
    productGrid.addEventListener('click', e => {
      const btn = e.target.closest('[data-add]'); if (!btn) return;
      addToCart(btn.dataset.add); btn.textContent = '✓ Добавлено';
      setTimeout(() => { if (btn.isConnected) btn.textContent = '＋ В заявку'; }, 1100);
    });
    cartItems.addEventListener('click', e => {
      const qty = e.target.closest('[data-qty]'); const remove = e.target.closest('[data-remove]');
      if (qty) { const id=qty.dataset.qty; cart[id].qty += Number(qty.dataset.delta); if (cart[id].qty <= 0) delete cart[id]; renderCart(); }
      if (remove) { delete cart[remove.dataset.remove]; renderCart(); }
    });
    renderCart();

    function mailtoFallback(subject, body) { window.location.href = 'mailto:' + ORDER_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); }
    const cartForm = document.getElementById('cartForm');
    cartForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (!cartTotal()) return;
      const button = cartForm.querySelector('button[type="submit"]'); button.disabled = true; button.textContent = 'Отправляем…';
      const fd = new FormData(cartForm);
      const items = Object.entries(cart).map(([id,item]) => { const p=PRODUCTS.find(x => x.id===id); return p ? {name:p.name,brand:p.brand,quantity:item.qty,url:p.url} : null; }).filter(Boolean);
      const data = {type:'order',name:fd.get('name'),company:fd.get('company'),phone:fd.get('phone'),email:fd.get('email'),comment:fd.get('comment'),items};
      const lines = items.map(x => `• ${x.name} — ${x.quantity} шт. (${x.brand})`).join('\n');
      const body = `Заявка с сайта ГК ГАЗЭКСПЕРТ\n\nИмя: ${data.name}\nКомпания: ${data.company||'не указана'}\nТелефон: ${data.phone}\nE-mail: ${data.email}\nКомментарий: ${data.comment||'—'}\n\nСостав заявки:\n${lines}`;
      const note = document.getElementById('cartFormNote'); note.textContent='';
      try {
        const response = await fetch('send-mail.php', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
        const result = await response.json(); if (!response.ok || !result.success) throw new Error(result.message || 'Не удалось отправить заявку.');
        cart = {}; renderCart(); cartForm.reset(); note.textContent = result.message || 'Заявка отправлена. Спасибо!';
      } catch (error) {
        mailtoFallback('Заявка на оборудование — ГК ГАЗЭКСПЕРТ', body);
        note.textContent = 'Открываем почтовую программу с подготовленным письмом. Нажмите «Отправить» в вашей почте.';
      } finally { button.disabled = false; button.innerHTML = 'Отправить заявку <span class="arrow">↗</span>'; }
    });
  