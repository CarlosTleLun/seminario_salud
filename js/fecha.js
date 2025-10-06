// Año automático
    document.getElementById('p5-year').textContent = new Date().getFullYear();

    // Suscripción boletín
    function subscribeNewsletter() {
      const email = document.getElementById('p5-email').value.trim();
      const msg = document.getElementById('p5-news-msg');
      if (!email) { msg.textContent = 'Introduce un correo válido.'; return; }
      msg.textContent = '¡Gracias! Te hemos añadido al boletín.';
      document.getElementById('p5-newsform').reset();
      setTimeout(() => msg.textContent = '', 6000);
    }