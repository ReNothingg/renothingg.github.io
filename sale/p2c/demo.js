(() => {
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const theme = $('#theme');
  function labelTheme() {
    const dark = root.dataset.theme === 'dark';
    theme.title = 'Включить ' + (dark ? 'светлую' : 'тёмную') + ' тему';
    theme.setAttribute('aria-label',theme.title);
    $('meta[name="theme-color"]').content = dark ? '#0b1821' : '#f8fffe';
  }
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    labelTheme();
    try { localStorage.setItem('paytalon-theme',root.dataset.theme); } catch {}
  };
  labelTheme();

  const menu = $('#menu'), nav = $('#nav');
  function showMenu(open) {
    menu.setAttribute('aria-expanded',String(open));
    nav.classList.toggle('open',open);
  }
  document.addEventListener('click',event=>showMenu(menu.contains(event.target) && !nav.classList.contains('open')));
  document.addEventListener('keydown',event=>{
    if(event.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });

  const pricing = $('.pricing');
  function updatePrice() {
    const selected = [...pricing.querySelectorAll(':checked')];
    const total = selected.reduce((sum, option)=>sum+Number(option.value),200);
    $('output').value = total + ' $';
    const extras = selected.length ? ' Дополнения — ' + selected.map(input=>input.name).join(', ') + '.' : '';
    const draft = 'Здравствуйте! Хочу купить PayTalon P2C.' + extras + ' Итого ' + total + ' $. Как оформить заказ?';
    $('#purchase').href = 'https://t.me/jaims?text=' + encodeURIComponent(draft);
  }
  pricing.onchange = updatePrice;
  window.addEventListener('pageshow',updatePrice);
  updatePrice();

  const demo = $('#demo'), frame = $('.demo-frame'), modal = $('dialog'), expand = $('#expand-demo');
  function labelExpand() {
    expand.title = modal.open ? 'Свернуть демо' : 'Развернуть демо';
    expand.setAttribute('aria-label',expand.title);
    expand.querySelector('use').setAttribute('href',modal.open ? '#close' : '#expand');
  }
  expand.onclick = () => {
    if(modal.open) return modal.close();
    demo.style.minHeight = demo.offsetHeight + 'px';
    modal.append(frame);
    modal.showModal();
    labelExpand();
    expand.focus();
  };
  modal.onclose = () => {
    demo.prepend(frame);
    demo.style.minHeight = '';
    labelExpand();
    expand.focus({preventScroll:true});
  };
  modal.onclick = event=>{ if(event.target === modal) modal.close(); };

  // Entirely fictional, in-memory examples. No payment links or payment data.
  const merchants = ['Маркет','Кофейня','Магазин','Сервис'];
  const offers = [12500,8500,24000,17500,7300,31600,5400];
  const rub = amount => amount.toLocaleString('ru-RU',{useGrouping:'always'}) + ' ₽';
  const clock = seconds => new Date(Date.now()-seconds*1000).toLocaleTimeString('ru-RU');
  const panel = $('#panel'), order = $('#order'), status = $('#status'), toggle = $('#toggle');
  let state, tab, timer, toastTimer;
  function reset() {
    clearTimeout(timer);
    state = {
      running:true, cursor:0, accounts:[
        {enabled:true,low:5000,high:20000},
        {enabled:true,low:7000,high:35000}
      ],
      blocked:[], budget:300000, amount:184500, seen:328, taken:24, confirmed:23,
      active:{amount:12500,account:1,merchant:merchants[0]},
      events:[
        [clock(0),'Взята заявка на 12 500 ₽ · Аккаунт 1',''],
        [clock(41),'Подтверждена оплата на 8 500 ₽',''],
        [clock(60),'Взята заявка на 8 500 ₽ · Аккаунт 2',''],
        [clock(78),'Ловля запущена на двух аккаунтах','info']
      ]
    };
    selectTab('overview');
    renderOrder();
  }
  function notify(message) {
    clearTimeout(toastTimer);
    const toast = $('.notice');
    toast.textContent = message;
    toastTimer = setTimeout(()=>toast.textContent='',2600);
  }
  function log(message,tone='') {
    state.events.unshift([clock(0),message,tone]);
    state.events.length = 4;
    if(tab==='overview') renderPanel();
    if(tab==='budget') {
      // Preserve the draft total while the next example arrives.
      $('#spent').textContent=rub(state.amount);
      $('#remaining').textContent=rub(state.budget-state.amount);
      panel.querySelector('input').min=Math.max(state.amount,1);
    }
  }

  // A decorative pixel mosaic, deliberately not a scannable QR.
  function mosaic(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.scale(4,4);
    ctx.fillStyle = '#142322';
    let seed = state.cursor + 301;
    for(let i=0;i<29;i++) for(let j=0;j<29;j++) {
      seed = seed*16807%2147483647;
      if(seed%2 && (i<9 || i>19 || j<9 || j>19)) ctx.fillRect(i,j,1,1);
    }
    for(const [x,y] of [[0,0],[22,0],[0,22]]) {
      ctx.clearRect(x-1,y-1,9,9);
      ctx.fillRect(x,y,7,7);
      ctx.clearRect(x+1,y+1,5,5);
      ctx.fillRect(x+2,y+2,3,3);
    }
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage($('.wordmark img'),10,10,9,9);
  }
  function reveal(element) {
    element.classList.remove('fresh');
    void element.offsetWidth;
    element.classList.add('fresh');
  }
  function renderOrder() {
    const {running,active} = state;
    toggle.textContent = running ? 'Остановить' : 'Запустить';
    status.textContent = running ? 'Ловля активна' : 'На паузе';
    status.classList.toggle('paused',!running);
    if(active) {
      $('#bubble').textContent = rub(active.amount);
      order.innerHTML = `
        <canvas aria-label="Декоративный QR-код без платёжных данных" role="img" class="qr" width="116" height="116"></canvas>
        <div><div class="amount">${rub(active.amount)}</div>
          <div class="hint">${active.merchant} · Аккаунт ${active.account}</div></div>
        <div class="order-actions">
          <button class="action fill" data-action="confirm">Подтвердить</button>
          <button class="action cancel" data-action="cancel">Отменить</button>
        </div>`;
      const canvas = $('.qr'), cat = $('.wordmark img');
      if(cat.complete && cat.naturalWidth) mosaic(canvas);
      else cat.addEventListener('load',()=>mosaic(canvas),{once:true});
    } else {
      order.innerHTML = `<div class="empty"><img alt="" src="cat.svg">
        <h3>${running?'Ищу заявку…':'Ловля остановлена'}</h3>
        <p class="hint">${running?'Подбираю сумму по вашим правилам.':'Запустите ловлю, чтобы получить заявку.'}</p>
        ${running?'<button class="action" data-action="next">Поймать сейчас</button>':''}</div>`;
    }
    reveal(order);
  }
  function pause(reason) {
    clearTimeout(timer);
    state.running=false;
    renderOrder();
    log(reason,'warn');
    notify(reason);
  }
  function next() {
    clearTimeout(timer);
    if(!state.running || state.active) return;
    const available = state.budget - state.amount;
    const allowed = merchants.filter(m=>!state.blocked.includes(m));
    if(!allowed.length) return pause('Все мерчанты исключены. Измените исключения.');
    if(!state.accounts.some(a=>a.enabled)) return pause('Включите хотя бы один аккаунт.');
    if(!state.accounts.some(a=>a.enabled && a.low<=available)) return pause('Недостаточно бюджета для следующей заявки.');
    const n = ++state.cursor;
    const accounts = state.accounts;
    const first = n%accounts.length;
    const account = accounts[first].enabled && accounts[first].low<=available ? first : 1-first;
    const {low,high}=accounts[account];
    const amount = Math.min(high,available,Math.max(low,offers[n%offers.length]));
    state.active={amount,account:account+1,merchant:allowed[n%allowed.length]};
    state.amount+=amount;
    state.taken++;
    state.seen++;
    log('Взята заявка на '+rub(amount)+' · Аккаунт '+(account+1));
    renderOrder();
  }
  toggle.onclick = () => {
    if(state.running) return pause('Ловля остановлена');
    state.running=true;
    log('Ловля запущена','info');
    renderOrder();
    next();
  };
  order.onclick = event => {
    const {action} = event.target.dataset;
    if(action==='next') return next();
    if(!action || !state.active) return;
    const confirmed=action==='confirm', amount=state.active.amount;
    if(confirmed) state.confirmed++;
    else state.amount-=amount;
    state.active=null;
    const text = (confirmed?'Оплата подтверждена':'Заявка отменена')+' · '+rub(amount);
    log(text,confirmed?'':'warn');
    notify('Демо · '+text);
    renderOrder();
    if(state.running) timer=setTimeout(next,1800);
  };

  function selectTab(name) {
    tab=name;
    document.querySelectorAll('[data-tab]').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.tab===tab));
    });
    renderPanel();
    reveal(panel);
  }
  $('.tabs').onclick = event=>{
    if(event.target.dataset.tab) selectTab(event.target.dataset.tab);
  };

  const traces=[
    '0,23 9,20 18,21 26,15 32,17 45,10 55,15 62,14 69,9 76,11 91,3 100,4',
    '0,21 8,15 16,18 26,12 32,17 40,13 47,14 54,6 62,10 72,5 79,11 87,7 94,8 100,3',
    '0,21 12,22 20,14 29,16 37,9 49,13 58,11 68,16 74,12 81,14 92,5 100,6',
    '0,22 11,18 20,21 30,16 40,17 52,8 63,12 71,8 80,11 90,3 100,5'
  ];
  function overview() {
    const values=[['Взято на сумму',rub(state.amount)],['Найдено заявок',state.seen],['Взято',state.taken],['Подтверждено',state.confirmed]];
    return `<h3>Сегодня</h3>
      <div class="kpis">${values.map(([label,value],i)=>`
        <div class="kpi">${label}<b>${value}</b>
          <svg viewBox="0 0 100 28" aria-hidden="true" preserveAspectRatio="none">
            <polyline vector-effect="non-scaling-stroke" points="${traces[i]}"/>
          </svg>
        </div>`).join('')}</div>
      <h3>Лента событий</h3><ul class="feed">
        ${state.events.map(([time,text,tone])=>`<li><time>${time}</time><i class="${tone}"></i><span>${text}</span></li>`).join('')}
      </ul>`;
  }
  function renderPanel() {
    const preferences = '<p class="hint">Изменения действуют со следующей заявки.</p>';
    switch(tab) {
      case 'overview':
        panel.innerHTML=overview();
        break;
      case 'accounts':
        panel.innerHTML='<h3>Аккаунты</h3>'+state.accounts.map(({enabled,low,high},i)=>`
          <label class="row"><span>Аккаунт ${i+1}<small>${rub(low)} — ${rub(high)}</small></span>
          <input type="checkbox" data-account="${i}" ${enabled?'checked':''}></label>`).join('')+preferences;
        break;
      case 'exclude':
        panel.innerHTML='<h3>Исключить из ловли</h3>'+merchants.map((name,i)=>`
          <label class="row">${name}<input type="checkbox" data-exclude="${i}" ${state.blocked.includes(name)?'checked':''}></label>`).join('')+preferences;
        break;
      case 'limits':
        panel.innerHTML='<h3>Суммы заявок</h3>'+preferences+`
          <form class="settings">${state.accounts.map(({low,high},i)=>`
          <div class="row">Аккаунт ${i+1}<div class="ranges">
            <label>От, ₽<input type="number" name="min${i}" min="1" max="1000000" required value="${low}"></label>
            <label>До, ₽<input type="number" name="max${i}" min="1" max="1000000" required value="${high}"></label>
          </div></div>`).join('')}
          <button class="action fill">Сохранить суммы</button></form>`;
        break;
      case 'budget':
        panel.innerHTML=`<h3>Бюджет сбора</h3>
          <p class="hint">При отмене заявки её сумма возвращается в бюджет.</p>
          <form class="settings">
            <label class="row">Всего, ₽<input type="number" min="${Math.max(state.amount,1)}" max="1000000" name="budget" value="${state.budget}" required></label>
            <div class="row">Взято на сумму <span id="spent">${rub(state.amount)}</span></div>
            <div class="row">Осталось <span id="remaining">${rub(state.budget-state.amount)}</span></div>
            <button class="action fill">Сохранить бюджет</button>
          </form>`;
        break;
      case 'disputes':
        panel.innerHTML='<h3>Открытые споры</h3><div class="row"><span>Аккаунт 1 · Сервис<small>Ожидает рассмотрения</small></span>6 500 ₽</div><p class="hint">Пример спорной заявки. В демо нет связи с CryptoBot.</p>';
    }
  }
  panel.onchange = event=>{
    const input=event.target;
    if(input.hasAttribute('data-account')) {
      const i=Number(input.dataset.account);
      state.accounts[i].enabled=input.checked;
      log('Аккаунт '+(i+1)+(input.checked?' включён':' отключён'),'info');
      if(!state.accounts.some(a=>a.enabled)) return pause('Все аккаунты отключены');
    } else if(input.hasAttribute('data-exclude')) {
      const merchant=merchants[input.dataset.exclude];
      state.blocked=state.blocked.filter(m=>m!==merchant);
      if(input.checked) state.blocked.push(merchant);
      log(merchant+(input.checked?' исключён из ловли':' возвращён в ловлю'),'info');
      if(state.blocked.length===merchants.length) return pause('Все мерчанты исключены');
    } else return;
    notify('Настройки демо сохранены');
  };
  panel.onsubmit = event=>{
    event.preventDefault();
    const data=new FormData(event.target);
    if(tab==='limits') {
      const changed=state.accounts.map((account,i)=>({...account,low:Number(data.get('min'+i)),high:Number(data.get('max'+i))}));
      if(changed.some(a=>a.low>a.high)) return notify('Минимальная сумма больше максимальной');
      state.accounts=changed;
    } else {
      const budget=Number(data.get('budget'));
      if(budget<state.amount) return notify('Уже взято на сумму '+rub(state.amount));
      state.budget=budget;
      renderPanel();
    }
    const message = tab==='limits'?'Суммы сохранены':'Бюджет сохранён';
    log(message,'info');
    notify(message);
  };
  $('#reset-demo').onclick = ()=>{reset(); notify('Демо сброшено');};
  reset();
  $('.dashboard').hidden=false;
})();
