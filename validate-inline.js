
    // Mobile navigation
    const menuToggle=document.getElementById('menuToggle');
    const navLinks=document.getElementById('navLinks');
    menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰';});
    navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';}));

    // Sticky glass header + scroll progress
    const header=document.getElementById('siteHeader');
    const progress=document.getElementById('scrollProgress');
    const onScroll=()=>{const y=window.scrollY;header.classList.toggle('scrolled',y>35);const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?y/max*100:0)+'%';};
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();

    // Reveal on scroll (respects reduced motion)
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduceMotion && 'IntersectionObserver' in window){
      const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
      document.querySelectorAll('[data-reveal],.stagger').forEach(el=>revealObserver.observe(el));
    }else{document.querySelectorAll('[data-reveal],.stagger').forEach(el=>el.classList.add('visible'));}

    // Hero cursor glow (desktop only)
    const hero=document.querySelector('.hero'),spot=document.getElementById('heroSpot');
    if(hero && spot && window.matchMedia('(pointer:fine)').matches && !reduceMotion){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();spot.style.left=(e.clientX-r.left)+'px';spot.style.top=(e.clientY-r.top)+'px';});}

    // Count-up proof point
    const counter=document.querySelector('[data-counter]');
    if(counter && !reduceMotion && 'IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){const end=Number(counter.dataset.counter);let start=0;const startAt=performance.now();const tick=now=>{const t=Math.min((now-startAt)/1200,1);const eased=1-Math.pow(1-t,3);counter.textContent=Math.round(start+(end-start)*eased)+counter.dataset.suffix;if(t<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);obs.disconnect();}},{threshold:.6});obs.observe(counter);}else if(counter){counter.textContent=counter.dataset.counter+counter.dataset.suffix;}

    // Interactive full-cycle tabs
    const cycleSteps=[
      {k:'Этап 01 / Инжиниринг',t:'Сначала понимаем задачу.',p:'Изучаем исходные данные объекта, определяем технические требования и формируем инженерное решение, которое можно реализовать и сопровождать.',img:'assets/factory.jpg',alt:'Инженерная работа над проектом'},
      {k:'Этап 02 / Комплектация',t:'Подбираем оборудование под объект.',p:'Сопоставляем параметры проекта, характеристики оборудования и условия эксплуатации. Формируем состав поставки с учётом технической задачи.',img:'assets/gas-skid.jpg',alt:'Комплекс промышленного газового оборудования'},
      {k:'Этап 03 / Метрология',t:'Учитываем точность измерений.',p:'Метрологическая экспертиза и поверочные работы рассматриваются как важная часть корректной работы измерительной системы и документации.',img:'assets/metrology-tech.jpg',alt:'Специалист работает с измерительным прибором'},
      {k:'Этап 04 / Реализация',t:'Переходим от проекта к объекту.',p:'Организуем монтажные работы и сопровождаем завершающие этапы реализации в соответствии с согласованным составом и границами ответственности.',img:'assets/workshop.jpg',alt:'Монтажные и производственные процессы'},
      {k:'Этап 05 / Эксплуатация',t:'Остаёмся рядом после запуска.',p:'Обслуживание и техническое сопровождение помогают поддерживать оборудование в рабочем состоянии в течение согласованного периода эксплуатации.',img:'assets/engineer-pipeline.jpg',alt:'Технический специалист на промышленном объекте'}
    ];
    const tabs=[...document.querySelectorAll('.cycle-tab')],cycleDetail=document.getElementById('cycleDetail');
    function setCycleStep(index){const s=cycleSteps[index];tabs.forEach((tab,i)=>tab.setAttribute('aria-selected',String(i===index)));cycleDetail.classList.add('switching');setTimeout(()=>{document.getElementById('cycleImage').src=s.img;document.getElementById('cycleImage').alt=s.alt;document.getElementById('cycleKicker').textContent=s.k;document.getElementById('cycleTitle').textContent=s.t;document.getElementById('cycleText').textContent=s.p;cycleDetail.classList.remove('switching');},220);}
    tabs.forEach(tab=>tab.addEventListener('click',()=>setCycleStep(Number(tab.dataset.step))));

    // Product catalogue based on the public GasTeploSnab catalogue.
    const PRODUCTS = [{"id": "smt-smart-dkz-g6", "category": "metering", "tag": "Учёт газа", "name": "Счётчик газа СМТ-Смарт-ДКЗ G6", "brand": "Техномер", "description": "Микротермальный счётчик с прямым методом измерения объёма природного газа.", "image": "assets/product-metering.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/uchet-gaza/smt/schetchik-gaza-mikrotermalnyy-smt-smart-dkz-g6/"}, {"id": "smt-complex-g100", "category": "metering", "tag": "Учёт газа", "name": "Счётчик газа СМТ-Комплекс G100", "brand": "Техномер", "description": "Микротермальный измерительный прибор для систем учёта газа.", "image": "assets/gas-skid.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/uchet-gaza/"}, {"id": "bpek-02m", "category": "telemetry", "tag": "Телеметрия", "name": "Блок питания БПЭК-02/М", "brand": "Техномер", "description": "Питание, ретрансляция импульсных сигналов и интерфейса RS485 для оборудования учёта газа.", "image": "assets/product-metrology.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/bloki-pitaniya/blok-pitaniya-bpek-02m/"}, {"id": "bpek-02ck-ultra", "category": "telemetry", "tag": "Телеметрия", "name": "Блок БПЭК-02/ЦК-Ультра", "brand": "Техномер", "description": "Передача данных с расходомеров TurboFlow UFG и FLOWSIC600-XT по GSM/GPRS.", "image": "assets/metrology-tech.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/bloki-pitaniya/cifrovoy-kommunikacionnyy-blok-bpek-02ck-ultra/"}, {"id": "kao-usb", "category": "telemetry", "tag": "Телеметрия", "name": "Устройство считывающее КАО-USB", "brand": "Техномер", "description": "Подключение электронного оборудования с оптическим интерфейсом к компьютеру через USB.", "image": "assets/product-metrology.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/bloki-pitaniya/ustroystvo-schityvayuschee-opticheskoe-kao-usb/"}, {"id": "mknr-isc", "category": "boilers", "tag": "Котельное оборудование", "name": "МКНР-ИСЦ — котёл наружного размещения", "brand": "ГАЗЭКСПЕРТ", "description": "Модульный котёл наружного размещения для объектов теплоснабжения.", "image": "assets/product-boiler.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}, {"id": "bmk-isc", "category": "boilers", "tag": "Котельное оборудование", "name": "Блочно-модульная котельная БМК-ИСЦ", "brand": "ГАЗЭКСПЕРТ", "description": "Блочно-модульное решение для организации теплоснабжения объекта.", "image": "assets/modular-boiler.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}, {"id": "grpsh", "category": "regulation", "tag": "Газорегулирование", "name": "Газорегуляторный пункт шкафный ГРПШ", "brand": "ГазТеплоСнаб", "description": "Шкафной газорегуляторный пункт для регулирования параметров подачи газа.", "image": "assets/product-regulation.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}, {"id": "gas-regulator", "category": "regulation", "tag": "Газорегулирование", "name": "Регуляторы давления газа", "brand": "Разные производители", "description": "Оборудование для поддержания требуемого давления в газовых системах.", "image": "assets/engineer-pipeline.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}, {"id": "gas-filters", "category": "safety", "tag": "Фильтрация", "name": "Фильтры газовые", "brand": "Разные производители", "description": "Защита регуляторов, узлов учёта расхода газа и другого оборудования от механических частиц.", "image": "assets/product-metering.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}, {"id": "eco-flam-blu", "category": "burners", "tag": "Горелки", "name": "Газовые горелки ECOFLAM BLU", "brand": "Ecoflam", "description": "Промышленные газовые горелки; доступные исполнения и мощность уточняются при подборе.", "image": "assets/workshop.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/gorelki-promyshlennye/gazovye-gorelki-ecoflam--blu/"}, {"id": "tega-kombi", "category": "burners", "tag": "Горелки", "name": "Комбинированные горелки ТЕГА-КОМБИ", "brand": "Тега", "description": "Горелки для сжигания природного газа и дизельного топлива.", "image": "assets/factory.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/gorelki-promyshlennye/kombinirovannye-gorelki-tega-kombi/"}, {"id": "steel-hot-water-boiler", "category": "boilers", "tag": "Котельное оборудование", "name": "Стальные водогрейные котлы", "brand": "Промышленное теплоснабжение", "description": "Котлы для отопления жилых и производственных помещений, котельных и тепловых пунктов.", "image": "assets/product-boiler.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/stalnye-vodogreynye-kotly/"}, {"id": "gas-alarm", "category": "safety", "tag": "Безопасность", "name": "Сигнализаторы загазованности", "brand": "Разные производители", "description": "Одно- и многоканальные приборы контроля загазованности.", "image": "assets/metrology.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}, {"id": "safety-valves", "category": "safety", "tag": "Безопасность", "name": "Предохранительные клапаны", "brand": "Разные производители", "description": "Элементы защитной арматуры для газового оборудования и систем.", "image": "assets/product-regulation.jpg", "url": "https://xn--80aadfll3aqiiyh.xn--p1ai/store/"}];
    const CART_STORAGE_KEY = 'gazexpert-cart-v1';
    const ORDER_EMAIL = 'Gazts-96@yandex.ru'; // Email displayed on the reference supplier site; confirm before production launch.
    let cart = {};
    try { cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '{}') || {}; } catch(e) { cart = {}; }
    const productGrid=document.getElementById('productGrid');
    const productFilters=[...document.querySelectorAll('#productFilters .filter-btn')];
    function productCard(p,i){
      return `<article class="product-card" data-category="${p.category}" style="animation-delay:${(i%4)*45}ms">
        <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
        <div class="product-info"><span class="product-brand">${p.brand}</span><h3>${p.name}</h3><p>${p.description}</p>
          <div class="product-bottom"><span class="product-price">Стоимость — по запросу</span><div class="product-actions"><button class="add-cart" type="button" data-add="${p.id}">＋ В заявку</button><a class="product-source" href="${p.url}" target="_blank" rel="noopener" aria-label="Характеристики товара на сайте поставщика" title="Характеристики на сайте поставщика">↗</a></div></div>
        </div></article>`;
    }
    function renderProducts(filter='all'){productGrid.innerHTML=PRODUCTS.filter(p=>filter==='all'||p.category===filter).map(productCard).join('');}
    renderProducts();
    productFilters.forEach(btn=>btn.addEventListener('click',()=>{productFilters.forEach(b=>b.classList.toggle('active',b===btn));renderProducts(btn.dataset.filter);}));

    // Cart state, quantity controls, and request drawer.
    const cartOverlay=document.getElementById('cartOverlay'),cartItems=document.getElementById('cartItems'),cartDrawerBottom=document.getElementById('cartDrawerBottom'),cartCount=document.getElementById('cartCount');
    const cartOpenButtons=[document.getElementById('cartOpen'),document.getElementById('cartOpenBottom')].filter(Boolean);
    function saveCart(){try{localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart));}catch(e){}}
    function cartTotal(){return Object.values(cart).reduce((sum,item)=>sum+item.qty,0);}
    function renderCart(){
      const count=cartTotal();cartCount.textContent=count;document.getElementById('cartSummaryCount').textContent=count;
      const items=Object.entries(cart).filter(([id,item])=>PRODUCTS.some(p=>p.id===id)&&item.qty>0);
      if(!items.length){cartItems.innerHTML='<div class="cart-empty"><span>▱</span><strong>Пока ничего нет</strong><p>Добавьте позиции из каталога — они появятся здесь.</p><button class="btn btn-primary" type="button" data-cart-close>Вернуться к оборудованию</button></div>';cartDrawerBottom.hidden=true;}
      else{cartItems.innerHTML=items.map(([id,item])=>{const p=PRODUCTS.find(x=>x.id===id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><div class="cart-row-name">${p.name}</div><div class="cart-row-meta">${p.brand} · стоимость по запросу</div><div class="qty-control"><button type="button" data-qty="${id}" data-delta="-1" aria-label="Уменьшить количество">−</button><span>${item.qty}</span><button type="button" data-qty="${id}" data-delta="1" aria-label="Увеличить количество">＋</button></div></div><button type="button" class="cart-remove" data-remove="${id}" aria-label="Удалить позицию">×</button></div>`;}).join('');cartDrawerBottom.hidden=false;}
      saveCart();
    }
    function addToCart(id){if(!cart[id])cart[id]={qty:0};cart[id].qty++;renderCart();const trigger=document.getElementById('cartOpen');trigger.classList.remove('bump');void trigger.offsetWidth;trigger.classList.add('bump');}
    function openCart(){cartOverlay.classList.add('open');cartOverlay.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';renderCart();}
    function closeCart(){cartOverlay.classList.remove('open');cartOverlay.setAttribute('aria-hidden','true');document.body.style.overflow='';}
    cartOpenButtons.forEach(btn=>btn.addEventListener('click',openCart));
    cartOverlay.addEventListener('click',e=>{if(e.target.closest('[data-cart-close]'))closeCart();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart();});
    productGrid.addEventListener('click',e=>{const btn=e.target.closest('[data-add]');if(btn){addToCart(btn.dataset.add);btn.textContent='✓ Добавлено';setTimeout(()=>btn.textContent='＋ В заявку',1100);}});
    cartItems.addEventListener('click',e=>{const qty=e.target.closest('[data-qty]'),remove=e.target.closest('[data-remove]');if(qty){const id=qty.dataset.qty;cart[id].qty+=Number(qty.dataset.delta);if(cart[id].qty<=0)delete cart[id];renderCart();}if(remove){delete cart[remove.dataset.remove];renderCart();}});
    renderCart();

    function mailtoFallback(subject,body){const link='mailto:'+ORDER_EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);window.location.href=link;}
    async function sendPayload(payload,form,successNode,subject,body){
      try{
        const response=await fetch('send-mail.php',{method:'POST',body:payload instanceof FormData?payload:JSON.stringify(payload),headers:payload instanceof FormData?{}:{'Content-Type':'application/json'}});
        const result=await response.json();if(!response.ok||!result.success)throw new Error(result.message||'Не удалось отправить заявку.');
        successNode.textContent=result.message||'Заявка отправлена.';successNode.classList.remove('error');successNode.style.display='block';
        if(form)form.reset();return true;
      }catch(error){
        mailtoFallback(subject,body);
        successNode.textContent='Открываем почтовую программу с подготовленным письмом. Проверьте адрес получателя и нажмите «Отправить» в вашей почте.';successNode.classList.remove('error');successNode.style.display='block';return false;
      }
    }
    const cartForm=document.getElementById('cartForm');
    cartForm.addEventListener('submit',async e=>{
      e.preventDefault();const button=cartForm.querySelector('button[type="submit"]');button.disabled=true;button.textContent='Отправляем…';
      const fd=new FormData(cartForm);const items=Object.entries(cart).map(([id,item])=>{const p=PRODUCTS.find(x=>x.id===id);return p?{name:p.name,brand:p.brand,quantity:item.qty,url:p.url}:null;}).filter(Boolean);
      const data={type:'order',name:fd.get('name'),company:fd.get('company'),phone:fd.get('phone'),email:fd.get('email'),comment:fd.get('comment'),items};
      const lines=items.map(x=>`• ${x.name} — ${x.quantity} шт. (${x.brand})`).join('\n');
      const body=`Заявка с сайта ГК Газэксперт\n\nИмя: ${data.name}\nКомпания: ${data.company||'не указана'}\nТелефон: ${data.phone}\nE-mail: ${data.email}\nКомментарий: ${data.comment||'—'}\n\nСостав заявки:\n${lines}`;
      const note=document.getElementById('cartFormNote');note.textContent='';
      const ok=await sendPayload(data,cartForm,note,'Заявка на оборудование — ГК Газэксперт',body);
      if(ok){cart={};renderCart();note.textContent='Спасибо! Заявка принята. Мы свяжемся с вами для уточнения комплектации.';}
      button.disabled=false;button.innerHTML='Отправить заявку <span class="arrow">↗</span>';
    });

    // Contact form sends a lead to the same mail handler; mailto is used as a fallback for static preview.
    const leadForm=document.getElementById('leadForm');
    leadForm.addEventListener('submit',async event=>{event.preventDefault();const fd=new FormData(leadForm);const summary=`Заявка с сайта ГК Газэксперт\nИмя: ${fd.get('name')}\nТелефон: ${fd.get('phone')}\nНаправление: ${fd.get('service')}\nСообщение: ${fd.get('message')}`;
      const success=document.getElementById('formSuccess');success.textContent='';success.style.display='none';await sendPayload(fd,leadForm,success,'Заявка на проект — ГК Газэксперт',summary);
    });

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.faq-item');const opening=!item.classList.contains('open');document.querySelectorAll('.faq-item').forEach(el=>{el.classList.remove('open');el.querySelector('.faq-question').setAttribute('aria-expanded','false');});if(opening){item.classList.add('open');btn.setAttribute('aria-expanded','true');}}));

    // Photo lightbox
    const lightbox=document.getElementById('lightbox'),lightboxImage=document.getElementById('lightboxImage'),lightboxCaption=document.getElementById('lightboxCaption');
    function closeLightbox(){lightbox.classList.remove('open');document.body.style.overflow='';}
    document.querySelectorAll('.gallery-open').forEach(btn=>btn.addEventListener('click',()=>{lightboxImage.src=btn.dataset.src;lightboxCaption.textContent=btn.dataset.caption||'';lightbox.classList.add('open');document.body.style.overflow='hidden';}));
    document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
    lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

    // Demo form: validate and show honest prototype notice, no false submission
    document.getElementById('leadForm').addEventListener('submit',event=>{event.preventDefault();document.getElementById('formSuccess').style.display='block';document.getElementById('formSuccess').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest'});});


    // Interactive group-of-companies diagram. Company details are based on the supplied group profile image.
    const groupCompanies = {
      'ek-center': {
        index:'01 / 06', name:'ООО ЕК Центр Экспертиз',
        description:'Разработка проектов газоснабжения. Монтаж и сдача УКУГ в эксплуатацию. Обслуживание котельных и узлов учёта газа. Поверка, ремонт УКУГ и вспомогательного оборудования. Является официальным сервисным центром производителей: ООО «ТауГаз», НПП «Ирвис», ООО «Техномер». Совместно с уральским филиалом АСМС проводит обучение по программам повышения квалификации в области метрологии.',
        tags:['Проектирование газоснабжения','Монтаж и сдача УКУГ','Обслуживание','Поверка и ремонт','Обучение в области метрологии'],
        link:'#services', linkText:'Услуги и сервис'
      },
      'gazteplosnab': {
        index:'02 / 06', name:'ООО ГазТеплоСнаб',
        description:'Поставка ГРПШ, МКНР, БМК, котлов и горелок. Является дилером ООО «Техномер», ООО «Термогаз», ИСЦ «Автоматизация» и других производителей.',
        tags:['Поставка оборудования','ГРПШ','МКНР и БМК','Котлы и горелки','Дилерские поставки'],
        link:'#equipment', linkText:'Каталог оборудования'
      },
      'so-center': {
        index:'03 / 06', name:'ООО СО Центр Экспертиз',
        description:'Поставка газового измерительного оборудования, метрологическая экспертиза проектов, строительно-монтажные работы. Является дилером НПП «ИРВИС», ООО «ТАУГАЗ», оказывает услуги в области метрологии совместно с ФБУ «УРАЛТЕСТ».',
        tags:['Газоизмерительное оборудование','Метрологическая экспертиза','Строительно-монтажные работы','Метрологические услуги'],
        link:'#services', linkText:'Экспертиза и монтаж'
      },
      'isc-auto': {
        index:'04 / 06', name:'ООО ИСЦ «Автоматизация»',
        description:'Производитель БМК (блочно-модульных котельных), МКНР (модульных котлов наружного применения), ГРПШ (газораспределительных пунктов шкафных).',
        tags:['Собственное производство','БМК','МКНР','ГРПШ'],
        link:'#equipment', linkText:'Оборудование группы'
      },
      'teplobox': {
        index:'05 / 06', name:'ООО «ТЕПЛОБОКС»',
        description:'Производство конденсационных котлов «Галиев» и малогабаритных тепловых установок.',
        tags:['Производство','Котлы «Галиев»','Малогабаритные тепловые установки'],
        link:'#equipment', linkText:'Котельное оборудование'
      },
      'sk-orenteks': {
        index:'06 / 06', name:'ООО СК-Орентекс',
        description:'Строительство наружного газопровода и подготовка исполнительно-технической документации.',
        tags:['Строительство газопроводов','Наружные сети','Исполнительно-техническая документация'],
        link:'#services', linkText:'Монтажные направления'
      }
    };
    const groupNodes = [...document.querySelectorAll('.group-node[data-company]')];
    const groupPanel = document.getElementById('groupCompanyPanel');
    if(groupNodes.length && groupPanel){
      const detailIndex = document.getElementById('groupDetailIndex');
      const detailTitle = document.getElementById('groupDetailTitle');
      const detailText = document.getElementById('groupDetailText');
      const detailTags = document.getElementById('groupDetailTags');
      const detailLink = document.getElementById('groupDetailLink');
      let groupSwitchTimer;
      function selectGroupCompany(node){
        const info = groupCompanies[node.dataset.company];
        if(!info) return;
        groupNodes.forEach(item=>{
          const active=item===node;
          item.classList.toggle('is-active',active);
          item.setAttribute('aria-selected',String(active));
          item.tabIndex=active?0:-1;
        });
        groupPanel.classList.add('is-changing');
        clearTimeout(groupSwitchTimer);
        groupSwitchTimer=setTimeout(()=>{
          detailIndex.textContent=info.index;
          detailTitle.textContent=info.name;
          detailText.textContent=info.description;
          detailTags.innerHTML=info.tags.map(tag=>`<span>${tag}</span>`).join('');
          detailLink.href=info.link;
          detailLink.querySelector('span').textContent='↗';
          detailLink.firstChild.textContent=info.linkText+' ';
          groupPanel.classList.remove('is-changing');
        },140);
      }
      groupNodes.forEach((node,index)=>{
        node.tabIndex=index===0?0:-1;
        node.addEventListener('click',()=>selectGroupCompany(node));
        node.addEventListener('keydown',event=>{
          if(event.key!=='ArrowRight'&&event.key!=='ArrowLeft'&&event.key!=='ArrowDown'&&event.key!=='ArrowUp') return;
          event.preventDefault();
          const direction=(event.key==='ArrowRight'||event.key==='ArrowDown')?1:-1;
          const next=(index+direction+groupNodes.length)%groupNodes.length;
          groupNodes[next].focus();
          selectGroupCompany(groupNodes[next]);
        });
      });
    }

  