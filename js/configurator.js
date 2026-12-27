/* =========================================================
   PATRIOT SWAP — 2D CONFIGURATOR
   =========================================================

   ✏ РЕДАКТИРУЙТЕ ЦЕНЫ И ХАРАКТЕРИСТИКИ ЗДЕСЬ ↓↓↓
   ========================================================= */

const CONFIG = {

  /* ---- Базовая цена донора ---- */
  basePrice: 0,   // 0 = показываем только «доплату за опции»

  /* ---- Двигатели ---- */
  engines: {
    stock: {
      name: 'ЗМЗ-409',
      volume: '2.7 л / I4',
      power: '128 л.с.',
      price: 0
    },
    v6: {
      name: 'Toyota 5VZ-FE',
      volume: '3.4 л / V6',
      power: '185 л.с.',
      price: 150000
    },
    v8: {
      name: 'Toyota 1UZ-FE',
      volume: '4.0 л / V8',
      power: '260 л.с.',
      price: 200000
    }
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
    '35': { name: '35″', price: 80000 }
  },

  /* ---- Диски ---- */
  discs: {
    black:  { name: 'Чёрные',   price: 0 },
    silver: { name: 'Серебро',  price: 0 },
    bronze: { name: 'Бронза',   price: 30000 },
    white:  { name: 'Белые',    price: 30000 }
  },

  /* ---- Подвеска ---- */
  suspension: {
    standard:   { name: 'Стандарт',          liftPx: 0,  price: 0 },
    coilover:   { name: 'Coilover +40 мм',   liftPx: 22, price: 120000 },
    longtravel: { name: 'Long Travel +80 мм',liftPx: 44, price: 280000 }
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
   Список слоёв (для проверки загрузки)
   --------------------------------------------------------- */
const REQUIRED_LAYERS = [
  'img/layers/shadow.png',
  'img/layers/suspension-coilover.png',
  'img/layers/suspension-long.png',
  'img/layers/body-mask.png',
  'img/layers/body-shade.png',
  'img/layers/windows.png',
  'img/layers/details.png',
  'img/layers/bumper-stock.png',
  'img/layers/bumper-armored.png',
  'img/layers/winch.png',
  'img/layers/tires-33.png',
  'img/layers/tires-35.png',
  'img/layers/discs-black.png',
  'img/layers/discs-silver.png',
  'img/layers/discs-bronze.png',
  'img/layers/discs-white.png'
];


/* ---------------------------------------------------------
   Состояние
   --------------------------------------------------------- */
const state = {
  engine: 'stock',
  bodyColor: 'black',
  wheels: '33',
  discs: 'black',
  suspension: 'standard',
  bumper: 'stock',
  winch: 'no'
};


/* ---------------------------------------------------------
   Утилиты
   --------------------------------------------------------- */
const $ = (id) => document.getElementById(id);

const els = {
  car:          () => $('cfg-car'),
  shadow:       () => $('layer-shadow'),
  suspension:   () => $('layer-suspension'),
  bodyColor:    () => $('layer-body-color'),
  bodyShade:    () => $('layer-body-shade'),
  windows:      () => $('layer-windows'),
  details:      () => $('layer-details'),
  bumperStock:  () => $('layer-bumper-stock'),
  bumperArmored:() => $('layer-bumper-armored'),
  winch:        () => $('layer-winch'),
  tires:        () => $('layer-tires'),
  discs:        () => $('layer-discs'),
  specEngine:   () => $('spec-engine'),
  specPower:    () => $('spec-power'),
  specWheels:   () => $('spec-wheels'),
  specSusp:     () => $('spec-suspension'),
  summaryRows:  () => $('cfg-summary-rows'),
  total:        () => $('cfg-total'),
  toast:        () => $('cfg-toast'),
  modal:        () => $('cfg-modal'),
  modalPre:     () => $('cfg-modal-pre'),
  modalMail:    () => $('cfg-modal-mail'),
  modalClose:   () => $('cfg-modal-close'),
  modalCopy:    () => $('cfg-modal-copy'),
  btnSave:      () => $('btn-save'),
  btnSend:      () => $('btn-send'),
  missing:      () => $('cfg-missing'),
  missingList:  () => $('cfg-missing-list')
};


/* ---------------------------------------------------------
   Плавная смена слоя
   --------------------------------------------------------- */
function swapLayer(el, mutate) {
  if (!el) { mutate && mutate(); return; }
  el.classList.add('swapping');
  setTimeout(() => {
    mutate && mutate();
    el.classList.remove('swapping');
  }, 200);
}


/* ---------------------------------------------------------
   Применить состояние к DOM
   --------------------------------------------------------- */
function render() {
  /* 1. Цвет кузова */
  const carEl = els.car();
  if (carEl) {
    carEl.style.setProperty('--body-color', CONFIG.bodyColors[state.bodyColor].hex);
  }

  /* 2. Шины */
  swapLayer(els.tires(), () => {
    els.tires().classList.toggle('wheels-35', state.wheels === '35');
  });

  /* 3. Диски */
  swapLayer(els.discs(), () => {
    const discsEl = els.discs();
    discsEl.classList.remove('discs-silver','discs-bronze','discs-white');
    if (state.discs !== 'black') {
      discsEl.classList.add('discs-' + state.discs);
    }
  });

  /* 4. Бампер */
  const bumperStock = els.bumperStock();
  const bumperArmored = els.bumperArmored();
  if (bumperStock) bumperStock.classList.toggle('hidden', state.bumper === 'armored');
  if (bumperArmored) bumperArmored.classList.toggle('show', state.bumper === 'armored');

  /* 5. Лебёдка (только с силовым бампером) */
  const winchEl = els.winch();
  const canHaveWinch = state.bumper === 'armored' && state.winch === 'yes';
  if (winchEl) winchEl.classList.toggle('show', canHaveWinch);

  /* 6. Подвеска */
  const suspEl = els.suspension();
  const lift = CONFIG.suspension[state.suspension].liftPx;
  if (suspEl) {
    suspEl.classList.toggle('show', lift > 0);
    suspEl.classList.toggle('long', state.suspension === 'longtravel');
  }
  if (carEl) {
    carEl.style.transform = lift > 0 ? `translateY(-${lift}px)` : '';
  }

  /* 7. Характеристики */
  const engine = CONFIG.engines[state.engine];
  if (els.specEngine())  els.specEngine().textContent  = engine.name;
  if (els.specPower())   els.specPower().textContent   = engine.power;
  if (els.specWheels())  els.specWheels().textContent  = CONFIG.wheels[state.wheels].name;
  if (els.specSusp())    els.specSusp().textContent    = CONFIG.suspension[state.suspension].name;

  /* 8. Сводка */
  renderSummary();
}


/* ---------------------------------------------------------
   Сводка и сумма
   --------------------------------------------------------- */
function renderSummary() {
  const rowsEl = els.summaryRows();
  const totalEl = els.total();
  if (!rowsEl || !totalEl) return;

  const rows = [];
  let total = CONFIG.basePrice;

  const add = (label, price) => {
    if (price > 0) {
      rows.push(`<div class="cfg-summary-row"><span>${label}</span><span>+${price.toLocaleString('ru-RU')} ₽</span></div>`);
      total += price;
    }
  };

  add(CONFIG.engines[state.engine].name, CONFIG.engines[state.engine].price);
  add('Кузов: ' + CONFIG.bodyColors[state.bodyColor].name, CONFIG.bodyColors[state.bodyColor].price);
  add('Колёса ' + CONFIG.wheels[state.wheels].name, CONFIG.wheels[state.wheels].price);
  add('Диски: ' + CONFIG.discs[state.discs].name, CONFIG.discs[state.discs].price);
  add(CONFIG.suspension[state.suspension].name, CONFIG.suspension[state.suspension].price);
  add('Бампер: ' + CONFIG.bumpers[state.bumper].name, CONFIG.bumpers[state.bumper].price);

  // Лебёдка считается только если выбран силовой бампер
  if (state.winch === 'yes' && state.bumper === 'armored') {
    add(CONFIG.winch.yes.name, CONFIG.winch.yes.price);
  }

  rowsEl.innerHTML = rows.length
    ? rows.join('')
    : '<div class="muted" style="font-size:12px">Базовые опции без доплат</div>';

  totalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
}


/* ---------------------------------------------------------
   Обработчики выбора
   --------------------------------------------------------- */
function bindOptions() {
  // Обычные группы
  document.querySelectorAll('.cfg-options').forEach(group => {
    const key = group.dataset.group;
    group.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.dataset.value;

        if (key === 'winch' && value === 'yes' && state.bumper !== 'armored') {
          showToast('⚠ Лебёдка устанавливается только с силовым бампером');
          return;
        }
        if (key === 'bumper' && value === 'stock' && state.winch === 'yes') {
          // При возврате к штатному бамперу — выключаем лебёдку
          state.winch = 'no';
          const wg = document.querySelector('.cfg-options[data-group="winch"]');
          if (wg) {
            wg.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            const noBtn = wg.querySelector('button[data-value="no"]');
            if (noBtn) noBtn.classList.add('active');
          }
        }

        state[key] = value;

        group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        render();
      });
    });
  });

  // Цвета кузова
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
  lines.push('Диски: ' + CONFIG.discs[state.discs].name);
  lines.push('Подвеска: ' + CONFIG.suspension[state.suspension].name);
  lines.push('Передний бампер: ' + CONFIG.bumpers[state.bumper].name);
  lines.push('Лебёдка: ' + (state.winch === 'yes' && state.bumper === 'armored'
    ? CONFIG.winch.yes.name
    : CONFIG.winch.no.name));
  lines.push('');
  lines.push('Итог (доплата за опции): ' + (els.total() ? els.total().textContent : '0 ₽'));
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
   Сохранить / отправить
   --------------------------------------------------------- */
