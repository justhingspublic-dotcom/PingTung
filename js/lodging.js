// 旅宿指南 — 篩選與排序
// 從 URL ?type=bnb 預設選擇類別；checkbox 變動即時過濾；含價格範圍與排序

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.lodging-filter');
    const cards = Array.from(document.querySelectorAll('.results-grid tr[data-type]'));
    const table = document.querySelector('.lodging-table');
    const countEl = document.querySelector('[data-results-count]');
    const empty = document.querySelector('.results-empty');
    const sortSelect = document.querySelector('.sort-select');
    const clearBtn = document.querySelector('.filter-clear');

    function getChecked(groupName) {
      return Array.from(form.querySelectorAll(`input[name="${groupName}"]:checked`))
                  .map(i => i.value);
    }

    function applyFilters() {
      const types = getChecked('type');

      let visible = 0;
      cards.forEach(card => {
        const cardType = card.dataset.type;

        const typeOk = types.length === 0 || types.includes(cardType);

        const show = typeOk;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible;
      if (empty) empty.style.display = visible === 0 ? '' : 'none';
      if (table) table.style.display = visible === 0 ? 'none' : '';
    }

    function applySort() {
      const mode = sortSelect.value;
      const container = document.querySelector('.results-grid');
      const sorted = cards.slice().sort((a, b) => {
        const pa = parseInt(a.dataset.price, 10);
        const pb = parseInt(b.dataset.price, 10);
        if (mode === 'price-asc') return pa - pb;
        if (mode === 'price-desc') return pb - pa;
        if (mode === 'name') return a.dataset.name.localeCompare(b.dataset.name, 'zh-Hant');
        return 0; // recommended (original order)
      });
      sorted.forEach(c => container.appendChild(c));
    }

    // Listen to all filter inputs
    form.addEventListener('change', applyFilters);
    sortSelect.addEventListener('change', applySort);

    // Clear filters
    clearBtn.addEventListener('click', function () {
      form.querySelectorAll('input[type="checkbox"]').forEach(i => i.checked = false);
      applyFilters();
    });

    // Pre-select from URL ?type=
    const urlType = new URLSearchParams(window.location.search).get('type');
    if (urlType) {
      const cb = form.querySelector(`input[name="type"][value="${urlType}"]`);
      if (cb) cb.checked = true;
    }

    applyFilters();
  });
})();
