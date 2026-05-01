const Menu = (() => {
  const pantallas = {
    menu: document.getElementById("pantalla-menu"),
    juego: document.getElementById("pantalla-juego"),
    final: document.getElementById("pantalla-final"),
  };

  function mostrarPantalla(nombre) {
    Object.values(pantallas).forEach((pantalla) => {
      pantalla.classList.remove("pantalla-activa");
    });

    pantallas[nombre].classList.add("pantalla-activa");
  }

  function configurarEventos({ iniciarJuego, volverMenu }) {
    document.getElementById("btn-jugar").addEventListener("click", iniciarJuego);
    document.getElementById("btn-reiniciar").addEventListener("click", iniciarJuego);
    document.getElementById("btn-menu").addEventListener("click", volverMenu);
  }

  function mostrarResultado(puntos, motivo) {
    const titulo = document.getElementById("titulo-final");
    const resumen = document.getElementById("resumen-final");

    titulo.textContent = puntos >= 80 ? "Excelente clasificacion" : "Fin del intento";
    resumen.textContent = `${motivo} Puntaje final: ${puntos} puntos.`;
    mostrarPantalla("final");
  }

  return {
    mostrarPantalla,
    configurarEventos,
    mostrarResultado,
  };
})();
