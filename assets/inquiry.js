/* Set this to the public endpoint from the form's Integration tab before release. */
(() => {
  'use strict';
  const groupEndpoint = 'https://formspree.io/f/mvkardgv';
  const uniBridgeEndpoint = 'https://formspree.io/f/xpprakre';
  const states = new WeakMap();

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (states.has(form)) return;

    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    for (const field of form.querySelectorAll('input[required], textarea[required]')) {
      if (!field.disabled && !field.value.trim()) {
        field.setCustomValidity('Please complete this field.');
        field.addEventListener('input', () => field.setCustomValidity(''), { once: true });
      }
    }
    if (!form.reportValidity()) return;
    const endpoint = form.elements.namedItem('source').value === 'UniBridge Education'
      ? uniBridgeEndpoint
      : groupEndpoint;
    if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
      status.textContent = 'Online submissions are unavailable. Please use the contact email.';
      return;
    }

    const payload = new FormData(form);
    const label = button.textContent;
    states.set(form, 'pending');
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = 'Sending your inquiry…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', body: payload, headers: { Accept: 'application/json' },
        credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin', signal: controller.signal
      });
      if (!response.ok) {
        status.textContent = response.status === 429
          ? 'The form is receiving too many requests. Please try later or use the contact email.'
          : 'Your inquiry could not be submitted. Please review your details and try again.';
        return;
      }
      await response.json();
      states.set(form, 'sent');
      status.textContent = 'Thank you. Your inquiry has been submitted.';
      const allowNext = () => {
        states.delete(form);
        button.disabled = false;
        status.textContent = '';
        form.removeEventListener('input', allowNext);
        form.removeEventListener('change', allowNext);
      };
      form.addEventListener('input', allowNext);
      form.addEventListener('change', allowNext);
    } catch {
      status.textContent = 'We could not confirm submission. Your details are still here. Check your connection or contact us by email.';
    } finally {
      clearTimeout(timer);
      button.textContent = label;
      if (states.get(form) === 'pending') {
        states.delete(form);
        button.disabled = false;
      }
    }
  }

  window.AHSInquiry = { submit };
  for (const form of document.querySelectorAll('form[data-inquiry]')) {
    form.addEventListener('submit', submit);
    form.querySelector('button[type="submit"]').disabled = false;
  }
})();
