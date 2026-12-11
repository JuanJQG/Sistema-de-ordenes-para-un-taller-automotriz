const precioAceite = 120;
const precioFrenos = 85;
const precioAlineacion = 95;
const precioMotor = 180;
const precioSuspension = 110;

// El mantenimiento general es un paquete con los cinco servicios.
const precioGeneral =
  precioAceite + precioFrenos + precioAlineacion + precioMotor + precioSuspension;

// ===== Promoción: una sola regla para la tarjeta y el cotizador =====
const promocionActiva = true;
const porcentajeDescuento = 15;

// Los cinco servicios individuales que forman el paquete.
const serviciosCotizador = [
  { clave: "aceite", nombre: "Cambio de aceite", precio: precioAceite, seleccionado: false },
  { clave: "frenos", nombre: "Revisión de frenos", precio: precioFrenos, seleccionado: false },
  {
    clave: "alineacion",
    nombre: "Alineación y balanceo",
    precio: precioAlineacion,
    seleccionado: false,
  },
  { clave: "motor", nombre: "Afinamiento de motor", precio: precioMotor, seleccionado: false },
  {
    clave: "suspension",
    nombre: "Revisión de suspensión",
    precio: precioSuspension,
    seleccionado: false,
  },
];

const totalServicios = serviciosCotizador.length;

// Calcula descuento, ahorro y total a partir de la cantidad y el subtotal.
// El descuento solo se aplica cuando están los cinco servicios.
function calcularCotizacion(cantidad, subtotal) {
  let porcentaje = 0;
  if (promocionActiva && cantidad === totalServicios) {
    porcentaje = porcentajeDescuento;
  }

  const ahorro = (subtotal * porcentaje) / 100;

  return {
    cantidad: cantidad,
    subtotal: subtotal,
    porcentaje: porcentaje,
    ahorro: ahorro,
    total: subtotal - ahorro,
  };
}

// ===== Precios de las tarjetas =====
document.getElementById("precio-aceite").textContent = precioAceite.toFixed(2);
document.getElementById("precio-frenos").textContent = precioFrenos.toFixed(2);
document.getElementById("precio-alineacion").textContent = precioAlineacion.toFixed(2);
document.getElementById("precio-motor").textContent = precioMotor.toFixed(2);
document.getElementById("precio-suspension").textContent = precioSuspension.toFixed(2);

const tarjetaGeneral = document.querySelector("#tarjeta-general");
tarjetaGeneral.classList.add("recomendada");
const etiquetaPromocion = document.getElementById("etiqueta-recomendada");

// La tarjeta del paquete usa la misma regla que el cotizador.
const paquete = calcularCotizacion(totalServicios, precioGeneral);

if (paquete.porcentaje > 0) {
  document.getElementById("precio-anterior").textContent = paquete.subtotal.toFixed(2);
  document.getElementById("monto-descuento").textContent = paquete.ahorro.toFixed(2);
  tarjetaGeneral.classList.add("con-promocion");
  etiquetaPromocion.textContent = paquete.porcentaje + " % de descuento";
} else {
  etiquetaPromocion.textContent = "Servicio recomendado";
}

document.getElementById("precio-general").textContent = paquete.total.toFixed(2);

// Detalle del paquete: se arma con los mismos cálculos de la tarjeta.
let detallePaquete =
  "Los cinco servicios juntos cuestan S/ " + paquete.total.toFixed(2) + ".";

if (paquete.porcentaje > 0) {
  detallePaquete =
    "Por separado, los cinco servicios suman S/ " + paquete.subtotal.toFixed(2) +
    ". En paquete pagas S/ " + paquete.total.toFixed(2) +
    " y ahorras S/ " + paquete.ahorro.toFixed(2) + ".";
}

