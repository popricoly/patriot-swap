/* =========================================================
   PATRIOT SWAP — 2D-КОНФИГУРАТОР
   Пресеты + базовое изображение + система вариантов
   =========================================================

   ✏ РЕДАКТИРУЙТЕ ЦЕНЫ, ХАРАКТЕРИСТИКИ И ПРЕСЕТЫ ЗДЕСЬ
   ========================================================= */

const CONFIG = {

  baseImage: 'IMG_4869',
  basePrice: 0,

  /* ---- Двигатели ---- */
  engines: {
    stock: { name: 'ЗМЗ-409',       volume: '2.7 л / I4', power: '128 л.с.', price: 0 },
    v6:    { name: 'Toyota 5VZ-FE', volume: '3.4 л / V6', power: '185 л.с.', price: 150000 },
    v8:    { name: 'Toyota 1UZ-FE', volume: '4.0 л / V8', power: '260 л.с.', price: 200000 }
  },

  /* ---- Коробка передач ---- */
  transmissions: {
    at: { name: 'АКПП A340E', price: 0 },
    mt: { name: 'МКПП R151F', price: 0 }
  },

  /* ---- Цвета кузова ---- */
  bodyColors: {
    black:    { name: 'Чёрный',      hex: '#1a1a1a', price: 0 },
    white:    { name: 'Белый',       hex: '#e8e8e8', price: 0 },
    silver:   { name: 'Серебристый', hex: '#a8aeb5', price: 0 },
    graphite: { name: 'Графит',      hex: '#3a3f44', price: 0 },
    orange:   { name: 'Оранжевый',   hex: '#ff6b00', price: 0 },
    khaki:    { name: 'Хаки',        hex: '#5c5a3a', price: 0 },
    red:      { name: 'Красный',     hex: '#b3261e', price: 0 },
    blue:     { name: 'Синий',       hex: '#2c4a6e', price: 0 }
  },

  /* ---- Колёса ---- */
  wheels: {
    '33': { name: '33″', price: 0 },
    '35': { name: '35″', price: 80000 },
    '37': { name: '37″', price: 180000 }
  },

  /* ---- Подвеска ---- */
  suspension: {
    standard:   { name: 'Стандарт',           price: 0 },
    coilover:   { name: 'Coilover +40 мм',    price: 120000 },
    longtravel: { name: 'Long Travel +80 мм', price: 280000 }
  },

  /* ---- Бамперы ---- */
  bumpers: {
    stock:        { name: 'Штатные',           price: 0 },
    front:        { name: 'Передний силовой',  price: 65000 },
    'front-rear': { name: 'Передний + задний', price: 120000 }
  },

  /* ---- Лебёдка ---- */
  winch: {
    no:  { name: 'Без лебёдки', price: 0 },
    yes: { name: 'Лебёдка',     price: 80000 }
  },

  /* ---- Доп. свет ---- */
  lights: {
    stock:  { name: 'Штатный',                     price: 0 },
    ledbar: { name: 'LED-балка',                   price: 40000 },
    full:   { name: 'Балка + туманки + рабочий',   price: 75000 }
  },

  /* ---- Багажник ---- */
  roofrack: {
    no:  { name: 'Без багажника',  price: 0 },
    yes: { name: 'Экспедиционный', price: 90000 }
  },

  /* ---- Шноркель ---- */
  snorkel: {
    no:  { name: 'Без шноркеля', price: 0 },
    yes: { name: 'Шноркель',     price: 35000 }
  },

  /* ---- Пороги ---- */
  sliders: {
    no:  { name: 'Без порогов', price: 0 },
    yes: { name: 'Силовые',     price: 45000 }
  },

  /* ---- Защита днища ---- */
  skidplate: {
    no:  { name: 'Без защиты',      price: 0 },
    yes: { name: 'Стальная защита', price: 35000 }
  },

  /* ---- Блокировки ---- */
  lockers: {
    none:        { name: 'Без блокировок',    price: 0 },
    rear:        { name: 'Блокировка задняя', price: 90000 },
    'front-rear':{ name: 'Передняя + задняя', price: 170000 }
  },

  /* ---- Сиденья ---- */
  seats: {
    stock:   { name: 'Штатные',                  price: 0 },
    comfort: { name: 'Комфорт (кожа, подогрев)', price: 120000 },
    recaro:  { name: 'Recaro',                   price: 220000 }
  }

};

