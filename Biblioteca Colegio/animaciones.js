document.addEventListener("DOMContentLoaded", () => {
  // 1. SELECCIÓN DE TODAS LAS CARTAS DEL INDEX
  // Captura las cartas de géneros, de novedades del colegio y los slides del carrusel
  const cartas = document.querySelectorAll('.genero-card, .noticia-card, .carousel-slide');

  // 2. CONFIGURACIÓN DEL EFECTO DE ENTRADA (FADE-IN & RISE)
  // Definimos los estilos iniciales por CSS integrado para que aparezcan desde abajo
  cartas.forEach(carta => {
    carta.style.opacity = "0";
    carta.style.transform = "translateY(30px)";
    carta.style.transition = "opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)";
  });

  // Creamos el observador para detectar cuándo entran las cartas en la pantalla
  const observerOptions = {
    root: null, // usa la pantalla como referencia
    rootMargin: "0px",
    threshold: 0.1 // se activa cuando se ve el 10% de la carta
  };

  const entradaObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Un pequeño delay escalonado (stagger) para que no aparezcan todas juntas
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, index * 50); 

        // Una vez que ya apareció, dejamos de observarla
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Activamos el observador en cada carta
  cartas.forEach(carta => entradaObserver.observe(carta));


  // 3. EFECTOS DINÁMICOS DE MOVIMIENTO (HOVER)
  // Seleccionamos las cartas interactivas (Géneros y Noticias)
  const cartasInteractivas = document.querySelectorAll('.genero-card, .noticia-card');

  cartasInteractivas.forEach(carta => {
    // Aseguramos que tenga una transición suave para el hover sin romper la animación de entrada
    carta.style.transition = "opacity 0.6s ease, transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease, border-color 0.3s ease";

    carta.addEventListener('mouseenter', () => {
      carta.style.transform = "translateY(-6px) scale(1.02)";
      carta.style.boxShadow = "0 12px 32px rgba(26, 39, 68, 0.15)";
      carta.style.borderColor = "var(--gold)"; // Resalta el borde con el dorado que ya usás
    });

    carta.addEventListener('mouseleave', () => {
      carta.style.transform = "translateY(0) scale(1)";
      carta.style.boxShadow = carta.classList.contains('noticia-card') 
        ? "0 2px 12px rgba(26,39,68,0.06)" 
        : "5px 5px 10px rgba(180, 180, 240, 0.205)";
      carta.style.borderColor = carta.classList.contains('noticia-card')
        ? "rgba(201,168,76,0.15)"
        : "rgba(53, 69, 211, 0.15)";
    });
  });
});