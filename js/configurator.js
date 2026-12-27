/* =========================================================
   PATRIOT SWAP — 2D-КОНФИГУРАТОР
   Подключение базового IMG_4869.png + система вариантов
   =========================================================

   ✏ РЕДАКТИРУЙТЕ ЦЕНЫ И ХАРАКТЕРИСТИКИ ЗДЕСЬ
   ========================================================= */

const CONFIG = {

  /* Базовое имя файла (без .png). Файлы-варианты строятся от него. */
  baseImage: 'IMG_4869',

  /* Базовая цена донора (0 = показываем только доплату за опции) */
  basePrice: 0,

  /* ---- Двигатели ---- */
  engines: {
    stock: { name: 'ЗМЗ-409',        volume: '2.7 л / I4', power: '128 л.с.', price: 0 },
    v6:    { name: 'Toyota 5VZ-FE',  volume: '3.4 л / V6', power: '185 л.с.', price: 150000 },
    v8:    { name: 'Toyota 1UZ-FE',  volume: '4.0 л / V8', power: '260 л.с.', price: 200000 }
  },

  /* ---- Цвета кузова ---- */
  bodyColors: {
    black:    { name: 'Чёрный',       hex: '#1a1a1a', price: 0 },
    white:    { name: 'Белый',        hex: '#e8e8e8', price: 0 },
    silver:   { name: 'Серебристый',  hex: '#a8aeb5', price: 0 },
    graphite: { name: 'Графит',       hex: '#3a3f44', price: 0 },
    orange:   { name: 'Оранжевый',    hex: '#ff6b00', price: 0 },
    khaki:    { name: 'Хаки',         hex: '#5c5a3a', price: 0 },
    red:      { name: 'Красный',      hex: '#b3261e', price: 0 },
    blue:     { name: 'Синий',        hex: '#2c4a6e', price: 0 }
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

  /* ---- Бампер ---- */
  bumpers: {
    stock:   { name: 'Штатный', price: 0 },
    armored: { name: 'Силовой', price: 65000 }
  },

  /* ---- Лебёдка ---- */
  winch: {
    no:  { name: 'Без лебёдки', price: 0 },
    yes: { name: 'Лебёдка',     price: 80000 }
  }

};

/* =========================================================
   ✏ КОНЕЦ РЕДАКТИРУЕМОГО БЛОКА
   ========================================================= */


/* ---------------------------------------------------------
   Состояние по умолчанию
   --------------------------------------------------------- */
const DEFAULT_STATE = {
  engine: 'stock',
  bodyColor: 'black',
  wheels: '33',
  suspension: 'standard',
  bumper: 'stock',
  winch: 'no'
};

let state = { ...DEFAULT_STATE };


/* ---------------------------------------------------------
   DOM-хелперы
   --------------------------------------------------------- */
const $ = (id) => document.getElementById(id);

const els = {
  image:        () => $('cfg-car-image'),
  loader:       () => $('cfg-loader'),
  badge:        () => $('cfg-variant-badge'),
  fallbackNote: () => $('cfg-fallback-note'),
  specEngine:   () => $('spec-engine'),
  specWheels:   () => $('spec-wheels'),
  specSusp:     () => $('spec-suspension'),
  specBumper:   () => $('spec-bumper'),
  specWinch:    () => $('spec-winch'),
  specPower:    () => $('spec-power'),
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
    img.onload = () => { imageCache.set(path, true);  resolve(true); };
    img.onerror = () => { imageCache.set(path, false); resolve(false); };
    img.src = path;
  });
}


/* ---------------------------------------------------------
   Кандидаты путей от самого полного к базовому
   --------------------------------------------------------- */
function candidatePaths(s) {
  const b = CONFIG.baseImage;

  // Комбинированные варианты (высший приоритет)
  const full    = `${b}-full-${s.bodyColor}-${s.wheels}-${s.suspension}-${s.bumper}-${s.winch}.png`;
  const combo1  = `${b}-${s.bodyColor}-${s.wheels}-${s.suspension}-${s.bumper}-${s.winch}.png`;
  const combo2  = `${b}-${s.bodyColor}-${s.wheels}-${s.suspension}-${s.bumper}.png`;
  const combo3  = `${b}-${s.bodyColor}-${s.wheels}.png`;

  // По одному признаку
  const color   = `${b}-color-${s.bodyColor}.png`;
  const wheels  = `${b}-wheels-${s.wheels}.png`;
  const susp    = `${b}-susp-${s.suspension}.png`;
  const bumper  = `${b}-bumper-${s.bumper}.png`;
  const winch   = s.winch === 'yes' ? `${b}-winch.png` : null;

  // Базовое (всегда существует)
  const base    = `${b}.png`;

  const list = [full, combo1, combo2, combo3, color, wheels, susp, bumper, winch, base];
  return [...new Set(list.filter(Boolean))];
}


/* ---------------------------------------------------------
   Подбор подходящего изображения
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
    if (myToken !== resolveToken) return; // устарели
    if (ok) { found = p; break; }
  }

  if (!found) found = `${CONFIG.baseImage}.png`;

  if (loader) loader.classList.remove('active');

  // Меняем только если путь реально изменился
  if (img.dataset.current === found) {
    updateFallbackUI(found);
    return;
  }

  // Плавная смена
  img.classList.add('swapping');
  setTimeout(() => {
    if (myToken !== resolveToken) return;
    img.onload = () => {
      img.classList.remove('swapping');
      img.onload = null;
    };
    img.onerror = () => {
      img.onerror = null;
      // Если вдруг базовое тоже не грузится — оставляем как есть
      img.classList.remove('swapping');
    };
    img.src = found;
    img.dataset.current = found;
    if (img.complete && img.naturalWidth) {
      img.classList.remove('swapping');
    }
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
  const badge  = els.badge();
  const note   = els.fallbackNote();

  const show = isBase && !isDefaultState();

  if (badge) badge.hidden = !show;
  if (note)  note.hidden  = !show;
}


/* ---------------------------------------------------------
   Рендер характеристик и сводки
   --------------------------------------------------------- */