/* =========================================================
   ПРЕСЕТЫ МОДИФИКАЦИЙ
   Каждый пресет — полный набор значений всех опций.
   ========================================================= */
const PRESETS = {
  standard: {
    name: 'Стандарт',
    opts: {
      engine: 'stock', transmission: 'at', bodyColor: 'black',
      wheels: '33', suspension: 'standard',
      bumper: 'stock', winch: 'no',
      lights: 'stock', roofrack: 'no', snorkel: 'no',
      sliders: 'no', skidplate: 'no', lockers: 'none', seats: 'stock'
    }
  },

  pickup: {
    name: 'Пикап',
    opts: {
      engine: 'v6', transmission: 'at', bodyColor: 'graphite',
      wheels: '33', suspension: 'standard',
      bumper: 'stock', winch: 'no',
      lights: 'stock', roofrack: 'no', snorkel: 'no',
      sliders: 'no', skidplate: 'no', lockers: 'none', seats: 'stock'
    }
  },

  tourist: {
    name: 'Туристический',
    opts: {
      engine: 'v6', transmission: 'at', bodyColor: 'orange',
      wheels: '35', suspension: 'coilover',
      bumper: 'front', winch: 'yes',
      lights: 'ledbar', roofrack: 'yes', snorkel: 'yes',
      sliders: 'no', skidplate: 'yes', lockers: 'rear', seats: 'comfort'
    }
  },

  extreme: {
    name: 'Экстрим',
    opts: {
      engine: 'v8', transmission: 'mt', bodyColor: 'orange',
      wheels: '37', suspension: 'longtravel',
      bumper: 'front-rear', winch: 'yes',
      lights: 'full', roofrack: 'yes', snorkel: 'yes',
      sliders: 'yes', skidplate: 'yes', lockers: 'front-rear', seats: 'recaro'
    }
  }
};

/* =========================================================
   ✏ КОНЕЦ РЕДАКТИРУЕМОГО БЛОКА
   ========================================================= */


/* ---------------------------------------------------------
   Состояние по умолчанию (совпадает с пресетом "standard")
   --------------------------------------------------------- */
const DEFAULT_STATE = {
  engine: 'stock',
  transmission: 'at',
  bodyColor: 'black',
  wheels: '33',
  suspension: 'standard',
  bumper: 'stock',
  winch: 'no',
  lights: 'stock',
  roofrack: 'no',
  snorkel: 'no',
  sliders: 'no',
  skidplate: 'no',
  lockers: 'none',
  seats: 'stock'
};

let state = { ...DEFAULT_STATE };
let currentPreset = 'standard';   // null = "Кастом"


/* ---------------------------------------------------------
   DOM-хелперы
   --------------------------------------------------------- */
const $ = (id) => document.getElementById(id);

const els = {
  image:        () => $('cfg-car-image'),
  loader:       () => $('cfg-loader'),
  badge:        () => $('cfg-variant-badge'),
  fallbackNote: () => $('cfg-fallback-note'),
  presetName:   () => $('cfg-preset-name'),
  specEngine:   () => $('spec-engine'),
  specTransm:   () => $('spec-transmission'),
  specPower:    () => $('spec-power'),
  specWheels:   () => $('spec-wheels'),
  specSusp:     () => $('spec-suspension'),
  specBumper:   () => $('spec-bumper'),
  specWinch:    () => $('spec-winch'),
  specLights:   () => $('spec-lights'),
  summaryRows:  () => $('cfg-summary-rows'),
  total:        () => $('cfg-total'),
  toast:        () => $('cfg-toast'),
  modal:        () => $('cfg-modal'),
  modalPre:     () => $('cfg-modal-pre'),
  modalMail:    () => $('cfg-modal-mail'),
  modalClose:   () => $('cfg-modal-close'),
  modalCopy:    () => $('cfg-modal-copy'),
  btnSave:      () => $('btn-save'),
  btnSend:      () => $('btn-send')
};


/* ---------------------------------------------------------
   Проверка существования изображения (с кэшем)
   --------------------------------------------------------- */
const imageCache = new Map();

function imageExists(path) {
  if (imageCache.has(path)) return Promise.resolve(imageCache.get(path));
  return new Promise((resolve) => {
    const img = new Image();
    img.onload  = () => { imageCache.set(path, true);  resolve(true); };
    img.onerror = () => { imageCache.set(path, false); resolve(false); };
    img.src = path;
  });
}


