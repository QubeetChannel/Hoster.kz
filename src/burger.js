document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.header__menu-burger-button');
  const burger = document.querySelector('.burger');

  if (!button || !burger) return;

  button.addEventListener('click', () => {
    burger.classList.toggle('burger--open');
  });
});