// Detalles de cada servicio: lo que incluye, sin repetir la descripción.
const servicios = [
  {
    clave: "aceite",
    nombre: "Cambio de aceite",
    incluye: "Incluye aceite de motor nuevo y cambio del filtro de aceite.",
    abierto: false,
    palabrasClave: [
      "aceite", "cambio de aceite", "cambio", "filtro", "lubricante",
    ],
    visible: true,
  },
  {
    clave: "frenos",
    nombre: "Revisión de frenos",
    incluye: "Incluye la revisión de pastillas, discos y líquido de frenos.",
    abierto: false,
    palabrasClave: [
      "frenos", "freno", "revisión de frenos", "revision de frenos", "revisión", "revision",
      "pastillas", "discos", "líquido de frenos", "liquido de frenos",
    ],
    visible: true,
  },
  {
    clave: "alineacion",
    nombre: "Alineación y balanceo",
    incluye: "Incluye la alineación de la dirección y el balanceo de las cuatro llantas.",
    abierto: false,
    palabrasClave: [
      "alineación", "alineacion", "balanceo", "alineación y balanceo", "alineacion y balanceo",
      "llantas", "llanta", "dirección", "direccion",
    ],
    visible: true,
  },
  {
    clave: "motor",
    nombre: "Afinamiento de motor",
    incluye: "Incluye la revisión de bujías, filtro de aire e inyectores.",
    abierto: false,
    palabrasClave: [
      "motor", "afinamiento", "afinamiento de motor", "revisión", "revision", "bujías", "bujias",
      "filtro", "filtro de aire", "inyectores",
    ],
    visible: true,
  },
  {
    clave: "suspension",
    nombre: "Revisión de suspensión",
    incluye: "Además de los amortiguadores, revisamos rótulas, terminales de dirección y bujes.",
    abierto: false,
    palabrasClave: [
      "suspensión", "suspension", "revisión de suspensión", "revision de suspension", "revisión",
      "revision", "amortiguadores", "rótulas", "rotulas", "bujes", "dirección", "direccion",
    ],
    visible: true,
  },
  {
    clave: "general",
    nombre: "Mantenimiento general",
    incluye: detallePaquete,
    abierto: false,
    palabrasClave: [
      "mantenimiento general", "general", "paquete", "promoción", "promocion", "descuento",
      "recomendado",
    ],
    visible: true,
  },
];

// Recorremos el array para preparar el botón de cada tarjeta.
for (let i = 0; i < servicios.length; i++) {
  const servicio = servicios[i];
  const boton = document.getElementById("boton-detalles-" + servicio.clave);
  const detalles = document.getElementById("detalles-" + servicio.clave);

  detalles.textContent = servicio.incluye;

  boton.addEventListener("click", function () {
    detalles.classList.toggle("visible");

    if (servicio.abierto) {
      servicio.abierto = false;
      boton.textContent = "Ver detalles";
    } else {
      servicio.abierto = true;
      boton.textContent = "Ocultar detalles";
    }
  });
}

// ===== Cotizador personalizado =====
// Usa los cinco servicios de serviciosCotizador. El mantenimiento general
// no se suma aparte: es el paquete que se forma al elegir los cinco.
const resumenCotizador = document.getElementById("resumen-cotizador");
let paqueteCompleto = false;
let cotizacionActual = calcularCotizacion(0, 0);

document.getElementById("cotizador-porcentaje").textContent = porcentajeDescuento;
document.getElementById("total-servicios").textContent = totalServicios;

