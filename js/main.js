document.addEventListener('DOMContentLoaded', () => {
  // Бургер-меню
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Год в футере
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Анимация появления при прокрутке
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Рендер моделей на главной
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
            <a href="model.html?id=${m.id}" class="btn btn-outline" style="padding:12px 20px;font-size:12px">Подробнее</a>
          </div>
        </div>
      </article>
    `).join('');
    featured.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  // Рендер каталога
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
            <a href="model.html?id=${m.id}" class="btn btn-outline" style="padding:12px 20px;font-size:12px">Подробнее</a>
          </div>
        </div>
      </article>
    `).join('');
    catalog.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  // Конфигуратор (простой расчёт)
  const configOptions = document.querySelectorAll('.config-option');
  const totalEl = document.getElementById('config-total');
  if (configOptions.length && totalEl) {
    const basePrice = 1500000;
    const updateTotal = () => {
      let sum = basePrice;
      document.querySelectorAll('.config-option.active').forEach(opt => {
        sum += Number(opt.dataset.price || 0);
      });
      totalEl.textContent = sum.toLocaleString('ru-RU') + ' ₽';
    };
    configOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        const group = opt.closest('.config-options');
        group.querySelectorAll('.config-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        updateTotal();
      });
    });
    updateTotal();
  }
});
