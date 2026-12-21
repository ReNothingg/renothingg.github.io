(() => {
  const form = document.querySelector('.pricing');
  const items = [...form.querySelectorAll('input[type="checkbox"]')];
  const presets = document.querySelector('.presets');
  const purchase = document.querySelector('#purchase');
  const contact = purchase.href;
  const total = form.querySelector('output');

  function updateOrder() {
    const selected = items.filter(item => item.checked);
    const price = selected.reduce((sum, item) => sum + Number(item.value), 0);
    total.value = price + ' $';
    for (const button of presets.querySelectorAll('button')) {
      const current = selected.map(item => item.name).join(' ');
      button.setAttribute('aria-pressed', String(current === button.dataset.items));
    }

    const names = selected.map(item => item.labels[0].querySelector('strong').textContent);
    const draft = ['Здравствуйте! Хочу заказать у вас', ...names.map(name => '• ' + name), 'Итого ' + total.value].join('\n');
    purchase.href = selected.length ? contact + '?text=' + encodeURIComponent(draft) : contact;
    purchase.querySelector('span').textContent = selected.length ? 'Заказать в Telegram' : 'Задать вопрос в Telegram';
  }

  for (const button of presets.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const names = button.dataset.items.split(' ');
      for (const item of items) item.checked = names.includes(item.name);
      updateOrder();
    });
  }
  presets.hidden = false;
  form.addEventListener('change', updateOrder);
  window.addEventListener('pageshow', updateOrder);
  updateOrder();
})();
