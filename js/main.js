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

    // ---- Пресеты ----
    const PRESETS = {
      standard: {
        base: 1500000,
        name: 'PATRIOT STANDARD',
        desc: 'Базовая сборка: 5VZ-FE V6, АКПП A340E, внедорожник, колёса 33″, штатные мосты.',
        opts: {
          engine:'v6', transmission:'at', body:'suv', wheels:'33', axles:'stock',
          suspension:'standard', paint:'none', winch:'no', lockers:'none', snorkel:'no',
          bumpers:'stock', sliders:'no', lights:'stock', roofrack:'no', skidplate:'no',
          seats:'stock', raptorColor:'black'
        }
      },
      pickup: {
        base: 1650000,
        name: 'PATRIOT PICKUP',
        desc: 'Пикап: 5VZ-FE V6, АКПП A340E, грузовая платформа, колёса 33″, штатные мосты.',
        opts: {
          engine:'v6', transmission:'at', body:'pickup', wheels:'33', axles:'stock',
          suspension:'standard', paint:'none', winch:'no', lockers:'none', snorkel:'no',
          bumpers:'stock', sliders:'no', lights:'stock', roofrack:'no', skidplate:'no',
          seats:'stock', raptorColor:'black'
        }
      },
      expedition: {
        base: 2100000,
        name: 'PATRIOT EXPEDITION',
        desc: 'Экспедиция: 1UZ-FE V8, АКПП A340E, внедорожник, 35″, портальные мосты, Coilover, Raptor (графит), лебёдка, блокировка задняя, шноркель, передний бампер, LED-балка, багажник, защита днища.',
        opts: {
          engine:'v8', transmission:'at', body:'suv', wheels:'35', axles:'portal',
          suspension:'coilover', paint:'raptor', winch:'yes', lockers:'rear', snorkel:'yes',
          bumpers:'front', sliders:'no', lights:'ledbar', roofrack:'yes', skidplate:'yes',
          seats:'stock', raptorColor:'graphite'
        }
      },
      extreme: {
        base: 2400000,
        name: 'PATRIOT EXTREME',
        desc: 'Экстремал: 1UZ-FE V8, МКПП R151F, пикап, 35″, портальные мосты, Long Travel, Raptor (оранжевый), лебёдка, блокировки передняя + задняя, шноркель, силовые бамперы, пороги, полный свет, багажник, защита, сиденья Recaro.',
        opts: {
          engine:'v8', transmission:'mt', body:'pickup', wheels:'35', axles:'portal',
          suspension:'longtravel', paint:'raptor', winch:'yes', lockers:'front-rear', snorkel:'yes',
          bumpers:'front-rear', sliders:'yes', lights:'full', roofrack:'yes', skidplate:'yes',
          seats:'recaro', raptorColor:'orange'
        }
      }
    };

    // ---- Подписи ----
    const LABELS = {
      engine:       { v6:'5VZ-FE V6', v8:'1UZ-FE V8' },
      transmission: { at:'АКПП A340E', mt:'МКПП R151F' },
      body:         { suv:'Внедорожник', pickup:'Пикап' },
      wheels:       { '33':'Колёса 33″', '35':'Колёса 35″' },
      axles:        { stock:'Штатные мосты', portal:'Портальные мосты' },
      suspension:   { standard:'Подвеска стандарт', coilover:'Coilover', longtravel:'Long Travel' },
      paint:        { none:'Без покрытия', raptor:'Покрытие Raptor' },
      raptorColor:  { black:'чёрный', graphite:'графит', orange:'оранжевый', white:'белый', khaki:'хаки', red:'красный' },
      winch:        { no:'Без лебёдки', yes:'Лебёдка' },
      lockers:      { none:'Без блокировок', rear:'Блокировка задняя', 'front-rear':'Блокировки передняя + задняя' },
      snorkel:      { no:'Без шноркеля', yes:'Шноркель' },
      bumpers:      { stock:'Штатные бамперы', front:'Передний силовой', 'front-rear':'Передний + задний силовые' },
      sliders:      { no:'Без порогов', yes:'Силовые пороги' },
      lights:       { stock:'Штатный свет', ledbar:'LED-балка', full:'Полный свет' },
      roofrack:     { no:'Без багажника', yes:'Экспедиционный багажник' },
      skidplate:    { no:'Без защиты днища', yes:'Стальная защита днища' },
      seats:        { stock:'Штатные сиденья', comfort:'Комфорт (кожа, подогрев)', recaro:'Сиденья Recaro' }
    };

    // Цвета образцов для Raptor
    const RAPTOR_HEX = {
      black:'#0d0d0d', graphite:'#3a3f44', orange:'#ff6b00',
      white:'#e8e8e8', khaki:'#5c5a3a', red:'#b3261e'
    };

    const AXLES_DESC = {
      stock:'Штатные мосты УАЗ — без изменений.',
      portal:'Портальные мосты: увеличенный клиренс, понижающие редукторы в ступицах, ресурс и проходимость.'
    };

    // ---- Изображения пресетов ----
    // Замени на свои файлы в папке img/, например: img/uaz-pickup.jpg
    const PRESET_IMAGES = {
      standard:   'img/uaz-standard.jpg',
      pickup:     'img/uaz-pickup.jpg',
      expedition: 'img/uaz-expedition.jpg',
      extreme:    'img/uaz-extreme.jpg'
    };
    const FALLBACK_IMAGES = {
      standard:   'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
      pickup:     'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80',
      expedition: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
      extreme:    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80'
    };

    let currentPreset = 'standard';
    let currentBase = PRESETS.standard.base;

    const setActive = (group, value) => {
      const container = document.querySelector(`.config-options[data-group="${group}"]`);
      if (!container) return;
      container.querySelectorAll('.config-option').forEach(o => {
        o.classList.toggle('active', o.dataset.value === value);
      });
    };

    // ---- Плавающий просмотр ----
    const viewer = document.getElementById('model-viewer');
    const viewerImg = document.getElementById('model-viewer-image');
    const viewerTitle = document.getElementById('model-viewer-title');
    const viewerSpecs = document.getElementById('model-viewer-specs');
    const viewerClose = document.getElementById('model-viewer-close');

    const swapViewerImage = (src) => {
      if (!viewerImg || viewerImg.dataset.current === src) return;
      viewerImg.classList.add('switching');
      setTimeout(() => {
        viewerImg.src = src;
        viewerImg.dataset.current = src;
        viewerImg.onload = () => viewerImg.classList.remove('switching');
        if (viewerImg.complete) viewerImg.classList.remove('switching');
      }, 200);
    };

    const resolveImage = (presetKey) => {
      // Пробуем локальный файл, при ошибке — fallback
      const local = PRESET_IMAGES[presetKey];
      const fallback = FALLBACK_IMAGES[presetKey];
      return { local, fallback };
    };

    const renderViewer = () => {
      if (!viewer || !viewerSpecs) return;

      // Собираем текущий конфиг
      const cfg = {};
      document.querySelectorAll('.config-options').forEach(g => {
        const a = g.querySelector('.config-option.active');
        if (a) cfg[g.dataset.group] = a.dataset.value;
      });

      // Заголовок
      if (viewerTitle) {
        viewerTitle.textContent = (PRESETS[currentPreset] && PRESETS[currentPreset].name) || 'PATRIOT';
      }

      // Изображение
      if (viewerImg) {
        const { local, fallback } = resolveImage(currentPreset);
        const targetSrc = local || fallback;
        if (viewerImg.dataset.current !== targetSrc) {
          // Пробуем локальный — если упадёт, подставим fallback
          viewerImg.classList.add('switching');
          setTimeout(() => {
            viewerImg.onerror = () => {
              viewerImg.onerror = null;
              viewerImg.src = fallback;
              viewerImg.dataset.current = fallback;
              viewerImg.classList.remove('switching');
            };
            viewerImg.src = targetSrc;
            viewerImg.dataset.current = targetSrc;
            viewerImg.onload = () => viewerImg.classList.remove('switching');
            if (viewerImg.complete && viewerImg.naturalWidth) viewerImg.classList.remove('switching');
          }, 200);
        }
      }

      // Характеристики
      const rows = [];
      if (cfg.engine)       rows.push(['Двигатель', LABELS.engine[cfg.engine]]);
      if (cfg.transmission) rows.push(['Трансмиссия', LABELS.transmission[cfg.transmission]]);
      if (cfg.body)         rows.push(['Кузов', LABELS.body[cfg.body]]);
      if (cfg.wheels)       rows.push(['Колёса', LABELS.wheels[cfg.wheels]]);
      if (cfg.axles)        rows.push(['Мосты', LABELS.axles[cfg.axles]]);
      if (cfg.suspension)   rows.push(['Подвеска', LABELS.suspension[cfg.suspension]]);
      if (cfg.paint === 'raptor' && cfg.raptorColor) {
        rows.push({
          type: 'color',
          label: 'Покрытие',
          value: 'Raptor — ' + LABELS.raptorColor[cfg.raptorColor],
          hex: RAPTOR_HEX[cfg.raptorColor] || '#000'
        });
      } else if (cfg.paint) {
        rows.push(['Покрытие', LABELS.paint[cfg.paint]]);
      }
      if (cfg.lockers && cfg.lockers !== 'none') rows.push(['Блокировки', LABELS.lockers[cfg.lockers]]);
      if (cfg.snorkel === 'yes') rows.push(['Шноркель', 'Установлен']);
      if (cfg.bumpers && cfg.bumpers !== 'stock') rows.push(['Бамперы', LABELS.bumpers[cfg.bumpers]]);
      if (cfg.sliders === 'yes') rows.push(['Пороги', 'Силовые']);
      if (cfg.lights && cfg.lights !== 'stock') rows.push(['Свет', LABELS.lights[cfg.lights]]);
      if (cfg.roofrack === 'yes') rows.push(['Багажник', 'Экспедиционный']);
      if (cfg.skidplate === 'yes') rows.push(['Защита днища', 'Стальная']);
      if (cfg.seats && cfg.seats !== 'stock') rows.push(['Сиденья', LABELS.seats[cfg.seats]]);
      if (cfg.winch === 'yes') rows.push(['Лебёдка', 'Установлена']);

      viewerSpecs.innerHTML = rows.map(r => {
        if (r.type === 'color') {
          return `<li class="color-swatch"><span>${r.label}</span><span><i style="background:${r.hex}"></i>${r.value}</span></li>`;
        }
        return `<li><span>${r[0]}</span><span>${r[1]}</span></li>`;
      }).join('');
    };

    // Закрыть просмотр
    if (viewerClose && viewer) {
      viewerClose.addEventListener('click', () => viewer.classList.add('hidden'));
    }

    // ---- Обновление суммы ----
    const updateTotal = () => {
      let sum = currentBase;
      const lines = [];

      const paintGroupEl = document.querySelector('.config-options[data-group="paint"]');
      const paintActive = paintGroupEl ? paintGroupEl.querySelector('.config-option.active') : null;
      const isRaptor = paintActive && paintActive.dataset.value === 'raptor';

      const raptorColorGroup = document.getElementById('raptor-color-group');
      if (raptorColorGroup) raptorColorGroup.style.display = isRaptor ? '' : 'none';

      document.querySelectorAll('.config-options').forEach(group => {
        const groupKey = group.dataset.group;
        if (groupKey === 'preset') return;
        if (groupKey === 'raptorColor' && !isRaptor) return;

        const active = group.querySelector('.config-option.active');
        if (!active) return;
        const price = Number(active.dataset.price || 0);
        sum += price;
        const label = (LABELS[groupKey] && LABELS[groupKey][active.dataset.value]) || active.dataset.value;
        lines.push(label + (price > 0 ? ` <span style="color:var(--accent)">+${price.toLocaleString('ru-RU')} ₽</span>` : ''));
      });

      totalEl.textContent = sum.toLocaleString('ru-RU') + ' ₽';
      if (breakdownEl) breakdownEl.innerHTML = lines.map(l => `<div>• ${l}</div>`).join('');

      const axlesActive = document.querySelector('.config-options[data-group="axles"] .config-option.active');
      const axlesDesc = document.getElementById('axles-desc');
      if (axlesActive && axlesDesc) axlesDesc.textContent = AXLES_DESC[axlesActive.dataset.value] || '';

      // Обновляем плавающий просмотр
      renderViewer();
    };

    const applyPreset = (presetKey) => {
      const preset = PRESETS[presetKey];
      if (!preset) return;
      currentPreset = presetKey;
      currentBase = preset.base;
      Object.entries(preset.opts).forEach(([g, v]) => setActive(g, v));
      const descEl = document.getElementById('preset-desc');
      if (descEl) descEl.textContent = preset.desc;
      updateTotal();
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

          // Если пользователь вручную поменял опцию — оставляем currentPreset,
          // но в заголовке можно показать "(кастом)"
          updateTotal();
        });
      });
    });

    // Инициализация
    applyPreset('standard');
  }
});
