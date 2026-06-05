document.addEventListener('DOMContentLoaded', function () {

  const items = document.querySelectorAll('#carouselExample .carousel-item');
  const indicators = document.querySelectorAll('#carouselExample .carousel-indicators button');
  let current = 0;
  let timer = null;

  // Estilos base directamente por JS (evita conflictos con style.css)
  items.forEach(function (item) {
    item.style.display = 'none';
    item.style.transition = 'opacity 0.6s ease';
    item.style.opacity = '0';
  });

  // Muestra un slide específico
  function goTo(index) {
    // Ocultar actual
    items[current].style.opacity = '0';
    setTimeout(function () {
      items[current].style.display = 'none';
      items[current].classList.remove('active');
      indicators[current].classList.remove('active');

      // Mostrar nuevo
      current = (index + items.length) % items.length;
      items[current].style.display = 'block';
      setTimeout(function () {
        items[current].style.opacity = '1';
      }, 20);
      items[current].classList.add('active');
      indicators[current].classList.add('active');
    }, 300);
  }

  // Mostrar el primero
  items[0].style.display = 'block';
  setTimeout(function () { items[0].style.opacity = '1'; }, 20);

  // Botones siguiente / anterior
  document.querySelector('.carousel-control-next').addEventListener('click', function () {
    clearInterval(timer);
    goTo(current + 1);
    startAuto();
  });

  document.querySelector('.carousel-control-prev').addEventListener('click', function () {
    clearInterval(timer);
    goTo(current - 1);
    startAuto();
  });

  // Puntitos indicadores
  indicators.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      clearInterval(timer);
      goTo(i);
      startAuto();
    });
  });

  // Avance automático cada 4 segundos
  function startAuto() {
    timer = setInterval(function () {
      goTo(current + 1);
    }, 4000);
  }

  startAuto();

});