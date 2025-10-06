// Seleccionamos todos los elementos que queremos animar
const elementsToAnimate = document.querySelectorAll(
  '.section-documentacion, .section-memorias, .doc-card, .memoria-card'
);

// Configuramos el Observer
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show-on-scroll');
      // Si no quieres que desaparezcan al salir del viewport, descomenta esto:
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2 // porcentaje visible para activar (20%)
});

// Observamos cada elemento
elementsToAnimate.forEach(el => observer.observe(el));