function bindActions() {
  /* --- Сохранить --- */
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

  /* --- Отправить заявку --- */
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

  /* --- Закрыть модалку --- */
  const modalClose = els.modalClose();
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      els.modal().hidden = true;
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

  /* --- Копировать --- */
  const modalCopy = els.modalCopy();
  if (modalCopy) {
    modalCopy.addEventListener('click', async () => {
      const text = buildConfigText();
      try {
        await navigator.clipboard.writeText(text);
        showToast('📋 Текст скопирован в буфер обмена');
      } catch (e) {
        // Fallback для старых браузеров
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
   Проверка наличия всех PNG-слоёв
   --------------------------------------------------------- */
function checkMissingLayers() {
  const missing = [];
  let checked = 0;

  REQUIRED_LAYERS.forEach(src => {
    const img = new Image();
    img.onload = () => {
      checked++;
      if (checked === REQUIRED_LAYERS.length) finalize();
    };
    img.onerror = () => {
      missing.push(src);
      checked++;
      if (checked === REQUIRED_LAYERS.length) finalize();
    };
    img.src = src;
  });

  function finalize() {
    const box = els.missing();
    const list = els.missingList();
    if (!box || !list) return;
    if (missing.length > 0) {
      box.hidden = false;
      list.innerHTML = missing.map(m => `<li>${m}</li>`).join('');
    } else {
      box.hidden = true;
    }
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

    if (saved.engine && CONFIG.engines[saved.engine]) state.engine = saved.engine;
    if (saved.bodyColor && CONFIG.bodyColors[saved.bodyColor]) state.bodyColor = saved.bodyColor;
    if (saved.wheels && CONFIG.wheels[saved.wheels]) state.wheels = saved.wheels;
    if (saved.discs && CONFIG.discs[saved.discs]) state.discs = saved.discs;
    if (saved.suspension && CONFIG.suspension[saved.suspension]) state.suspension = saved.suspension;
    if (saved.bumper && CONFIG.bumpers[saved.bumper]) state.bumper = saved.bumper;
    if (saved.winch && CONFIG.winch[saved.winch]) state.winch = saved.winch;

    // Синхронизируем активные кнопки
    Object.entries(state).forEach(([key, value]) => {
      const group = document.querySelector(`[data-group="${key}"]`);
      if (!group) return;
      group.querySelectorAll('button').forEach(b => {
        b.classList.toggle('active', b.dataset.value === value);
      });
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
  checkMissingLayers();
});
