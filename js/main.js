document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ===== РЕНДЕР МОДЕЛЕЙ НА ГЛАВНОЙ =====
  const featured = document.getElementById('featured-models');
  if (featured && window.APP_DATA) {
    featured.innerHTML = window.APP_DATA.models.slice(0, 4).map(m => `
      <article class="model-card reveal">
        <div class="model-card-img">
          <span class="badge" style="position:absolute;top:16px;left:16px;z-index:2">${m.bodyType}</span>
          <img src="${m.image}" alt="${m.name}" loading="lazy">
        </div>
        <div class="model-card-body">
          <h3>${m.name}</h3>
          <p class="donor">${m.donor}</p>
          <p class="muted">${m.shortDesc}</p>
          <div class="price">
            <div>
              <div class="muted" style="font-size:11px;letter-spacing:.1em;text-transform:uppercase">Цена от</div>
              <div class="price-value">${m.priceFrom}</div>
            </div>
            <a href="contacts.html" class="btn btn-outline" style="padding:12px 20px;font-size:12px">Заказать</a>
          </div>
        </div>
      </article>
    `).join('');
    featured.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  // ===== РЕНДЕР КАТАЛОГА =====
  const catalog = document.getElementById('catalog-grid');
  if (catalog && window.APP_DATA) {
    catalog.innerHTML = window.APP_DATA.models.map(m => `
      <article class="model-card reveal">
        <div class="model-card-img">
          <span class="badge" style="position:absolute;top:16px;left:16px;z-index:2">${m.bodyType}</span>
          <img src="${m.image}" alt="${m.name}" loading="lazy">
        </div>
        <div class="model-card-body">
          <h3>${m.name}</h3>
          <p class="donor">${m.donor}</p>
          <p class="muted">${m.shortDesc}</p>
          <div class="price">
            <div>
              <div class="muted" style="font-size:11px;letter-spacing:.1em;text-transform:uppercase">Цена от</div>
              <div class="price-value">${m.priceFrom}</div>
            </div>
            <a href="contacts.html" class="btn btn-outline" style="padding:12px 20px;font-size:12px">Заказать</a>
          </div>
        </div>
      </article>
    `).join('');
    catalog.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  // ===== КОНФИГУРАТОР =====
  const configGroups = document.querySelectorAll('.config-options');
  const totalEl = document.getElementById('config-total');
  const breakdownEl = document.getElementById('config-breakdown');

  if (configGroups.length && totalEl) {

    // Пресеты модификаций
    const PRESETS = {
      standard: {
        base: 1500000,
        desc: 'Базовая сборка: 5VZ-FE V6, АКПП A340E, внедорожник, колёса 33″, штатные мосты.',
        opts: {
          engine: 'v6', transmission: 'at', body: 'suv', wheels: '33', axles: 'stock',
          suspension: 'standard', paint: 'none', winch: 'no',
          lockers: 'none', snorkel: 'no', bumpers: 'stock', sliders: 'no',
          lights: 'stock', roofrack: 'no', skidplate: 'no', seats: 'stock',
          raptorColor: 'black'
        }
      },
      pickup: {
        base: 1650000,
        desc: 'Пикап: 5VZ-FE V6, АКПП A340E, грузовая платформа, колёса 33″, штатные мосты.',
        opts: {
          engine: 'v6', transmission: 'at', body: 'pickup', wheels: '33', axles: 'stock',
          suspension: 'standard', paint: 'none', winch: 'no',
          lockers: 'none', snorkel: 'no', bumpers: 'stock', sliders: 'no',
          lights: 'stock', roofrack: 'no', skidplate: 'no', seats: 'stock',
          raptorColor: 'black'
        }
      },
      expedition: {
        base: 2100000,
        desc: 'Экспедиция: 1UZ-FE V8, АКПП A340E, внедорожник, 35″, портальные мосты, Coilover, Raptor (графит), лебёдка, блокировка задняя, шноркель, передний бампер, LED-балка, багажник, защита днища.',
        opts: {
          engine: 'v8', transmission: 'at', body: 'suv', wheels: '35', axles: 'portal',
          suspension: 'coilover', paint: 'raptor', winch: 'yes',
          lockers: 'rear', snorkel: 'yes', bumpers: 'front', sliders: 'no',
          lights: 'ledbar', roofrack: 'yes', skidplate: 'yes', seats: 'stock',
          raptorColor: 'graphite'
        }
      },
      extreme: {
        base: 2400000,
        desc: 'Экстремал: 1UZ-FE V8, МКПП R151F, пикап, 35″, портальные мосты, Long Travel, Raptor (оранжевый), лебёдка, блокировки передняя + задняя, шноркель, силовые бамперы, пороги, полный свет, багажник, защита, сиденья Recaro.',
        opts: {
          engine: 'v8', transmission: 'mt', body: 'pickup', wheels: '35', axles: 'portal',
          suspension: 'longtravel', paint: 'raptor', winch: 'yes',
          lockers: 'front-rear', snorkel: 'yes', bumpers: 'front-rear', sliders: 'yes',
          lights: 'full', roofrack: 'yes', skidplate: 'yes', seats: 'recaro',
          raptorColor: 'orange'
        }
      }
    };

    // Подписи для breakdown
    const LABELS = {
      engine:       { v6: '5VZ-FE V6', v8: '1UZ-FE V8' },
      transmission: { at: 'АКПП A340E', mt: 'МКПП R151F' },
      body:         { suv: 'Внедорожник', pickup: 'Пикап' },
      wheels:       { '33': 'Колёса 33″', '35': 'Колёса 35″' },
      axles:        { stock: 'Штатные мосты', portal: 'Портальные мосты' },
      suspension:   { standard: 'Подвеска стандарт', coilover: 'Coilover', longtravel: 'Long Travel' },
      paint:        { none: 'Без покрытия', raptor: 'Покрытие Raptor' },
      raptorColor:  {
        black: 'Raptor: чёрный', graphite: 'Raptor: графит', orange: 'Raptor: оранжевый',
        white: 'Raptor: белый', khaki: 'Raptor: хаки', red: 'Raptor: красный'
      },
      winch:        { no: 'Без лебёдки', yes: 'Лебёдка' },
      lockers:      { none: 'Без блокировок', rear: 'Блокировка задняя', 'front-rear': 'Блокировки передняя + задняя' },
      snorkel:      { no: 'Без шноркеля', yes: 'Шноркель' },
      bumpers:      { stock: 'Штатные бамперы', front: 'Передний силовой бампер', 'front-rear': 'Передний + задний силовые бамперы' },
      sliders:      { no: 'Без порогов', yes: 'Силовые пороги' },
      lights:       { stock: 'Штатный свет', ledbar: 'LED-балка', full: 'Балка + туманки + рабочий свет' },
      roofrack:     { no: 'Без багажника', yes: 'Экспедиционный багажник' },
      skidplate:    { no: 'Без защиты днища', yes: 'Стальная защита днища' },
      seats:        { stock: 'Штатные сиденья', comfort: 'Сиденья комфорт (кожа, подогрев)', recaro: 'Сиденья Recaro' }
    };

    const AXLES_DESC = {
      stock: 'Штатные мосты УАЗ — без изменений.',
      portal: 'Портальные мосты: увеличенный клиренс, понижающие редукторы в ступицах, ресурс и проходимость.'
    };

    let currentBase = PRESETS.standard.base;

    const setActive = (group, value) => {
      const container = document.querySelector(`.config-options[data-group="${group}"]`);
      if (!container) return;
      container.querySelectorAll('.config-option').forEach(o => {
        o.classList.toggle('active', o.dataset.value === value);
      });
    };

    const applyPreset = (presetKey) => {
      const preset = PRESETS[presetKey];
      if (!preset) return;
      currentBase = preset.base;
      Object.entries(preset.opts).forEach(([group, value]) => setActive(group, value));
      const descEl = document.getElementById('preset-desc');
      if (descEl) descEl.textContent = preset.desc;
      updateTotal();
    };

    const updateTotal = () => {
      let sum = currentBase;
      const lines = [];

      // Проверяем статус покрытия Raptor (для видимости цвета и breakdown)
      const paintGroupEl = document.querySelector('.config-options[data-group="paint"]');
      const paintActive = paintGroupEl ? paintGroupEl.querySelector('.config-option.active') : null;
      const isRaptor = paintActive && paintActive.dataset.value === 'raptor';

      // Показать/скрыть группу цвета Raptor
      const raptorColorGroup = document.getElementById('raptor-color-group');
      if (raptorColorGroup) {
        raptorColorGroup.style.display = isRaptor ? '' : 'none';
      }

      // Пробегаем по всем группам и суммируем
      document.querySelectorAll('.config-options').forEach(group => {
        const groupKey = group.dataset.group;
        if (groupKey === 'preset') return;
        // Пропускаем цвет Raptor, если не выбран Raptor
        if (groupKey === 'raptorColor' && !isRaptor) return;

        const active = group.querySelector('.config-option.active');
        if (!active) return;
        const price = Number(active.dataset.price || 0);
        sum += price;
        const label = (LABELS[groupKey] && LABELS[groupKey][active.dataset.value]) || active.dataset.value;
        lines.push(label + (price > 0 ? ` <span style="color:var(--accent)">+${price.toLocaleString('ru-RU')} ₽</span>` : ''));
      });

      totalEl.textContent = sum.toLocaleString('ru-RU') + ' ₽';

      if (breakdownEl) {
        breakdownEl.innerHTML = lines.map(l => `<div>• ${l}</div>`).join('');
      }

      // Описание мостов
      const axlesActive = document.querySelector('.config-options[data-group="axles"] .config-option.active');
      const axlesDesc = document.getElementById('axles-desc');
      if (axlesActive && axlesDesc) {
        axlesDesc.textContent = AXLES_DESC[axlesActive.dataset.value] || '';
      }
    };

    configGroups.forEach(group => {
      group.querySelectorAll('.config-option').forEach(opt => {
        opt.addEventListener('click', () => {
          const groupKey = group.dataset.group;

          if (groupKey === 'preset') {
            group.querySelectorAll('.config-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            applyPreset(opt.dataset.value);
            return;
          }

          group.querySelectorAll('.config-option').forEach(o => o.classList.remove('active'));
          opt.classList.add('active');
          updateTotal();
        });
      });
    });

    // Инициализация
    applyPreset('standard');
  }
});
