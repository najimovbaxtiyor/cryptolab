// UI-only graphics. The hero image is an original raster asset; the orbits are live CSS.
const paths={
 shield:'<path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6z"/><rect x="9" y="11" width="6" height="6" rx="1.2"/><path d="M10 11V9a2 2 0 0 1 4 0v2"/>',
 home:'<path d="m3 11 9-8 9 8M5 10v11h5v-7h4v7h5V10"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 book:'<path d="M12 6C9 3 5 3 3 4v15c4-1 6 0 9 2 3-2 5-3 9-2V4c-2-1-6-1-9 2v15M6 8l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 chart:'<path d="M3 21h18M5 17V9h3v8zm6 0V3h3v14zm6 0v-6h3v6z"/>',
 math:'<path d="M19 4H5l8 8-8 8h14M19 4v3m0 13v-3"/>',
 steps:'<path d="M3 19h5v-5h5V9h5V4h3M3 11l3-3 3 3M6 8v7"/>',
 cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6M22 9v7"/>',
 progress:'<circle cx="12" cy="12" r="9"/><path d="M12 3v9l6 6M3 12h9"/>',
 history:'<path d="M3 12a9 9 0 1 1 3 7M3 5v7h7M12 7v5l4 2"/>',
 settings:'<path d="m10 3-.6 2.4-2 .9L5 5l-2 3 1.8 1.8-.1 2.3L3 14l2 3 2.4-1.1 2 .9.6 2.2h4l.6-2.2 2-.9L19 17l2-3-1.7-1.9-.1-2.3L21 8l-2-3-2.4 1.3-2-.9L14 3z"/><circle cx="12" cy="11" r="3"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
 bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
 scale:'<path d="M12 3v18M6 21h12M3 7h18M6 7l-4 8h8zM18 7l-4 8h8z"/>',
 play:'<path d="m7 4 14 8-14 8z" fill="currentColor" stroke="none"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11z"/>',
 pause:'<path d="M9 5v14m6-14v14" stroke-width="3"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'
};
export const icon=(name,cls='')=>'<svg class="ui-icon '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.info)+'</svg>';
export const pageIcons={dashboard:'home',lab:'lock',library:'book',analysis:'search',compare:'chart',math:'math',lessons:'steps',quiz:'cap',progress:'progress',history:'history',settings:'settings',about:'info'};
export const themeIcon=()=>'<span class="sun-icon">'+icon('sun')+'</span><span class="moon-icon">'+icon('moon')+'</span>';
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const wheel=()=>'<div class="cipher-wheel" aria-hidden="true"><div class="wheel-inner"></div>'+[...letters].map((c,i)=>{let angle=i*360/26;return '<span class="wheel-letter outside" style="--a:'+angle+'deg">'+c+'</span><span class="wheel-letter inside" style="--a:'+angle+'deg">'+letters[(i+3)%26]+'</span>'}).join('')+'<div class="wheel-hub">3</div></div>';
export function sideAbout({T}){return '<div class="side-about"><h3>'+icon('info')+' '+escape(T('Loyiha haqida','О проекте','About project'))+'</h3><p>'+escape(T('Kriptografiyani o‘rganish va amalda sinash uchun interaktiv laboratoriya.','Интерактивная лаборатория для изучения криптографии.','An interactive laboratory for learning and practicing cryptography.'))+'</p><button class="version-link" data-go="about"><span class="live-dot"></span> CryptoLab 2.1 '+icon('arrow')+'</button></div>'}
export function dashboardView({T,total,classical,modern,math,lessons,attempts,done,correct,motion}){
 const copy=(u,r,e)=>escape(T(u,r,e));
 const feature=[
 ['lab','shield',classical+' '+T('ta klassik shifr','классических шифров','classical ciphers'),T('Shifrlash va deshifrlash','Шифрование и расшифровка','Encrypt and decrypt')],
 ['math','bolt',math+' '+T('ta matematik vosita','инструментов','math tools'),T('RSA, ECC va hisoblashlar','RSA, ECC и вычисления','RSA, ECC and calculations')],
 ['analysis','chart',T('Kriptotahlil','Криптоанализ','Cryptanalysis'),T('Kalit va chastota tahlili','Анализ ключей и частот','Keys and frequencies')],
 ['compare','scale',T('Taqqoslash va tahlil','Сравнение и анализ','Compare & analyze'),T('Shifrlarning xususiyatlari','Свойства шифров','Cipher properties')],
 ['quiz','cap',T('Bilim va amaliyot','Знания и практика','Learn & practice'),T('Darslar, testlar va natijalar','Уроки и тесты','Lessons, quizzes and progress')]
 ];
 return `<div class="dashboard-layout">
 <section class="hero cyber-frame">
  <div class="hero-media" aria-hidden="true"><img class="hero-image" src="assets/cyber-shield.webp" width="1500" height="844" alt="" fetchpriority="high"><div class="orbit-area"><div class="orbit-ring orbit-one"><i></i></div><div class="orbit-ring orbit-two"><i></i></div><div class="orbit-ring orbit-three"><i></i></div></div></div>
  <div class="hero-shade"></div><div class="hero-lines"></div>
  <div class="hero-copy"><span class="hero-tag">${icon('shield')}${copy('Kriptografiya laboratoriyasi','Лаборатория криптографии','Cryptography laboratory')}</span><h2 class="hero-title">Crypto<span>Lab</span></h2>
  <h3>${copy('Kriptografiya olamini kashf eting!','Откройте мир криптографии!','Explore the world of cryptography!')}</h3>
  <p>${copy('Klassik va zamonaviy shifrlash, matematik vositalar va kriptotahlil — bitta interaktiv laboratoriyada.','Классическое и современное шифрование, математика и криптоанализ — в одной лаборатории.','Classical and modern ciphers, mathematical tools and cryptanalysis — in one interactive lab.')}</p>
  <div class="actions hero-actions"><button class="primary" data-go="lab">${icon('play')} ${copy('Boshlash','Начать','Get started')}</button><button class="outline-action" data-go="library">${icon('info')} ${copy('Batafsil','Подробнее','Explore algorithms')}</button></div></div>
  <button id="motionToggle" class="motion-toggle" aria-pressed="${!motion}" aria-label="${copy(motion?'Animatsiyani to‘xtatish':'Animatsiyani yoqish',motion?'Остановить анимацию':'Включить анимацию',motion?'Pause animation':'Play animation')}" title="${copy(motion?'Animatsiyani to‘xtatish':'Animatsiyani yoqish',motion?'Остановить анимацию':'Включить анимацию',motion?'Pause animation':'Play animation')}">${icon(motion?'pause':'play')}</button>
 </section>
 <div class="feature-grid">${feature.map(([id,ic,title,sub],i)=>`<button class="feature-card ${i%2?'lime':''}" data-go="${id}">${icon(ic)}<strong>${escape(title)}</strong><small>${escape(sub)}</small><span class="feature-arrow">${icon('arrow')}</span></button>`).join('')}</div>
 <div class="dashboard-bottom">
 <section class="dashboard-panel stats-panel"><h3>${icon('chart')} ${copy('Loyiha statistikasi','Статистика проекта','Project statistics')}</h3><div class="metric-grid">
 ${[[total,'shield',T('Jami modul','Всего модулей','Total modules'),'library'],[modern,'lock',T('Zamonaviy modul','Современных модулей','Modern modules'),'lab'],[attempts,'history',T('Tarixdagi amallar','Операций в истории','Recorded operations'),'history']].map(([n,ic,t,id])=>`<button class="metric" data-go="${id}">${icon(ic)}<b>${n}</b><small>${escape(t)}</small></button>`).join('')}
 </div><button class="stats-progress" data-go="progress"><span>${copy('O‘quv jarayoni','Прогресс обучения','Learning progress')} <strong>${done}/${lessons}</strong></span><span class="progress-track"><i style="width:${Math.min(100,done/lessons*100)}%"></i></span></button></section>
 <section class="dashboard-panel theory-panel"><div><h3>${icon('info')} ${copy('Klassik shifrlar haqida','О классических шифрах','About classical ciphers')}</h3><p>${copy('Sezar, Atbash, Vijiner va boshqa usullar orqali kalit, alifbo va matematik formulalarni amalda o‘rganing.','Изучите ключи, алфавиты и формулы на примерах Цезаря, Атбаша и Виженера.','Explore keys, alphabets and mathematical formulas with Caesar, Atbash and Vigenère.')}</p><button class="outline-action green-outline" data-go="lessons">${copy('Batafsil o‘qish','Изучить подробнее','Start learning')} ${icon('arrow')}</button></div>${wheel()}</section>
 </div></div>`;
}
