'use strict';

const copy = {
  en: {
    title: 'Logo studies', guide: 'Brand guide', skip: 'Skip to collection',
    introduction: 'Eighteen ways to draw H2O. Water, sound and letterforms, explored in three families.',
    all: 'All', W: 'Wordmarks', S: 'Symbols', C: 'Combinations', word: 'Wordmark', symbol: 'Symbol', combination: 'Combination',
    mono: 'Monochrome', size: 'At a small size', download: 'Download SVG', close: 'Close', top: 'Back to collection ↑', types: 'Logo type',
  },
  ko: {
    title: '로고 스터디', guide: '브랜드 가이드', skip: '시안 목록으로',
    introduction: '물의 표면, 소리의 파동, 글자의 획에서 출발해 H2O의 얼굴을 열여덟 가지로 그렸습니다.',
    all: '전체', W: '워드마크', S: '심볼', C: '조합형', word: '워드마크', symbol: '심볼', combination: '조합형',
    mono: '흑백 보기', size: '작은 크기에서 보기', download: 'SVG 다운로드', close: '닫기', top: '시안 목록으로 ↑', types: '로고 유형',
  },
  fr: {
    title: 'Études de logo', guide: 'Guide de marque', skip: 'Aller aux propositions',
    introduction: 'Dix-huit façons de dessiner H2O. L’eau, le son et les lettres se déclinent en trois familles.',
    all: 'Tout', W: 'Logotypes', S: 'Symboles', C: 'Assemblages', word: 'Logotype', symbol: 'Symbole', combination: 'Assemblage',
    mono: 'Monochrome', size: 'En petit format', download: 'Télécharger le SVG', close: 'Fermer', top: 'Retour aux propositions ↑', types: 'Type de logo',
  },
};