/* ---------------------------------------------------------
   Кандидаты путей от самого полного к базовому
   --------------------------------------------------------- */
function candidatePaths(s) {
  const b = CONFIG.baseImage;
  const c = s.bodyColor;
  const w = s.wheels;
  const sp = s.suspension;
  const bmp = s.bumper;
  const wn = s.winch === 'yes' ? 'yes' : null;

  const list = [];

  // 1. Комбинированные (color + wheels + susp + bumper + winch)
  if (wn) list.push(`${b}-${c}-${w}-${sp}-${bmp}-${wn}.png`);
  list.push(`${b}-${c}-${w}-${sp}-${bmp}.png`);
  list.push(`${b}-${c}-${w}-${sp}.png`);
  list.push(`${b}-${c}-${w}.png`);

  // 2. Пресет (если конфигурация соответствует пресету)
  if (currentPreset) {
    list.push(`${b}-preset-${currentPreset}.png`);
  }

  // 3. Комбинированные с color
  list.push(`${b}-color-${c}-${w}-${sp}-${bmp}.png`);
  list.push(`${b}-color-${c}-${w}.png`);
  list.push(`${b}-color-${c}.png`);

  // 4. По одному признаку
  list.push(`${b}-wheels-${w}.png`);
  list.push(`${b}-susp-${sp}.png`);

  if (bmp === 'front')       list.push(`${b}-bumper-front.png`);
  if (bmp === 'front-rear')  list.push(`${b}-bumper-front-rear.png`);
  if (bmp === 'armored')     list.push(`${b}-bumper-armored.png`);

  if (wn) list.push(`${b}-winch.png`);

  if (s.lights === 'ledbar') list.push(`${b}-lights-ledbar.png`);
  if (s.lights === 'full')   list.push(`${b}-lights-full.png`);

  if (s.roofrack === 'yes')  list.push(`${b}-roofrack-yes.png`);
  if (s.snorkel === 'yes')   list.push(`${b}-snorkel-yes.png`);
  if (s.sliders === 'yes')   list.push(`${b}-sliders-yes.png`);
  if (s.skidplate === 'yes') list.push(`${b}-skidplate-yes.png`);

  // 5. Базовое
  list.push(`${b}.png`);

  return [...new Set(list.filter(Boolean))];
}


/* ---------------------------------------------------------
   Подбор и плавная смена изображения
   --------------------------------------------------------- */
let resolveToken = 0;

async function resolveAndSwapImage() {
  const img = els.image();
  if (!img) return;

  const myToken = ++resolveToken;
  const loader = els.loader();
  if (loader) loader.classList.add('active');

  const paths = candidatePaths(state);
  let found = null;

  for (const p of paths) {
    const ok = await imageExists(p);
    if (myToken !== resolveToken) return;
    if (ok) { found = p; break; }
  }

  if (!found) found = `${CONFIG.baseImage}.png`;

  if (loader) loader.classList.remove('active');

  if (img.dataset.current === found) {
    updateFallbackUI(found);
    return;
  }

  img.classList.add('swapping');
  setTimeout(() => {
    if (myToken !== resolveToken) return;
    img.onload = () => { img.classList.remove('swapping'); img.onload = null; };
    img.onerror = () => { img.onerror = null; img.classList.remove('swapping'); };
    img.src = found;
    img.dataset.current = found;
    if (img.complete && img.naturalWidth) img.classList.remove('swapping');
  }, 180);

  updateFallbackUI(found);
}


/* ---------------------------------------------------------
   Индикация "показано базовое"
   --------------------------------------------------------- */
function isDefaultState() {
  return Object.keys(DEFAULT_STATE).every(k => state[k] === DEFAULT_STATE[k]);
}

function updateFallbackUI(currentPath) {
  const isBase = currentPath === `${CONFIG.baseImage}.png`;
  const show = isBase && !isDefaultState();
  const badge = els.badge();
  const note  = els.fallbackNote();
  if (badge) badge.hidden = !show;
  if (note)  note.hidden  = !show;
}


/* ---------------------------------------------------------
   Определение текущего пресета по state
   --------------------------------------------------------- */
function matchPreset() {
  for (const [key, p] of Object.entries(PRESETS)) {
    const same = Object.keys(DEFAULT_STATE).every(k => state[k] === p.opts[k]);
    if (same) return key;
  }
  return null;
}


/* ---------------------------------------------------------
   Рендер характеристик
   --------------------------------------------------------- */