// Recalcula la cotización cada vez que cambia la selección.
function actualizarCotizacion() {
  let cantidad = 0;
  let subtotal = 0;

  for (let i = 0; i < totalServicios; i++) {
    if (serviciosCotizador[i].seleccionado) {
      cantidad = cantidad + 1;
      subtotal = subtotal + serviciosCotizador[i].precio;
    }
  }

  // Misma regla de promoción que la tarjeta del paquete.
  cotizacionActual = calcularCotizacion(cantidad, subtotal);
  const faltan = totalServicios - cantidad;

  document.getElementById("cantidad-seleccionada").textContent = cantidad;
  document.getElementById("resumen-subtotal").textContent =
    "S/ " + cotizacionActual.subtotal.toFixed(2);
  document.getElementById("resumen-descuento").textContent =
    cotizacionActual.porcentaje + " %";
  document.getElementById("resumen-ahorro").textContent =
    "S/ " + cotizacionActual.ahorro.toFixed(2);
  document.getElementById("resumen-precio").textContent =
    "S/ " + cotizacionActual.total.toFixed(2);

  const estado = document.getElementById("resumen-estado");
  if (cantidad === 0) {
    estado.textContent = "Elige al menos un servicio para empezar.";
  } else if (cotizacionActual.porcentaje > 0) {
    estado.textContent =
      "¡Paquete completo! Se aplicó el " + cotizacionActual.porcentaje + " % de descuento.";
  } else if (faltan === 1) {
    estado.textContent =
      "Agrega 1 servicio más para obtener el " + porcentajeDescuento + " % de descuento.";
  } else {
    estado.textContent =
      "Agrega " + faltan + " servicios más para obtener el " + porcentajeDescuento + " % de descuento.";
  }

  // Resalta el resumen solo cuando el paquete pasa de incompleto a completo o al revés.
  const completoAhora = cotizacionActual.porcentaje > 0;
  if (completoAhora !== paqueteCompleto) {
    resumenCotizador.classList.toggle("con-descuento");
    paqueteCompleto = completoAhora;
  }

  // Cada cambio queda guardado en el navegador.
  guardarSeleccion();

  // Si la selección cambió, el aviso anterior ya no sirve.
  ocultarAviso();
}

// ===== Guardar y recuperar la selección (localStorage + JSON) =====
const claveCotizacion = "cotizacion_servicios";

// Guarda un array con las claves marcadas, por ejemplo ["aceite","frenos"].
function guardarSeleccion() {
  const claves = [];
  for (let i = 0; i < totalServicios; i++) {
    if (serviciosCotizador[i].seleccionado) {
      claves.push(serviciosCotizador[i].clave);
    }
  }
  localStorage.setItem(claveCotizacion, JSON.stringify(claves));
}

// Al abrir la página, vuelve a marcar los servicios guardados.
function restaurarSeleccion() {
  const guardado = localStorage.getItem(claveCotizacion);

  if (guardado !== null) {
    const claves = JSON.parse(guardado);
    for (let i = 0; i < claves.length; i++) {
      for (let j = 0; j < totalServicios; j++) {
        if (serviciosCotizador[j].clave === claves[i]) {
          marcarServicio(serviciosCotizador[j]);
        }
      }
    }
  }
}

// Marca un servicio. Si ya estaba marcado, no hace nada (no se desmarca ni se duplica).
function marcarServicio(servicio) {
  if (servicio.seleccionado === false) {
    servicio.seleccionado = true;
    document.getElementById("opcion-" + servicio.clave).classList.toggle("seleccionado");
  }
}

// Desmarca un servicio. Si ya estaba desmarcado, no hace nada.
function desmarcarServicio(servicio) {
  if (servicio.seleccionado) {
    servicio.seleccionado = false;
    document.getElementById("opcion-" + servicio.clave).classList.toggle("seleccionado");
  }
}

for (let i = 0; i < totalServicios; i++) {
  const servicio = serviciosCotizador[i];

  document.getElementById("opcion-precio-" + servicio.clave).textContent =
    servicio.precio.toFixed(2);

  // Clic en la opción del cotizador: marca o desmarca.
  document.getElementById("opcion-" + servicio.clave).addEventListener("click", function () {
    if (servicio.seleccionado) {
      desmarcarServicio(servicio);
    } else {
      marcarServicio(servicio);
    }
    actualizarCotizacion();
  });

  // Clic en "Cotizar" de la tarjeta: el enlace baja al cotizador
  // y el servicio queda marcado.
  document.getElementById("cotizar-" + servicio.clave).addEventListener("click", function () {
    marcarServicio(servicio);
    actualizarCotizacion();
  });
}