// Each specimen has its own drawing and two spot colours, like a printer’s proof.
const studies = [
  { id:'maree', name:'Marée', code:'W.01', stock:'#f2e8d2', ink:'#382518',
    en:'Fine serifs open into a broad O. Its weight settles to one side, like ink pooling on a page.',
    ko:'가는 세리프 옆에 넓은 O를 놓았습니다. O의 한쪽에 모인 획의 무게가 종이에 고인 잉크를 닮았습니다.',
    fr:'De fins empattements côtoient un O ample. Le trait s’épaissit d’un côté, comme une goutte d’encre sur le papier.' },
  { id:'echo-shell', name:'Echo Shell', code:'S.01', stock:'#283d87', ink:'#e1eff4',
    en:'One open line winds into a shell. Follow it inward and the space between turns becomes an ear.',
    ko:'한 줄을 안쪽으로 감아 조개를 그렸습니다. 선을 따라가면 그 사이의 여백에서 귀의 굴곡이 보입니다.',
    fr:'Une ligne ouverte s’enroule en coquillage. Dans le vide entre les tours se dessine le creux de l’oreille.' },
  { id:'portico', name:'Portico', code:'C.01', stock:'#e3ac94', ink:'#482921',
    en:'Two waterlines sit inside a bathhouse arch. The narrow letters beside it take their proportions from the doorway.',
    ko:'목욕탕의 아치 안에 물결 두 줄을 새겼습니다. 옆에 놓인 글자도 출입구처럼 폭이 좁고 높습니다.',
    fr:'Deux lignes d’eau traversent une arche de bains. Les lettres étroites reprennent les proportions de la porte.' },
  { id:'phase-field', name:'Phase Field', code:'S.06', stock:'#d5ded0', ink:'#21473b',
    en:'Parallel lines rise and fall inside a disc. Their changing intervals let a flat surface appear to vibrate.',
    ko:'원 안의 평행선이 한 번씩 솟았다 가라앉습니다. 선 사이의 간격이 달라지면서 평평한 원판에 진동이 생깁니다.',
    fr:'Des lignes parallèles se soulèvent puis retombent dans un disque. Leurs intervalles changeants font vibrer la surface.' },
  { id:'sluice', name:'Sluice', code:'W.02', stock:'#e5e76e', ink:'#252d24',
    en:'Wide beams and clipped corners give H2O the weight of a sluice gate. The small 2 has the same bevel as the O.',
    ko:'폭이 넓은 획과 잘라낸 모서리로 수문처럼 묵직한 글자를 그렸습니다. 작은 2와 O에 같은 빗각을 썼습니다.',
    fr:'Des traverses larges et des angles biseautés donnent aux lettres le poids d’une écluse. Le 2 et le O partagent le même biseau.' },
  { id:'meniscus', name:'Meniscus', code:'S.03', stock:'#502d3a', ink:'#f5c8b6',
    en:'A single wavy cut divides a falling drop. The lower half becomes a bowl holding the water above it.',
    ko:'떨어지는 방울을 물결 한 줄로 갈랐습니다. 아래쪽은 윗물을 받치는 작은 그릇이 됩니다.',
    fr:'Une découpe ondulée traverse une goutte. Sa moitié inférieure devient un bol qui recueille l’eau.' },
  { id:'filament', name:'Filament', code:'W.03', stock:'#d8e8ef', ink:'#1c4054',
    en:'A loose monoline traces the formula. The low 2 rises into the O, and the last stroke leaves the loop open.',
    ko:'느슨한 필기체로 화학식을 이었습니다. 낮게 내려온 2가 O로 올라가고, 마지막 획은 고리 밖으로 빠져나옵니다.',
    fr:'Un trait souple dessine la formule. Le petit 2 remonte vers le O, dont la boucle s’ouvre sur un dernier geste.' },
  { id:'sound-club', name:'Sound Club', code:'C.02', stock:'#ac432c', ink:'#fff0ce',
    en:'A record-label seal puts H2O between two short sound waves. The circular lettering follows the edge of the disc.',
    ko:'음반 라벨처럼 둥근 인장 안에 H2O와 두 줄의 음파를 넣었습니다. 바깥 글자는 원판의 가장자리를 따라갑니다.',
    fr:'H2O se glisse entre deux ondes sur un macaron de disque. L’inscription circulaire en suit le bord.' },
  { id:'bellows', name:'Bellows', code:'S.02', stock:'#e7dff2', ink:'#46305c',
    en:'Three pleated ribbons repeat the rise and fall of a bellows. The flat ends keep the silhouette crisp.',
    ko:'풀무가 접혔다 펴지는 모습을 세 겹의 리본으로 그렸습니다. 양 끝을 수직으로 잘라 외곽을 또렷하게 잡았습니다.',
    fr:'Trois rubans plissés reprennent le mouvement d’un soufflet. Les extrémités coupées net dessinent une silhouette franche.' },
  { id:'hush', name:'Hush', code:'S.04', stock:'#34382e', ink:'#e9ecce',
    en:'An H is split into two uprights. A diagonal stroke folds from one to the other, leaving a narrow passage for air.',
    ko:'H를 두 기둥으로 나누고 사선 획을 접어 건넸습니다. 획 사이로 공기가 지나는 좁은 틈이 남습니다.',
    fr:'Le H se partage en deux montants. Un trait oblique passe de l’un à l’autre en laissant une fente pour l’air.' },
  { id:'float', name:'Float', code:'W.04', stock:'#f0c4ce', ink:'#642e4c',
    en:'The H swells at its ends and pinches at the middle. An uneven O and a soft little 2 give the letters their buoyancy.',
    ko:'H의 양 끝을 부풀리고 가운데를 살짝 눌렀습니다. 비대칭 O와 말랑한 2가 물에 뜬 튜브처럼 어울립니다.',
    fr:'Les extrémités du H gonflent, sa taille se resserre. Le O irrégulier et le petit 2 arrondi donnent aux lettres leur flottabilité.' },
  { id:'valence', name:'Valence', code:'S.05', stock:'#b4d8d3', ink:'#184e4b',
    en:'Three soft lobes share a single skin. Three pinholes reveal the molecular arrangement inside the shape.',
    ko:'세 개의 둥근 덩어리를 하나의 막으로 이었습니다. 작은 구멍 세 개가 안쪽의 분자 배열을 드러냅니다.',
    fr:'Trois lobes souples partagent une même membrane. Trois perforations en révèlent la disposition moléculaire.' },
  { id:'still-life', name:'Still Life', code:'C.03', stock:'#e2dac6', ink:'#554531',
    en:'Two brush-shaped pebbles balance beside a fine serif wordmark. A sliver of air keeps the stones apart.',
    ko:'붓자국처럼 납작한 조약돌 두 개를 세리프 워드마크 곁에 두었습니다. 돌 사이로 얇은 여백이 지나갑니다.',
    fr:'Deux galets en coups de pinceau accompagnent un mot-symbole à empattements. Un filet d’air sépare les pierres.' },
  { id:'register', name:'Register', code:'W.05', stock:'#1c3847', ink:'#b8e1fa',
    en:'H2O is plotted on a dot matrix. The 2 drops two rows below the capitals, like a reading on an old meter.',
    ko:'둥근 점을 계기판의 격자처럼 놓아 H2O를 썼습니다. 숫자 2의 밑선은 대문자보다 두 칸 내려갑니다.',
    fr:'H2O s’inscrit sur une matrice de points. Le 2 descend de deux rangées, comme sur l’afficheur d’un ancien compteur.' },
  { id:'rainleaf', name:'Rainleaf', code:'S.07', stock:'#cede9d', ink:'#364726',
    en:'Two leaves share the outline of a flame. The space between them bends like a thin stream of rain.',
    ko:'두 잎이 하나의 불꽃 같은 외곽선을 이룹니다. 잎 사이의 흰 틈은 가느다란 빗줄기처럼 휩니다.',
    fr:'Deux feuilles partagent le contour d’une flamme. Entre elles, le vide dessine un mince filet de pluie.' },
  { id:'slipstream', name:'Slipstream', code:'W.06', stock:'#d6c8ed', ink:'#3b2955',
    en:'Tall letters lean into the current. Slim counters keep their forward tilt visible in both the O and the low 2.',
    ko:'키가 큰 글자를 물살 쪽으로 기울였습니다. 좁게 판 여백이 O와 낮은 2에서도 같은 속도감을 만듭니다.',
    fr:'De hautes lettres penchent dans le courant. Les contreformes étroites prolongent cet élan dans le O et le petit 2.' },
  { id:'iris', name:'Iris', code:'S.08', stock:'#d8a376', ink:'#482c22',
    en:'Eight comma-shaped blades turn around an open centre. Their tips suggest both an aperture and a flower on water.',
    ko:'쉼표를 닮은 날개 여덟 개가 빈 중심을 돌고 있습니다. 날개 끝은 조리개처럼 겹치고 수면의 꽃처럼 벌어집니다.',
    fr:'Huit pales en virgule tournent autour d’un centre ouvert. Leurs pointes évoquent un diaphragme et une fleur sur l’eau.' },
  { id:'duet', name:'Duet', code:'C.04', stock:'#ced8ec', ink:'#283e62',
    en:'Two nested tuning forks meet at a single stem. A compact H2O signature sits underneath, like the maker’s mark on an instrument.',
    ko:'포개진 소리굽쇠 두 개가 하나의 손잡이에서 만납니다. 아래에는 악기 제작자의 각인처럼 작은 H2O 서명을 놓았습니다.',
    fr:'Deux diapasons imbriqués rejoignent une seule tige. Le H2O compact en dessous évoque la signature du facteur d’instruments.' },
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const catalog = $('.catalog');
const filters = $('.filters');
const dialog = $('dialog');
const families = { W: 'word', S: 'symbol', C: 'combination' };
const url = new URL(location.href);
const supported = lang => Object.hasOwn(copy, lang);
let storedLang;
try {
  storedLang = localStorage.getItem('h2o-lang');
  const theme = localStorage.getItem('h2o-theme');
  if (['dark','light'].includes(theme)) document.documentElement.dataset.theme = theme;
} catch {}
let language = [url.searchParams.get('lang'), storedLang, navigator.language.split('-')[0], 'en'].find(supported);
let activeFamily = 'all';
let currentStudy;

function paintSpecimen(element, study) {
  const type = study.code[0];
  const upright = ['sound-club', 'duet'].includes(study.id);
  element.style.setProperty('--stock', study.stock);
  element.style.setProperty('--pigment', study.ink);
  element.style.setProperty('--drawing', 'url("assets/' + study.id + '.svg")');
  element.style.setProperty('--art-w', type === 'S' || upright ? '51%' : '72%');
  element.style.setProperty('--art-h', type === 'S' || upright ? '60%' : '54%');
}

for (const key of ['all', ...Object.keys(families)]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.family = key;
  button.innerHTML = '<b></b><span></span>';
  button.querySelector('span').textContent = key === 'all' ? studies.length : studies.filter(s => s.code[0] === key).length;
  button.addEventListener('click', () => {
    activeFamily = key;
    for (const item of catalog.children) item.hidden = key !== 'all' && item.dataset.family !== key;
    updateFilters();
  });
  filters.append(button);
}

for (const study of studies) {
  const article = document.createElement('article');
  article.dataset.family = study.code[0];
  article.innerHTML = '<button class="study" type="button" aria-haspopup="dialog"><span class="plate"><span class="code"></span><span class="enlarge" aria-hidden="true"></span><span class="art" aria-hidden="true"></span></span><span class="caption"><strong></strong><small></small></span></button>';
  paintSpecimen(article, study);
  article.querySelector('.code').textContent = study.code;
  article.querySelector('strong').textContent = study.name;
  article.querySelector('button').addEventListener('click', () => {
    showStudy(study);
    const target = new URL(location.href);
    target.hash = study.id;
    history.replaceState(history.state, '', target);
  });
  catalog.append(article);
}

function updateFilters() {
  for (const button of filters.children) {
    button.querySelector('b').textContent = copy[language][button.dataset.family];
    button.setAttribute('aria-pressed', String(button.dataset.family === activeFamily));
  }
}

function showStudy(study) {
  currentStudy = study;
  const type = study.code[0];
  paintSpecimen(dialog, study);
  $('.detail-code').textContent = study.code;
  $('.detail-type').textContent = copy[language][families[type]];
  $('#study-name').textContent = study.name;
  $('.detail-desc').textContent = study[language];
  const smallIcon = type === 'S' || ['sound-club','duet'].includes(study.id);
  dialog.style.setProperty('--proof-w', smallIcon ? '24px' : '48px');
  dialog.style.setProperty('--proof-h', smallIcon ? '24px' : '32px');
  $('.proof-row small').textContent = smallIcon ? '24 × 24 px' : '48 px';
  $('.download').href = 'assets/' + study.id + '.svg';
  $('.download').download = 'H2O-' + study.code + '-' + study.id + '.svg';
  if (!dialog.open) dialog.showModal();
}

function translate() {
  const dict = copy[language];
  document.documentElement.lang = language;
  document.title = dict.title + ' · H2O';
  for (const node of $$('[data-msg]')) node.textContent = dict[node.dataset.msg];
  for (const button of $$('[data-lang]')) button.setAttribute('aria-pressed', String(language === button.dataset.lang));
  $('.close').setAttribute('aria-label', dict.close);
  filters.setAttribute('aria-label', dict.types);
  $('#collection').setAttribute('aria-label', dict.title);
  for (const article of catalog.children) article.querySelector('small').textContent = dict[families[article.dataset.family]];
  updateFilters();
  if (dialog.open) showStudy(currentStudy);
}

for (const button of $$('[data-lang]')) button.addEventListener('click', () => {
  language = button.dataset.lang;
  const target = new URL(location.href);
  target.searchParams.set('lang', language);
  history.replaceState(history.state, '', target);
  if (language !== 'ko') {
    try { localStorage.setItem('h2o-lang', language); } catch {}
  }
  translate();
});
$('.proof-toggle').addEventListener('click', event => {
  const mono = document.body.classList.toggle('mono');
  event.currentTarget.setAttribute('aria-pressed', String(mono));
});
$('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  currentStudy = undefined;
  if (studies.some(study => '#' + study.id === location.hash)) {
    const target = new URL(location.href);
    target.hash = '';
    history.replaceState(history.state, '', target);
  }
});
translate();
const initialStudy = studies.find(study => '#' + study.id === location.hash);
if (initialStudy) showStudy(initialStudy);
