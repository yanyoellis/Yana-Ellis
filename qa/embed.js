(() => {
  const script=document.currentScript;
  const id=script.dataset.qaCase || new URLSearchParams(location.search).get('id');
  if(!id || !/^[a-z0-9-]+$/.test(id)) return;
  const labels={
    en:['QA & Testing','View QA report','Read-only functional, responsive, accessibility, SEO and network checks.','Checks','Confirmed','Last run','Design review'],
    uk:['QA та тестування','Переглянути QA-звіт','Функціональність, адаптивність, доступність, SEO та мережа без зміни даних.','Перевірки','Підтверджено','Останній запуск','Перевірка дизайну'],
    pl:['QA i testowanie','Otwórz raport QA','Testy funkcjonalności, responsywności, dostępności, SEO i sieci w trybie odczytu.','Kontrole','Potwierdzone','Ostatni przebieg','Przegląd projektu'],
    ru:['QA и тестирование','Открыть QA-отчёт','Функциональность, адаптивность, доступность, SEO и сеть без изменения данных.','Проверки','Подтверждено','Последний запуск','Проверка дизайна'],
    de:['QA und Tests','QA-Bericht öffnen','Funktionalität, Responsivität, Barrierefreiheit, SEO und Netzwerk im Lesezugriff.','Prüfungen','Bestätigt','Letzter Lauf','Designprüfung']
  };
  const base=new URL('.',script.src);
  const box=document.createElement('aside');
  box.className='qa-case-block';
  const style=document.createElement('link');style.rel='stylesheet';style.href=new URL('embed.css?v=20261227-qa-inline',base).href;document.head.append(style);
  function render(){
    const lang=localStorage.getItem('yana-ellis-language') || document.documentElement.lang || 'en';
    const [title,link,desc,checks,confirmed,date,design]=labels[lang] || labels.en;
    box.innerHTML='';
    const h=document.createElement('h2');h.textContent=title;
    const p=document.createElement('p');p.textContent=desc;
    const a=document.createElement('a');a.href=new URL(id+'/index.html?lang='+encodeURIComponent(lang),base).href;a.textContent=link+' ↗';
    box.append(h,p);
    const c=window.QA_DATA?.find(x=>x.id===id);
    if(c){
      const total=c.products.reduce((n,p)=>n+p.checks.length,0);
      const bugs=c.products.reduce((n,p)=>n+p.findings.filter(f=>f.verified).length,0);
      const detail=document.createElement('p');
      const statuses={en:{Passed:'Passed',Failed:'Failed',Warning:'Warning'},uk:{Passed:'Пройдено',Failed:'Помилка',Warning:'Попередження'},pl:{Passed:'Zaliczono',Failed:'Niepowodzenie',Warning:'Ostrzeżenie'},ru:{Passed:'Пройдено',Failed:'Ошибка',Warning:'Предупреждение'},de:{Passed:'Bestanden',Failed:'Fehlgeschlagen',Warning:'Warnung'}};
      const state=c.products.map(p=>(statuses[lang]||statuses.en)[p.status]||p.status).join(', ');
      detail.textContent=c.products.length ? checks+' · '+total+'   /   '+confirmed+' · '+bugs+'   /   '+date+' · '+c.products[0].date+'   /   '+state : design;
      box.append(detail);
    }
    box.append(a);
  }
  const inlineLabels={en:'View QA analysis',uk:'Переглянути QA-аналіз',pl:'Zobacz analizę QA',ru:'Посмотреть QA-анализ',de:'QA-Analyse ansehen'};
  function syncInline(){
    const selectors={
      aeternum:'a[data-i18n="nav.live"]',
      noir:'a[data-i18n="cta.live"]',
      'lvl-home':'.case-footer__links a[href="index.html"]'
    };
    if(!selectors[id])return;
    const lang=document.documentElement.lang||'en';
    document.querySelectorAll(selectors[id]).forEach(live=>{
      let qa=live.nextElementSibling;
      if(!qa?.classList.contains('qa-inline-link')){
        qa=document.createElement('a');
        qa.className=live.className+' qa-inline-link';
        live.insertAdjacentElement('afterend',qa);
      }
      const text=inlineLabels[lang]||inlineLabels.en;
      if(qa.textContent!==text)qa.textContent=text;
      qa.href=new URL(id+'/index.html?lang='+encodeURIComponent(lang),base).href;
    });
  }
  function mount(){
    const shell=document.querySelector('.case-shell') || document.querySelector('.ux-folder');
    if(shell) shell.append(box);
    else document.body.append(box);
    render();
    syncInline();
    if(['aeternum','noir','lvl-home'].includes(id)){
      document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setTimeout(syncInline,0)));
      const footer=document.getElementById('case-footer');
      if(footer)new MutationObserver(syncInline).observe(footer,{childList:true,subtree:true});
    }
    if(!window.QA_DATA){
      const data=document.createElement('script');data.src=new URL('data.js',base).href;data.onload=render;document.head.append(data);
    }
    document.querySelectorAll('[data-case-lang]').forEach(b=>b.addEventListener('click',()=>setTimeout(render,0)));
    window.addEventListener('storage',render);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
