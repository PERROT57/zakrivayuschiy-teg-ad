// Временный скрипт. Если в прекоде Практикума есть свой — используйте его и проверьте классы в разметке.
const likeButtons = document.querySelectorAll('.card__like-button');
const iconButtons = document.querySelectorAll('.card__icon-button');
const likeIcons = document.querySelectorAll('.like-icon');

function toggleLike(index) {
  const icon = likeIcons[index];
  const text = likeButtons[index].querySelector('.button__text');
  icon.classList.toggle('is-liked');
  text.textContent = icon.classList.contains('is-liked') ? 'Unlike' : 'Like';
}

likeButtons.forEach((button, index) => button.addEventListener('click', () => toggleLike(index)));
iconButtons.forEach((button, index) => button.addEventListener('click', () => toggleLike(index)));

const dialog = document.querySelector('.dialog');
document.querySelector('.save-button').addEventListener('click', () => dialog.showModal());
