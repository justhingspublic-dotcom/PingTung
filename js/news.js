// 最新消息 — 分類篩選與分頁
// 處理 .news-tab click → 顯示對應 category 的 .news-card

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.querySelectorAll('.news-tab');
    const cards = document.querySelectorAll('.news-list-grid .news-card');
    const countEl = document.querySelector('[data-news-count]');
    const empty = document.querySelector('.news-empty');

    function applyFilter(category) {
      let visible = 0;
      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const show = category === 'all' || cat === category;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible;
      if (empty) empty.style.display = visible === 0 ? '' : 'none';
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        applyFilter(this.getAttribute('data-filter'));
      });
    });

    // Initial state
    applyFilter('all');
  });
})();