// "Cotizar" del mantenimiento general: marca los cinco servicios.
document.getElementById("cotizar-general").addEventListener("click", function () {
  for (let i = 0; i < totalServicios; i++) {
    marcarServicio(serviciosCotizador[i]);
  }
  actualizarCotizacion();
});

// Limpiar: desmarca todos los servicios.
document.getElementById("boton-limpiar").addEventListener("click", function () {
  for (let i = 0; i < totalServicios; i++) {
    desmarcarServicio(serviciosCotizador[i]);
  }
  actualizarCotizacion();
  quitarCotizacionDeAgenda();
});

// ===== Integración con Agenda tu Cita =====
// Agenda guarda su formulario en localStorage con la clave "borrador_cita"
// y, al abrirse, llena cada campo con ese borrador. Aquí solo escribimos
// el campo "problema"; el resto de datos del cliente no se toca.
const claveBorradorAgenda = "borrador_cita";
const claveResumenEnviado = "cotizacion_enviada";

const aviso = document.getElementById("aviso-agenda");
const botonAgendarCotizacion = document.getElementById("boton-agendar-cotizacion");
let avisoVisible = false;
let esperandoConfirmacion = false;

function mostrarAviso(titulo, resumen) {
  document.getElementById("aviso-titulo").textContent = titulo;
  document.getElementById("aviso-resumen").textContent = resumen;
  if (avisoVisible === false) {
    aviso.classList.toggle("visible");
    avisoVisible = true;
  }
}

function ocultarAviso() {
  if (avisoVisible) {
    aviso.classList.toggle("visible");
    avisoVisible = false;
  }
  esperandoConfirmacion = false;
  botonAgendarCotizacion.textContent = "Agenda tu cita";
}

// Arma el texto: servicios, subtotal, descuento y total.
function armarResumen() {
  let nombres = "";
  for (let i = 0; i < totalServicios; i++) {
    if (serviciosCotizador[i].seleccionado) {
      if (nombres !== "") {
        nombres = nombres + ", ";
      }
      nombres = nombres + serviciosCotizador[i].nombre;
    }
  }

  return (
    "Servicios cotizados: " + nombres +
    ". Subtotal: S/ " + cotizacionActual.subtotal.toFixed(2) +
    ". Descuento: " + cotizacionActual.porcentaje +
    " % (S/ " + cotizacionActual.ahorro.toFixed(2) + ")" +
    ". Total: S/ " + cotizacionActual.total.toFixed(2) + "."
  );
}

// Al limpiar el cotizador: si Agenda todavía tiene nuestra última cotización
// sin cambios, se borra solo ese texto. Los demás datos del cliente se conservan
// y, si el cliente escribió su propia descripción, tampoco se toca.
function quitarCotizacionDeAgenda() {
  const borradorGuardado = localStorage.getItem(claveBorradorAgenda);
  const resumenAnterior = localStorage.getItem(claveResumenEnviado);

  if (borradorGuardado !== null && resumenAnterior !== null) {
    const borrador = JSON.parse(borradorGuardado);

    if (borrador.problema === resumenAnterior) {
      borrador.problema = "";
      localStorage.setItem(claveBorradorAgenda, JSON.stringify(borrador));
    }
  }
}