function renderSpecs() {
  const engine = CONFIG.engines[state.engine];
  const set = (el, text) => { if (el) el.textContent = text; };

  set(els.specEngine(), engine.name);
  set(els.specTransm(), CONFIG.transmissions[state.transmission].name);
  set(els.specPower(),  engine.power);
  set(els.specWheels(), CONFIG.wheels[state.wheels].name);
  set(els.specSusp(),   CONFIG.suspension[state.suspension].name);
  set(els.specBumper(), CONFIG.bumpers[state.bumper].name);
  set(els.specWinch(),  state.winch === 'yes' && state.bumper !== 'stock'
    ? CONFIG.winch.yes.name
    : CONFIG.winch.no.name);
  set(els.specLights(), CONFIG.lights[state.lights].name);
}


/* ---------------------------------------------------------
   Сводка и сумма
   --------------------------------------------------------- */
function renderSummary() {
  const rowsEl  = els.summaryRows();
  const totalEl = els.total();
  if (!rowsEl || !totalEl) return;

  const rows = [];
  let total = CONFIG.basePrice;

  const add = (label, price) => {
    if (price > 0) {
      rows.push(
        `<div class="cfg-summary-row"><span>${label}</span><span>+${price.toLocaleString('ru-RU')} ₽</span></div>`
      );
      total += price;
    }
  };

  // Название пресета — информационная строка
  if (currentPreset) {
    rows.push(
      `<div class="cfg-summary-row"><span>Модификация</span><span>${PRESETS[currentPreset].name}</span></div>`
    );
  } else {
    rows.push(
      `<div class="cfg-summary-row"><span>Модификация</span><span>Кастом</span></div>`
    );
  }

  add(CONFIG.engines[state.engine].name, CONFIG.engines[state.engine].price);
  add(CONFIG.transmissions[state.transmission].name, CONFIG.transmissions[state.transmission].price);
  add('Кузов: ' + CONFIG.bodyColors[state.bodyColor].name, CONFIG.bodyColors[state.bodyColor].price);
  add('Колёса ' + CONFIG.wheels[state.wheels].name, CONFIG.wheels[state.wheels].price);
  add(CONFIG.suspension[state.suspension].name, CONFIG.suspension[state.suspension].price);
  add('Бампер: ' + CONFIG.bumpers[state.bumper].name, CONFIG.bumpers[state.bumper].price);

  if (state.winch === 'yes' && state.bumper !== 'stock') {
    add(CONFIG.winch.yes.name, CONFIG.winch.yes.price);
  }

  add('Свет: ' + CONFIG.lights[state.lights].name, CONFIG.lights[state.lights].price);
  if (state.roofrack === 'yes')  add(CONFIG.roofrack.yes.name, CONFIG.roofrack.yes.price);
  if (state.snorkel === 'yes')   add(CONFIG.snorkel.yes.name, CONFIG.snorkel.yes.price);
  if (state.sliders === 'yes')   add(CONFIG.sliders.yes.name, CONFIG.sliders.yes.price);
  if (state.skidplate === 'yes') add(CONFIG.skidplate.yes.name, CONFIG.skidplate.yes.price);
  if (state.lockers !== 'none')  add(CONFIG.lockers[state.lockers].name, CONFIG.lockers[state.lockers].price);
  if (state.seats !== 'stock')   add(CONFIG.seats[state.seats].name, CONFIG.seats[state.seats].price);

  rowsEl.innerHTML = rows.join('');
  totalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
}


/* ---------------------------------------------------------
   UI пресетов
   --------------------------------------------------------- */
function renderPresetUI() {
  const nameEl = els.presetName();
  if (nameEl) {
    nameEl.textContent = currentPreset ? PRESETS[currentPreset].name : 'Кастом';
  }

  document.querySelectorAll('.cfg-presets .cfg-preset').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.value === currentPreset);
  });
}


/* ---------------------------------------------------------
   Главный рендер
   --------------------------------------------------------- */
function render() {
  currentPreset = matchPreset();

  renderPresetUI();
  renderSpecs();
  renderSummary();

  // Изображение меняем ТОЛЬКО при активном пресете.
  // В режиме «Кастом» картинка остаётся от последнего выбранного пресета.
  if (currentPreset) {
    resolveAndSwapImage();
  } else {
    const loader = els.loader();
    if (loader) loader.classList.remove('active');

    const badge = els.badge();
    const note  = els.fallbackNote();
    if (badge) badge.hidden = true;
    if (note)  note.hidden  = true;
  }
}


