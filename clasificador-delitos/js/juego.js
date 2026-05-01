const Juego = (() => {
  const DURACION_SEGUNDOS = 60;
  const VIDAS_INICIALES = 3;
  const PUNTOS_CORRECTO = 10;
  const VELOCIDAD_BASE = 0.38;
  const INTERVALO_APARICION = 2300;
  const MAX_DELITOS_EN_PANTALLA = 5;

  const estado = {
    puntos: 0,
    vidas: VIDAS_INICIALES,
    tiempo: DURACION_SEGUNDOS,
    velocidad: VELOCIDAD_BASE,
    jugando: false,
    animacionId: null,
    temporizadorId: null,
    aparicionId: null,
    delitosActivos: [],
    delitoArrastrado: null,
    ultimoDelito: null,
  };

  const elementos = {
    area: document.getElementById("area-juego"),
    categorias: document.getElementById("categorias"),
    puntos: document.getElementById("puntos"),
    vidas: document.getElementById("vidas"),
    tiempo: document.getElementById("tiempo"),
    mensaje: document.getElementById("mensaje"),
  };

  function iniciar() {
    detenerBucles();
    estado.puntos = 0;
    estado.vidas = VIDAS_INICIALES;
    estado.tiempo = DURACION_SEGUNDOS;
    estado.velocidad = VELOCIDAD_BASE;
    estado.jugando = true;
    estado.delitosActivos = [];
    estado.delitoArrastrado = null;

    renderizarCategorias();
    limpiarDelitos();
    actualizarMarcadores();
    mostrarMensaje("");
    crearDelitoLluvia();
    iniciarTemporizador();
    iniciarLluvia();
    animarLluvia();
  }

  function detenerBucles() {
    cancelAnimationFrame(estado.animacionId);
    clearInterval(estado.temporizadorId);
    clearInterval(estado.aparicionId);
  }

  function renderizarCategorias() {
    elementos.categorias.innerHTML = "";

    CATEGORIAS.forEach((categoria, indice) => {
      const boton = document.createElement("button");
      boton.className = "categoria";
      boton.type = "button";
      boton.dataset.categoria = categoria.id;
      boton.innerHTML = `
        <span class="categoria-numero">${indice + 1}</span>
        <span class="categoria-nombre">${categoria.nombre}</span>
        <span class="categoria-ayuda">${categoria.ayuda}</span>
      `;
      elementos.categorias.appendChild(boton);
    });
  }

  function iniciarLluvia() {
    estado.aparicionId = setInterval(() => {
      if (estado.delitosActivos.length < MAX_DELITOS_EN_PANTALLA) {
        crearDelitoLluvia();
      }
    }, INTERVALO_APARICION);
  }

  function crearDelitoLluvia() {
    if (!estado.jugando) return;

    const delito = obtenerDelitoAleatorio();
    const tarjeta = document.createElement("div");
    const ancho = elementos.area.clientWidth;
    const anchoTarjeta = 218;
    const x = Math.max(8, Math.random() * Math.max(8, ancho - anchoTarjeta - 8));

    tarjeta.className = "delito";
    tarjeta.dataset.categoria = delito.categoria;
    tarjeta.innerHTML = `${delito.nombre}<small>${delito.pista}</small>`;
    tarjeta.style.left = `${x}px`;
    tarjeta.style.top = "-90px";

    const item = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      elemento: tarjeta,
      delito,
      x,
      y: -90,
      velocidad: estado.velocidad + Math.random() * 0.18,
      arrastrando: false,
    };

    tarjeta.addEventListener("pointerdown", (evento) => iniciarArrastre(evento, item));
    elementos.area.appendChild(tarjeta);
    estado.delitosActivos.push(item);
  }

  function limpiarDelitos() {
    estado.delitosActivos.forEach((item) => item.elemento.remove());
    estado.delitosActivos = [];
  }

  function obtenerDelitoAleatorio() {
    let delito = DELITOS[Math.floor(Math.random() * DELITOS.length)];

    if (DELITOS.length > 1) {
      while (delito.nombre === estado.ultimoDelito) {
        delito = DELITOS[Math.floor(Math.random() * DELITOS.length)];
      }
    }

    estado.ultimoDelito = delito.nombre;
    return delito;
  }

  function animarLluvia() {
    if (!estado.jugando) return;

    const limiteInferior = elementos.area.clientHeight + 20;

    estado.delitosActivos.slice().forEach((item) => {
      if (item.arrastrando) return;

      item.y += item.velocidad;
      item.elemento.style.top = `${item.y}px`;

      if (item.y >= limiteInferior) {
        quitarDelito(item);
        perderVida("Un delito cayo sin clasificar.");
      }
    });

    estado.animacionId = requestAnimationFrame(animarLluvia);
  }

  function iniciarArrastre(evento, item) {
    if (!estado.jugando) return;

    evento.preventDefault();
    item.arrastrando = true;
    estado.delitoArrastrado = item;
    item.offsetX = evento.clientX - item.elemento.getBoundingClientRect().left;
    item.offsetY = evento.clientY - item.elemento.getBoundingClientRect().top;
    item.elemento.classList.add("arrastrando");
    item.elemento.setPointerCapture(evento.pointerId);

    item.elemento.addEventListener("pointermove", moverArrastre);
    item.elemento.addEventListener("pointerup", soltarArrastre);
    item.elemento.addEventListener("pointercancel", soltarArrastre);
  }

  function moverArrastre(evento) {
    const item = estado.delitoArrastrado;
    if (!item) return;

    const areaRect = elementos.area.getBoundingClientRect();
    item.x = evento.clientX - areaRect.left - item.offsetX;
    item.y = evento.clientY - areaRect.top - item.offsetY;
    item.elemento.style.left = `${item.x}px`;
    item.elemento.style.top = `${item.y}px`;

    marcarZonaBajoCursor(evento.clientX, evento.clientY);
  }

  function soltarArrastre(evento) {
    const item = estado.delitoArrastrado;
    if (!item) return;

    item.arrastrando = false;
    item.elemento.classList.remove("arrastrando");
    item.elemento.removeEventListener("pointermove", moverArrastre);
    item.elemento.removeEventListener("pointerup", soltarArrastre);
    item.elemento.removeEventListener("pointercancel", soltarArrastre);

    const caja = obtenerCajaBajoCursor(evento.clientX, evento.clientY);
    limpiarEstadosCajas();

    if (caja) {
      clasificarEnCaja(item, caja);
    }

    estado.delitoArrastrado = null;
  }

  function obtenerCajaBajoCursor(x, y) {
    return [...elementos.categorias.querySelectorAll(".categoria")].find((caja) => {
      const rect = caja.getBoundingClientRect();
      return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    });
  }

  function marcarZonaBajoCursor(x, y) {
    limpiarEstadosCajas();
    const caja = obtenerCajaBajoCursor(x, y);
    if (caja) caja.classList.add("zona-activa");
  }

  function limpiarEstadosCajas() {
    elementos.categorias.querySelectorAll(".categoria").forEach((caja) => {
      caja.classList.remove("zona-activa", "zona-correcta", "zona-error");
    });
  }

  function clasificarEnCaja(item, caja) {
    const categoriaElegida = caja.dataset.categoria;

    if (categoriaElegida === item.delito.categoria) {
      estado.puntos += PUNTOS_CORRECTO;
      estado.velocidad += 0.015;
      caja.classList.add("zona-correcta");
      mostrarMensaje("Correcto: el delito entro en su caja legal.", "correcto");
      quitarDelito(item);
    } else {
      const categoriaCorrecta = CATEGORIAS.find(
        (categoria) => categoria.id === item.delito.categoria
      );
      caja.classList.add("zona-error");
      perderVida(`Incorrecto. Era: ${categoriaCorrecta.nombre}.`);
      quitarDelito(item);
    }

    actualizarMarcadores();
    setTimeout(() => {
      caja.classList.remove("zona-correcta", "zona-error");
    }, 420);
  }

  function quitarDelito(item) {
    item.elemento.remove();
    estado.delitosActivos = estado.delitosActivos.filter((activo) => activo.id !== item.id);
  }

  function perderVida(texto) {
    estado.vidas -= 1;
    mostrarMensaje(texto, "error");
    elementos.area.classList.add("sacudida");
    setTimeout(() => elementos.area.classList.remove("sacudida"), 260);
    actualizarMarcadores();

    if (estado.vidas <= 0) {
      finalizar("Te quedaste sin vidas.");
    }
  }

  function iniciarTemporizador() {
    estado.temporizadorId = setInterval(() => {
      estado.tiempo -= 1;
      actualizarMarcadores();

      if (estado.tiempo <= 0) {
        finalizar("Se acabo el tiempo.");
      }
    }, 1000);
  }

  function actualizarMarcadores() {
    elementos.puntos.textContent = estado.puntos;
    elementos.vidas.textContent = estado.vidas;
    elementos.tiempo.textContent = estado.tiempo;
  }

  function mostrarMensaje(texto, tipo = "") {
    elementos.mensaje.textContent = texto;
    elementos.mensaje.className = `mensaje ${tipo}`.trim();
  }

  function finalizar(motivo) {
    if (!estado.jugando) return;

    estado.jugando = false;
    detenerBucles();
    limpiarDelitos();
    Menu.mostrarResultado(estado.puntos, motivo);
  }

  return {
    iniciar,
    detenerBucles,
  };
})();