botonAgendarCotizacion.addEventListener("click", function (evento) {
  if (cotizacionActual.cantidad === 0) {
    // Sin servicios no se continúa.
    evento.preventDefault();
    mostrarAviso("Selecciona al menos un servicio antes de agendar tu cita.", "");
  } else if (esperandoConfirmacion) {
    // Segundo clic: el cliente ya vio el resumen. El enlace abre Agenda.
  } else {
    const resumen = armarResumen();

    // Leemos el borrador de Agenda (si existe) para no perder sus datos.
    let borrador = {};
    const borradorGuardado = localStorage.getItem(claveBorradorAgenda);
    if (borradorGuardado !== null) {
      borrador = JSON.parse(borradorGuardado);
    }

    const problema = borrador.problema;
    const resumenAnterior = localStorage.getItem(claveResumenEnviado);

    // Se escribe solo si el campo está vacío o contiene una cotización
    // nuestra anterior. Así no se duplica ni se borra lo escrito por el cliente.
    if (
      problema === undefined ||
      problema === "" ||
      problema === resumenAnterior ||
      problema === resumen
    ) {
      borrador.problema = resumen;
      localStorage.setItem(claveBorradorAgenda, JSON.stringify(borrador));
      localStorage.setItem(claveResumenEnviado, resumen);
    } else {
      // El cliente ya escribió otra descripción: se conserva y se le
      // muestra el resumen para que lo copie si quiere.
      evento.preventDefault();
      mostrarAviso(
        "Tu borrador de cita ya tiene una descripción escrita por ti y no la cambiaremos. " +
          "Si quieres, copia este resumen en «Descripción del problema»:",
        resumen
      );
      esperandoConfirmacion = true;
      botonAgendarCotizacion.textContent = "Continuar a Agenda tu cita";
    }
  }
});

// Al abrir la página: recupera la selección guardada y calcula.
restaurarSeleccion();
actualizarCotizacion();

// ===== Menú hamburguesa =====
// En celulares, cada clic en el botón muestra u oculta los enlaces.
const botonMenu = document.getElementById("boton-menu");
const menuEnlaces = document.getElementById("menu-enlaces");

botonMenu.addEventListener("click", function () {
  menuEnlaces.classList.toggle("menu-abierto");
});

// ===== Buscador de servicios =====
// Compara lo escrito con las palabras clave de cada servicio.
const campoBuscador = document.getElementById("buscador-servicios");
const mensajeSinResultados = document.getElementById("sin-resultados");
let mensajeVisible = false;

function filtrarServicios() {
  const texto = campoBuscador.value.trim();
  let encontrados = 0;

  for (let i = 0; i < servicios.length; i++) {
    const servicio = servicios[i];
    let coincide = false;

    if (texto === "") {
      // Campo vacío: se muestran todas las tarjetas.
      coincide = true;
    } else {
      for (let j = 0; j < servicio.palabrasClave.length; j++) {
        if (servicio.palabrasClave[j] === texto) {
          coincide = true;
        }
      }
    }

    if (coincide) {
      encontrados++;
    }

    // Solo se cambia la clase cuando la tarjeta debe pasar de visible a oculta o al revés.
    if (coincide !== servicio.visible) {
      document.getElementById("tarjeta-" + servicio.clave).classList.toggle("oculta");
      servicio.visible = coincide;
    }
  }

  // Mensaje cuando ninguna tarjeta coincide.
  let sinResultados = false;

  if (encontrados === 0) {
    sinResultados = true;
    mensajeSinResultados.textContent =
      "No encontramos servicios para «" + texto + "». Prueba con aceite, frenos, llantas o motor.";
  }

  if (sinResultados !== mensajeVisible) {
    mensajeSinResultados.classList.toggle("visible");
    mensajeVisible = sinResultados;
  }
}

// El evento input se dispara con cada letra que se escribe o se borra.
campoBuscador.addEventListener("input", filtrarServicios);

// ===== Servicios favoritos =====
// Cada favorito es un objeto { clave, nombre } guardado en este array.
// Es let porque al eliminar un favorito se reemplaza por un array nuevo.
let favoritos = [];
const listaFavoritos = document.getElementById("lista-favoritos");
const estadoFavoritos = document.getElementById("estado-favoritos");

// Devuelve true si el servicio ya está en favoritos.
function estaEnFavoritos(clave) {
  let encontrado = false;

  for (let i = 0; i < favoritos.length; i++) {
    if (favoritos[i].clave === clave) {
      encontrado = true;
    }
  }

  return encontrado;
}