/* ---------------------------------------------------------
   Синхронизация кнопок опций
   --------------------------------------------------------- */
function syncButtons(groupKey, value) {
  const group = document.querySelector(`.cfg-options[data-group="${groupKey}"]`);
  if (!group) return;
  group.querySelectorAll('button').forEach(b => {
    b.classList.toggle('active', b.dataset.value === value);
  });
}

function syncColorButtons(value) {
  const cg = document.querySelector('.cfg-colors[data-group="bodyColor"]');
  if (!cg) return;
  cg.querySelectorAll('button').forEach(b => {
    b.classList.toggle('active', b.dataset.value === value);
  });
}


/* ---------------------------------------------------------
   Применение пресета
   --------------------------------------------------------- */
function applyPreset(presetKey) {
  const preset = PRESETS[presetKey];
  if (!preset) return;

  state = { ...DEFAULT_STATE, ...preset.opts };

  Object.entries(state).forEach(([k, v]) => {
    if (k === 'bodyColor') syncColorButtons(v);
    else syncButtons(k, v);
  });

  currentPreset = presetKey;
  renderPresetUI();
  renderSpecs();
  renderSummary();
  resolveAndSwapImage();
}


/* ---------------------------------------------------------
   Привязка опций и пресетов
   --------------------------------------------------------- */
function bindOptions() {
  // Пресеты
  document.querySelectorAll('.cfg-presets .cfg-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      applyPreset(btn.dataset.value);
    });
  });

  // Обычные группы опций
  document.querySelectorAll('.cfg-options').forEach(group => {
    const key = group.dataset.group;
    group.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.value;

        // Лебёдка — только с силовым бампером
        if (key === 'winch' && value === 'yes' && state.bumper === 'stock') {
          showToast('⚠ Лебёдка устанавливается только с силовым бампером');
          return;
        }

        // Возврат к штатному бамперу — лебёдка выключается
        if (key === 'bumper' && value === 'stock' && state.winch === 'yes') {
          state.winch = 'no';
          syncButtons('winch', 'no');
        }

        state[key] = value;
        syncButtons(key, value);
        render();   // matchPreset() внутри — сам определит "Кастом"
      });
    });
  });

  // Цвет кузова
  const colorGroup = document.querySelector('.cfg-colors[data-group="bodyColor"]');
  if (colorGroup) {
    colorGroup.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.bodyColor = btn.dataset.value;
        syncColorButtons(state.bodyColor);
        render();
      });
    });
  }
}


/* ---------------------------------------------------------
   Текст заявки
   --------------------------------------------------------- */
function buildConfigText() {
  const lines = [];
  lines.push('Конфигурация PATRIOT PICKUP');
  lines.push('════════════════════════════════');
  lines.push('');
  lines.push('Модификация: ' + (currentPreset ? PRESETS[currentPreset].name : 'Кастом'));
  lines.push('');
  lines.push('Двигатель: ' + CONFIG.engines[state.engine].name +
             ' (' + CONFIG.engines[state.engine].volume + ', ' + CONFIG.engines[state.engine].power + ')');
  lines.push('Коробка передач: ' + CONFIG.transmissions[state.transmission].name);
  lines.push('Цвет кузова: ' + CONFIG.bodyColors[state.bodyColor].name);
  lines.push('Колёса: ' + CONFIG.wheels[state.wheels].name);
  lines.push('Подвеска: ' + CONFIG.suspension[state.suspension].name);
  lines.push('Бамперы: ' + CONFIG.bumpers[state.bumper].name);
  lines.push('Лебёдка: ' + (state.winch === 'yes' && state.bumper !== 'stock'
    ? CONFIG.winch.yes.name
    : CONFIG.winch.no.name));
  lines.push('Доп. свет: ' + CONFIG.lights[state.lights].name);
  lines.push('Экспедиционный багажник: ' + (state.roofrack === 'yes' ? 'да' : 'нет'));
  lines.push('Шноркель: ' + (state.snorkel === 'yes' ? 'да' : 'нет'));
  lines.push('Силовые пороги: ' + (state.sliders === 'yes' ? 'да' : 'нет'));
  lines.push('Защита днища: ' + (state.skidplate === 'yes' ? 'да' : 'нет'));
  lines.push('Блокировки: ' + CONFIG.lockers[state.lockers].name);
  lines.push('Сиденья: ' + CONFIG.seats[state.seats].name);
  lines.push('');
  lines.push('Доплата за опции: ' + (els.total() ? els.total().textContent : '0 ₽'));
  lines.push('');
  lines.push('Сайт: https://popricoly.github.io/patriot-swap/');
  return lines.join('\n');
}


