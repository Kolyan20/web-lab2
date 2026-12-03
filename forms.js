for (const form of document.forms) {
  const status = form.querySelector('output');
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Учебная форма заполнена. Данные остались в браузере.';
  });
  form.addEventListener('reset', () => { status.textContent = ''; });
}
