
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

    const ORDER_EMAIL = 'Gazts-96@yandex.ru'; // Адрес из материалов каталога-поставщика; подтвердить перед публикацией.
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

  