function agregarFavorito(servicio, botonFavorito) {
  // Revisa si el servicio ya está en la lista para no repetirlo.
  const repetido = estaEnFavoritos(servicio.clave);

  if (repetido) {
    estadoFavoritos.textContent = "«" + servicio.nombre + "» ya está en tus favoritos.";
  } else {
    favoritos.push({ clave: servicio.clave, nombre: servicio.nombre });
    guardarFavoritos();

    // Crea un <li> con el nombre y lo agrega a la lista de la página.
    const elemento = document.createElement("li");
    elemento.textContent = servicio.nombre;
    listaFavoritos.appendChild(elemento);

    // El corazón vacío pasa a lleno.
    botonFavorito.textContent = "♥";

    mostrarCantidadFavoritos();
  }
}

// Quita un servicio: arma un array nuevo con todos los favoritos menos ese.
function quitarFavorito(servicio, botonFavorito) {
  const nuevosFavoritos = [];

  for (let i = 0; i < favoritos.length; i++) {
    if (favoritos[i].clave !== servicio.clave) {
      nuevosFavoritos.push(favoritos[i]);
    }
  }

  favoritos = nuevosFavoritos;
  guardarFavoritos();

  // El corazón lleno vuelve a estar vacío.
  botonFavorito.textContent = "♡";

  dibujarListaFavoritos();
  mostrarCantidadFavoritos();
}

// Vacía la lista de la página y la vuelve a crear desde el array.
function dibujarListaFavoritos() {
  listaFavoritos.textContent = "";

  for (let i = 0; i < favoritos.length; i++) {
    const elemento = document.createElement("li");
    elemento.textContent = favoritos[i].nombre;
    listaFavoritos.appendChild(elemento);
  }
}

function mostrarCantidadFavoritos() {
  if (favoritos.length === 0) {
    estadoFavoritos.textContent =
      "Aún no tienes favoritos. Presiona el ♡ de una tarjeta para guardar el servicio aquí.";
  } else if (favoritos.length === 1) {
    estadoFavoritos.textContent = "Tienes 1 servicio favorito.";
  } else {
    estadoFavoritos.textContent = "Tienes " + favoritos.length + " servicios favoritos.";
  }
}

// ===== Guardar y recuperar favoritos (localStorage + JSON) =====
// Clave propia: no se mezcla con los datos de la agenda ni del cotizador.
const claveFavoritos = "favoritos_servicios";

// Guarda el array completo, por ejemplo [{"clave":"frenos","nombre":"Revisión de frenos"}].
function guardarFavoritos() {
  localStorage.setItem(claveFavoritos, JSON.stringify(favoritos));
}

// Al abrir la página, vuelve a agregar cada favorito guardado.
function restaurarFavoritos() {
  const guardado = localStorage.getItem(claveFavoritos);

  if (guardado !== null) {
    const favoritosGuardados = JSON.parse(guardado);

    for (let i = 0; i < favoritosGuardados.length; i++) {
      // Solo se recupera si la clave corresponde a un servicio de la página.
      for (let j = 0; j < servicios.length; j++) {
        if (servicios[j].clave === favoritosGuardados[i].clave) {
          const botonFavorito = document.getElementById("favorito-" + servicios[j].clave);
          agregarFavorito(servicios[j], botonFavorito);
        }
      }
    }

    // agregarFavorito ya evita duplicados; aquí solo se deja el mensaje con el total.
    if (favoritos.length > 0) {
      mostrarCantidadFavoritos();
    }
  }
}

// Conecta el corazón de cada tarjeta con su servicio.
// Primer clic: agrega (♡ → ♥). Siguiente clic: elimina (♥ → ♡).
for (let i = 0; i < servicios.length; i++) {
  const servicio = servicios[i];
  const botonFavorito = document.getElementById("favorito-" + servicio.clave);

  botonFavorito.addEventListener("click", function () {
    if (estaEnFavoritos(servicio.clave)) {
      quitarFavorito(servicio, botonFavorito);
    } else {
      agregarFavorito(servicio, botonFavorito);
    }
  });
}

// Al abrir o recargar la página: recupera los favoritos guardados.
restaurarFavoritos();
