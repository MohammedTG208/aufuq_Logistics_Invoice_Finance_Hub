(() => {
  document.body.classList.add('has-js');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'فتح القائمة');
      nav.classList.remove('is-open');
    }));
  }
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add('is-visible'));
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Local-only demo interactions. No form data or decisions are sent to a server.
  const wizard = document.querySelector('[data-wizard]');
  if (wizard) {
    const pages = [...wizard.querySelectorAll('[data-step]')];
    const indicators = [...document.querySelectorAll('.stepper-step')];
    const next = wizard.querySelector('[data-next]');
    const prev = wizard.querySelector('[data-prev]');
    const submit = wizard.querySelector('[data-submit]');
    const success = wizard.querySelector('.demo-success');
    let current = 0;
    const showStep = () => {
      pages.forEach((page, index) => { page.hidden = index !== current; });
      indicators.forEach((step, index) => step.classList.toggle('current', index === current));
      prev.hidden = current === 0;
      next.hidden = current === pages.length - 1;
      submit.hidden = current !== pages.length - 1;
      const count = wizard.querySelector('.wizard-count');
      if (count) count.textContent = `الخطوة ${current + 1} من ${pages.length}`;
    };
    next.addEventListener('click', () => {
      const required = [...pages[current].querySelectorAll('[required]')];
      const invalid = required.find(field => !field.checkValidity());
      if (invalid) { invalid.reportValidity(); return; }
      current = Math.min(current + 1, pages.length - 1); showStep();
      wizard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    prev.addEventListener('click', () => { current = Math.max(0, current - 1); showStep(); });
    wizard.addEventListener('submit', event => {
      event.preventDefault();
      if (!wizard.reportValidity()) return;
      success.hidden = false;
      wizard.querySelector('.wizard-actions').hidden = true;
      pages[current].hidden = true;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    showStep();
  }

  const consent = document.querySelector('[data-offer-consent]');
  const acceptOffer = document.querySelector('[data-accept-offer]');
  if (consent && acceptOffer) {
    consent.addEventListener('change', () => { acceptOffer.disabled = !consent.checked; });
    acceptOffer.addEventListener('click', () => {
      const feedback = document.querySelector('.inline-feedback');
      if (feedback) feedback.textContent = 'تم تسجيل القبول الافتراضي لهذا العرض فقط. لا يوجد طلب حقيقي.';
      acceptOffer.textContent = 'تم تسجيل القبول الافتراضي ✓';
    });
  }

  document.querySelectorAll('[data-demo-message]').forEach(button => button.addEventListener('click', () => {
    const feedback = button.parentElement.querySelector('.inline-feedback');
    if (feedback) feedback.textContent = button.dataset.demoMessage;
  }));

  const simulateDisbursement = document.querySelector('[data-simulate-disbursement]');
  if (simulateDisbursement) simulateDisbursement.addEventListener('click', () => {
    const fill = document.querySelector('[data-progress]');
    const stages = [...document.querySelectorAll('.progress-stage')];
    const state = document.querySelector('[data-disbursement-state]');
    const feedback = document.querySelector('.disbursement-card .inline-feedback');
    stages.forEach(stage => stage.classList.add('active'));
    if (fill) fill.style.width = '100%';
    if (state) state.textContent = 'اكتمل مسار الصرف التوضيحي';
    if (feedback) feedback.textContent = 'تحديث افتراضي فقط — لم يتم تحويل أي مبلغ.';
    simulateDisbursement.disabled = true;
    simulateDisbursement.textContent = 'اكتملت المحاكاة ✓';
  });

  const partnerAction = document.querySelector('[data-partner-action]');
  if (partnerAction) partnerAction.addEventListener('click', () => {
    const select = document.querySelector('[data-partner-decision]');
    const feedback = partnerAction.parentElement.querySelector('.inline-feedback');
    if (!select.value) { select.focus(); select.reportValidity?.(); if (feedback) feedback.textContent = 'اختر إجراءً توضيحياً أولاً.'; return; }
    if (feedback) feedback.textContent = `تم تسجيل «${select.value}» كتغيير عرض محلي فقط؛ لا يمثل قرار تمويل.`;
  });

  const resetDemo = document.querySelector('[data-reset-demo]');
  if (resetDemo) resetDemo.addEventListener('click', () => {
    const feedback = resetDemo.parentElement.querySelector('.inline-feedback');
    const state = document.querySelector('[data-settlement-state]');
    if (state) state.textContent = 'أعيد ضبط حالة العرض التوضيحي';
    if (feedback) feedback.textContent = 'تمت إعادة ضبط العرض؛ لم تتغير أي بيانات حقيقية.';
  });
})();


