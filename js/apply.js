// 申請補助 — 表單驗證、檔案預覽、進度指示

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.apply-form');
    const successCard = document.querySelector('.success-card');
    const consentCheck = document.querySelector('[name="consent"]');
    const submitBtn = document.querySelector('[data-submit]');
    const progressSteps = document.querySelectorAll('.progress-step');

    // ─── Toggle submit based on consent ───
    if (consentCheck && submitBtn) {
      consentCheck.addEventListener('change', function () {
        submitBtn.disabled = !this.checked;
      });
    }

    // ─── File upload preview ───
    document.querySelectorAll('.file-upload').forEach(wrap => {
      const input = wrap.querySelector('input[type="file"]');
      const nameEl = wrap.querySelector('.file-preview-name');
      const sizeEl = wrap.querySelector('.file-preview-size');
      const removeBtn = wrap.querySelector('.file-remove');

      input.addEventListener('change', function () {
        const file = this.files[0];
        if (!file) return;
        wrap.classList.add('has-file');
        if (nameEl) nameEl.textContent = file.name;
        if (sizeEl) sizeEl.textContent = formatBytes(file.size);
      });

      if (removeBtn) {
        removeBtn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          input.value = '';
          wrap.classList.remove('has-file');
        });
      }
    });

    function formatBytes(bytes) {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / 1024 / 1024).toFixed(1) + ' MB';
    }

    // ─── Active step tracking on scroll ───
    const sections = document.querySelectorAll('.form-section');
    function updateActiveStep() {
      let activeIdx = 0;
      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight / 2) activeIdx = i;
      });
      progressSteps.forEach((step, i) => {
        step.classList.toggle('active', i === activeIdx);
        step.classList.toggle('done', i < activeIdx);
      });
    }
    window.addEventListener('scroll', updateActiveStep, { passive: true });
    updateActiveStep();

    // ─── Click step → scroll to section ───
    progressSteps.forEach((step, i) => {
      step.addEventListener('click', function () {
        if (sections[i]) {
          sections[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // ─── Field validation helpers ───
    function setError(field, msg) {
      const wrap = field.closest('.form-field');
      if (!wrap) return;
      wrap.classList.add('error');
      const errEl = wrap.querySelector('.form-error span:last-child');
      if (errEl) errEl.textContent = msg;
    }
    function clearError(field) {
      const wrap = field.closest('.form-field');
      if (wrap) wrap.classList.remove('error');
    }

    form.querySelectorAll('input, select, textarea').forEach(f => {
      f.addEventListener('blur', () => validateField(f));
      f.addEventListener('input', () => clearError(f));
    });

    function validateField(field) {
      const val = (field.value || '').trim();
      if (field.required && !val) {
        setError(field, '此欄位必填'); return false;
      }
      if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setError(field, '請輸入有效的 Email'); return false;
      }
      if (field.name === 'id' && val && !/^[A-Z][12]\d{8}$/.test(val)) {
        setError(field, '身分證格式不正確'); return false;
      }
      if (field.name === 'phone' && val && !/^09\d{8}$/.test(val.replace(/-/g, ''))) {
        setError(field, '手機格式為 09xxxxxxxx'); return false;
      }
      clearError(field);
      return true;
    }

    // ─── Submit handler ───
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('input[required], select[required], textarea[required]').forEach(f => {
        if (!validateField(f)) valid = false;
      });
      if (!consentCheck.checked) {
        valid = false;
        alert('請先閱讀並同意申請聲明');
      }
      if (!valid) {
        const firstError = form.querySelector('.form-field.error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      // Simulate submission – show success state
      form.style.display = 'none';
      if (successCard) {
        successCard.classList.add('show');
        successCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Generate a fake case number
        const idEl = successCard.querySelector('[data-case-id]');
        if (idEl) {
          const ts = Date.now().toString().slice(-8);
          idEl.textContent = 'PT-' + new Date().getFullYear() + '-' + ts;
        }
      }
      // Mark all progress steps as done
      progressSteps.forEach(s => { s.classList.remove('active'); s.classList.add('done'); });
    });
  });
})();
