const form = document.querySelector('#booking-form');
const toast = document.querySelector('.toast');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = new FormData(form).get('name');
  toast.textContent = `谢谢你，${name || '朋友'}！顾问会尽快联系你。`;
  toast.classList.add('show');
  form.reset();
  window.setTimeout(() => toast.classList.remove('show'), 3600);
});
document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav').classList.toggle('mobile-open');
});
