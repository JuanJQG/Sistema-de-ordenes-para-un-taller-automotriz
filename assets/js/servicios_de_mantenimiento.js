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
