document.addEventListener('DOMContentLoaded', () => {
  const dots = document.querySelectorAll('.portfolio__dot');
  const slides = document.querySelectorAll('.portfolio__slide');

  if (!dots.length || !slides.length) return;

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = dot.getAttribute('data-dot');
      if (index === null) return;

      slides.forEach((s) => s.classList.remove('portfolio__slide--active'));
      dots.forEach((d) => d.classList.remove('portfolio__dot--active'));

      const slide = document.querySelector(`.portfolio__slide[data-slide="${index}"]`);
      if (slide) slide.classList.add('portfolio__slide--active');
      dot.classList.add('portfolio__dot--active');
    });
  });
});
