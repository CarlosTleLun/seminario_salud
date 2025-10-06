 const header = document.querySelector('header');
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');
    const menuLinks = document.querySelectorAll('#menu a');
    const closeMenuBtn = document.getElementById('close-menu');

    // Header fijo con sombra solo al hacer scroll
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.position = 'fixed';
        header.style.top = '0';  // se queda pegado al top cuando se hace scroll
        header.style.left = '0';
        header.style.width = '100%';
        header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
      } else {
        header.style.position = 'fixed';
        header.style.top = '60px'; // debajo de la top-bar (ajusta según altura real)
        header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
      }
    });

    // Toggle menú hamburguesa
    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en cualquier enlace del menú
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
      });
    });

    // Botón para cerrar menú
    closeMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      menu.classList.remove('active');
    });