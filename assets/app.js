const menu = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');
menu?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.textContent = '☰';
}));
const form = document.querySelector('#contactForm');
if (form) {
  const service = new URLSearchParams(location.search).get('service');
  const select = form.elements.namedItem('service');
  if (service && [...select.options].some(o => o.value === service)) select.value = service;
  const feedback = document.querySelector('#feedback');
  const button = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    feedback.style.color = '';
    feedback.textContent = 'Enviando consulta…';
    const data = new FormData(form);
    const clean = value => String(value || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 100);
    data.set('subject', 'Nueva consulta | ' + clean(data.get('name')) + ' | ' + clean(data.get('service')) + ' #' + Date.now());
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: data, headers: {Accept: 'application/json'}
      });
      if (!response.ok) throw new Error('Error al enviar');
      form.reset();
      feedback.style.color = '#287548';
      feedback.textContent = 'Gracias por pensar en Nolié Studio! Hemos recibido tu consulta y nos pondremos en contacto muy pronto.';
    } catch {
      feedback.style.color = '#a83232';
      feedback.textContent = 'No pudimos enviar tu consulta. Por favor, intentá nuevamente.';
    } finally { button.disabled = false; }
  });
}