function renderSpecs() {
  const engine = CONFIG.engines[state.engine];

  const set = (el, text) => { if (el) el.textContent = text; };

  set(els.specEngine(),   engine.name);
  set(els.specPower(),    engine.power);
  set(els.specWheels(),   CONFIG.wheels[state.wheels].name);
  set(els.specSusp(),     CONFIG.suspension[state.suspension].name);
  set(els.specBumper(),   CONFIG.bumpers[state.bumper].name);
  set(els.specWinch(),    state.winch === 'yes' && state.bumper === 'armored'
    ? CONFIG.winch.yes.name
    : CONFIG.winch.no.name);
}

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

  add(CONFIG.engines[state.engine].name, CONFIG.engines[state.engine].price);
  add('Кузов: ' + CONFIG.bodyColors[state.bodyColor].name, CONFIG.bodyColors[state.bodyColor].price);
  add('Колёса ' + CONFIG.wheels[state.wheels].name, CONFIG.wheels[state.wheels].price);
  add(CONFIG.suspension[state.suspension].name, CONFIG.suspension[state.suspension].price);
  add('Бампер: ' + CONFIG.bumpers[state.bumper].name, CONFIG.bumpers[state.bumper].price);

  if (state.winch === 'yes' && state.bumper === 'armored') {
    add(CONFIG.winch.yes.name, CONFIG.winch.yes.price);
  }

  rowsEl.innerHTML = rows.length
    ? rows.join('')
    : '<div class="muted" style="font-size:12px">Базовые опции без доплат</div>';

  totalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
}


/* ---------------------------------------------------------
   Главный рендер
   --------------------------------------------------------- */
function render() {
  renderSpecs();
  renderSummary();
  resolveAndSwapImage();
}


/* ---------------------------------------------------------
   Привязка кнопок опций
   --------------------------------------------------------- */
function bindOptions() {
  document.querySelectorAll('.cfg-options').forEach(group => {
    const key = group.dataset.group;
    group.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.value;

        // Лебёдка — только с силовым бампером
        if (key === 'winch' && value === 'yes' && state.bumper !== 'armored') {
          showToast('⚠ Лебёдка устанавливается только с силовым бампером');
          return;
        }

        // Если вернули штатный бампер — лебёдка выключается
        if (key === 'bumper' && value === 'stock' && state.winch === 'yes') {
          state.winch = 'no';
          syncButtons('winch', 'no');
        }

        state[key] = value;
        syncButtons(key, value);
        render();
      });
    });
  });

  // Цвета
  const colorGroup = document.querySelector('.cfg-colors[data-group="bodyColor"]');
  if (colorGroup) {
    colorGroup.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.bodyColor = btn.dataset.value;
        colorGroup.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render();
      });
    });
  }
}

function syncButtons(groupKey, value) {
  const group = document.querySelector(`[data-group="${groupKey}"]`);
  if (!group) return;
  group.querySelectorAll('button').forEach(b => {
    b.classList.toggle('active', b.dataset.value === value);
  });
}


/* ---------------------------------------------------------
   Текст заявки
   --------------------------------------------------------- */
function buildConfigText() {
  const lines = [];
  lines.push('Конфигурация PATRIOT PICKUP');
  lines.push('════════════════════════════════');
  lines.push('');
  lines.push('Двигатель: ' + CONFIG.engines[state.engine].name +
             ' (' + CONFIG.engines[state.engine].volume + ', ' + CONFIG.engines[state.engine].power + ')');
  lines.push('Цвет кузова: ' + CONFIG.bodyColors[state.bodyColor].name);
  lines.push('Колёса: ' + CONFIG.wheels[state.wheels].name);
  lines.push('Подвеска: ' + CONFIG.suspension[state.suspension].name);
  lines.push('Передний бампер: ' + CONFIG.bumpers[state.bumper].name);
  lines.push('Лебёдка: ' + (state.winch === 'yes' && state.bumper === 'armored'
    ? CONFIG.winch.yes.name
    : CONFIG.winch.no.name));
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
        localStorage.setItem('patriot-config', JSON.stringify(state));
      } catch (e) { /* ignore */ }

      // Скачать JSON
      const blob = new Blob([JSON.stringify({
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

  // Закрытие модалки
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

  // Копировать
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
    const saved = JSON.parse(raw);

    if (saved.engine     && CONFIG.engines[saved.engine])         state.engine = saved.engine;
    if (saved.bodyColor  && CONFIG.bodyColors[saved.bodyColor])   state.bodyColor = saved.bodyColor;
    if (saved.wheels     && CONFIG.wheels[saved.wheels])          state.wheels = saved.wheels;
    if (saved.suspension && CONFIG.suspension[saved.suspension])  state.suspension = saved.suspension;
    if (saved.bumper     && CONFIG.bumpers[saved.bumper])         state.bumper = saved.bumper;
    if (saved.winch      && CONFIG.winch[saved.winch])            state.winch = saved.winch;

    // Синхронизация кнопок
    Object.entries(state).forEach(([k, v]) => {
      if (k === 'bodyColor') {
        const cg = document.querySelector('.cfg-colors[data-group="bodyColor"]');
        if (cg) {
          cg.querySelectorAll('button').forEach(b => {
            b.classList.toggle('active', b.dataset.value === v);
          });
        }
      } else {
        syncButtons(k, v);
      }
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
