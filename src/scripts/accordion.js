document.addEventListener('DOMContentLoaded', () => {
  const accordion = document.querySelector('.accordion');
  if (!accordion) return;

  accordion.addEventListener('click', (e) => {
    const button = e.target.closest('.accordion__item-title button');
    if (!button) return;

    const item = button.closest('.accordion__item');
    if (!item) return;

    const image = item.querySelector('.accordion__item-title-image');
    const text = item.querySelector('.accordion__item-text');

    item.classList.toggle('accordion__item--active');
    image?.classList.toggle('accordion__item-title-image--active');
    text?.classList.toggle('accordion__item-text--active');
  });
});
