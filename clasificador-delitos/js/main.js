document.addEventListener("DOMContentLoaded", () => {
  Menu.configurarEventos({
    iniciarJuego: () => {
      Menu.mostrarPantalla("juego");
      Juego.iniciar();
    },
    volverMenu: () => {
      Juego.detenerBucles();
      Menu.mostrarPantalla("menu");
    },
  });
});