/* ---------------------------------------------------------
   Уведомления
   --------------------------------------------------------- */
let toastTimer = null;
function showToast(text) {
  const t = els.toast();
  if (!t) return;
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}


/* ---------------------------------------------------------
   Кнопки "Сохранить" и "Отправить заявку"
   --------------------------------------------------------- */
function bindActions() {
  const btnSave = els.btnSave();
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      try {
        localStorage.setItem('patriot-config', JSON.stringify({
          state,
          preset: currentPreset
        }));
      } catch (e) { /* ignore */ }

      const blob = new Blob([JSON.stringify({
        preset: currentPreset,
        config: state,
        summary: buildConfigText(),
        savedAt: new Date().toISOString()
      }, null, 2)], { type: 'application/json' });

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'patriot-config-' + Date.now() + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast('💾 Комплектация сохранена в браузере и скачана');
    });
  }

  const btnSend = els.btnSend();
  if (btnSend) {
    btnSend.addEventListener('click', () => {
      const text = buildConfigText();
      const modal = els.modal();
      const pre = els.modalPre();
      const mail = els.modalMail();
      if (!modal || !pre || !mail) return;

      pre.textContent = text;
      mail.href = 'mailto:popricoly2@gmail.com' +
        '?subject=' + encodeURIComponent('Заявка на конфигурацию PATRIOT PICKUP') +
        '&body=' + encodeURIComponent(text);

      modal.hidden = false;
    });
  }

  const modalClose = els.modalClose();
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      const m = els.modal();
      if (m) m.hidden = true;
    });
  }

  const modal = els.modal();
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
    });
  }

  const modalCopy = els.modalCopy();
  if (modalCopy) {
    modalCopy.addEventListener('click', async () => {
      const text = buildConfigText();
      try {
        await navigator.clipboard.writeText(text);
        showToast('📋 Текст скопирован в буфер обмена');
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('📋 Скопировано'); }
        catch (err) { showToast('Не удалось скопировать'); }
        document.body.removeChild(ta);
      }
    });
  }
}


/* ---------------------------------------------------------
   Восстановление из localStorage
   --------------------------------------------------------- */
function restoreState() {
  try {
    const raw = localStorage.getItem('patriot-config');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const saved = parsed.state || parsed;

    if (saved.engine       && CONFIG.engines[saved.engine])             state.engine = saved.engine;
    if (saved.transmission && CONFIG.transmissions[saved.transmission]) state.transmission = saved.transmission;
    if (saved.bodyColor    && CONFIG.bodyColors[saved.bodyColor])       state.bodyColor = saved.bodyColor;
    if (saved.wheels       && CONFIG.wheels[saved.wheels])              state.wheels = saved.wheels;
    if (saved.suspension   && CONFIG.suspension[saved.suspension])      state.suspension = saved.suspension;
    if (saved.bumper       && CONFIG.bumpers[saved.bumper])             state.bumper = saved.bumper;
    if (saved.winch        && CONFIG.winch[saved.winch])                state.winch = saved.winch;
    if (saved.lights       && CONFIG.lights[saved.lights])              state.lights = saved.lights;
    if (saved.roofrack     && CONFIG.roofrack[saved.roofrack])          state.roofrack = saved.roofrack;
    if (saved.snorkel      && CONFIG.snorkel[saved.snorkel])            state.snorkel = saved.snorkel;
    if (saved.sliders      && CONFIG.sliders[saved.sliders])            state.sliders = saved.sliders;
    if (saved.skidplate    && CONFIG.skidplate[saved.skidplate])        state.skidplate = saved.skidplate;
    if (saved.lockers      && CONFIG.lockers[saved.lockers])            state.lockers = saved.lockers;
    if (saved.seats        && CONFIG.seats[saved.seats])                state.seats = saved.seats;

    Object.entries(state).forEach(([k, v]) => {
      if (k === 'bodyColor') syncColorButtons(v);
      else syncButtons(k, v);
    });
  } catch (e) { /* ignore */ }
}


/* ---------------------------------------------------------
   Старт
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  restoreState();
  bindOptions();
  bindActions();
  render();
});
