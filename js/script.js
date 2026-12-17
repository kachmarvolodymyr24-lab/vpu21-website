// Мобільна навігація
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
// JSON: завантаження даних на хостингу; HTML залишається резервом локально.
if (location.protocol !== 'file:') {
  fetch('data/programs.json').then(response => {
    if (!response.ok) throw new Error('HTTP');
    return response.json();
  }).then(data => {
    const card = document.createElement('article');
    for (const [index, value] of [data.title, data.program, data.degree].entries()) {
      const element = document.createElement(index === 0 ? 'h3' : 'p');
      element.textContent = value;
      card.append(element);
    }
    document.querySelector('#program').replaceChildren(card);
  }).catch(() => {});
}
// Демонстрація перевірки форми без передачі персональних даних.
document.querySelector('#feedback').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#status').textContent = 'Поля заповнено правильно. Повідомлення не надіслано: це демонстраційна форма.';
});
