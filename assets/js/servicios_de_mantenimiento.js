const precioAceite = 120;
const precioFrenos = 85;
const precioAlineacion = 95;
const precioMotor = 180;
const precioSuspension = 110;

// El mantenimiento general es un paquete con los cinco servicios.
const precioGeneral =
  precioAceite + precioFrenos + precioAlineacion + precioMotor + precioSuspension;

document.getElementById("precio-aceite").textContent = precioAceite.toFixed(2);
document.getElementById("precio-frenos").textContent = precioFrenos.toFixed(2);
document.getElementById("precio-alineacion").textContent = precioAlineacion.toFixed(2);
document.getElementById("precio-motor").textContent = precioMotor.toFixed(2);
document.getElementById("precio-suspension").textContent = precioSuspension.toFixed(2);

const tarjetaGeneral = document.querySelector("#tarjeta-general");
tarjetaGeneral.classList.add("recomendada");
const etiquetaPromocion = document.getElementById("etiqueta-recomendada");

// La promoción del 15 % se aplica al paquete completo al abrir la página.
const promocionActiva = true;
const porcentajeDescuento = 15;
const precioMinimoPromocion = 200;
let precioFinal = precioGeneral;

if (promocionActiva && precioGeneral >= precioMinimoPromocion) {
  const descuento = (precioGeneral * porcentajeDescuento) / 100;
  precioFinal = precioGeneral - descuento;
  document.getElementById("precio-anterior").textContent = precioGeneral.toFixed(2);
  document.getElementById("monto-descuento").textContent = descuento.toFixed(2);
  tarjetaGeneral.classList.add("con-promocion");
  etiquetaPromocion.textContent = porcentajeDescuento + " % de descuento";
} else {
  etiquetaPromocion.textContent = "Servicio recomendado";
}

document.getElementById("precio-general").textContent = precioFinal.toFixed(2);

// Detalles de cada servicio: un array de objetos.
const servicios = [
  {
    clave: "aceite",
    incluye:
      "Incluye aceite de motor, cambio del filtro de aceite y revisión de los niveles de líquidos.",
    abierto: false,
  },
  {
    clave: "frenos",
    incluye:
      "Incluye revisión de pastillas y discos, control del líquido de frenos y prueba del freno de mano.",
    abierto: false,
  },
  {
    clave: "alineacion",
    incluye:
      "Incluye alineación de las ruedas, balanceo de las cuatro llantas y control de la presión de aire.",
    abierto: false,
  },
  {
    clave: "motor",
    incluye:
      "Incluye cambio de bujías, limpieza de inyectores, revisión del filtro de aire y diagnóstico con escáner.",
    abierto: false,
  },
  {
    clave: "suspension",
    incluye:
      "Incluye revisión de amortiguadores, rótulas, terminales de dirección y bujes de la suspensión.",
    abierto: false,
  },
  {
    clave: "general",
    incluye:
      "Incluye los cinco servicios en una sola visita y un informe final del estado de tu vehículo.",
    abierto: false,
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
// Solo los cinco servicios individuales. El mantenimiento general no se
// suma aparte: es el paquete que se forma al elegir los cinco.
const serviciosCotizador = [
  { clave: "aceite", precio: precioAceite, seleccionado: false },
  { clave: "frenos", precio: precioFrenos, seleccionado: false },
  { clave: "alineacion", precio: precioAlineacion, seleccionado: false },
  { clave: "motor", precio: precioMotor, seleccionado: false },
  { clave: "suspension", precio: precioSuspension, seleccionado: false },
];

const totalServicios = serviciosCotizador.length;
const resumenCotizador = document.getElementById("resumen-cotizador");
let paqueteCompleto = false;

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

  // El descuento solo se aplica con los cinco servicios.
  let porcentaje = 0;
  if (promocionActiva && cantidad === totalServicios) {
    porcentaje = porcentajeDescuento;
  }

  const ahorro = (subtotal * porcentaje) / 100;
  const total = subtotal - ahorro;
  const faltan = totalServicios - cantidad;

  document.getElementById("cantidad-seleccionada").textContent = cantidad;
  document.getElementById("resumen-subtotal").textContent = "S/ " + subtotal.toFixed(2);
  document.getElementById("resumen-descuento").textContent = porcentaje + " %";
  document.getElementById("resumen-ahorro").textContent = "S/ " + ahorro.toFixed(2);
  document.getElementById("resumen-precio").textContent = "S/ " + total.toFixed(2);

  const estado = document.getElementById("resumen-estado");
  if (cantidad === 0) {
    estado.textContent = "Elige al menos un servicio para empezar.";
  } else if (porcentaje > 0) {
    estado.textContent = "¡Paquete completo! Se aplicó el " + porcentaje + " % de descuento.";
  } else if (faltan === 1) {
    estado.textContent =
      "Agrega 1 servicio más para obtener el " + porcentajeDescuento + " % de descuento.";
  } else {
    estado.textContent =
      "Agrega " + faltan + " servicios más para obtener el " + porcentajeDescuento + " % de descuento.";
  }

  // Resalta el resumen solo cuando el paquete pasa de incompleto a completo o al revés.
  const completoAhora = porcentaje > 0;
  if (completoAhora !== paqueteCompleto) {
    resumenCotizador.classList.toggle("con-descuento");
    paqueteCompleto = completoAhora;
  }
}

// Cada opción se marca o desmarca al hacer clic.
for (let i = 0; i < totalServicios; i++) {
  const servicio = serviciosCotizador[i];
  const opcion = document.getElementById("opcion-" + servicio.clave);

  document.getElementById("opcion-precio-" + servicio.clave).textContent =
    servicio.precio.toFixed(2);

  opcion.addEventListener("click", function () {
    opcion.classList.toggle("seleccionado");

    if (servicio.seleccionado) {
      servicio.seleccionado = false;
    } else {
      servicio.seleccionado = true;
    }

    actualizarCotizacion();
  });
}

// Limpiar: desmarca solo las opciones que estaban marcadas.
document.getElementById("boton-limpiar").addEventListener("click", function () {
  for (let i = 0; i < totalServicios; i++) {
    const servicio = serviciosCotizador[i];

    if (servicio.seleccionado) {
      servicio.seleccionado = false;
      document.getElementById("opcion-" + servicio.clave).classList.toggle("seleccionado");
    }
  }

  actualizarCotizacion();
});

// Primer cálculo al abrir la página (todo en cero).
actualizarCotizacion();
