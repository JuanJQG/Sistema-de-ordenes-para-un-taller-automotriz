const precioAceite = 120;
const precioFrenos = 85;
const precioAlineacion = 95;
const precioMotor = 180;
const precioSuspension = 110;
const precioGeneral = 250;

document.getElementById("precio-aceite").textContent = precioAceite.toFixed(2);
document.getElementById("precio-frenos").textContent = precioFrenos.toFixed(2);
document.getElementById("precio-alineacion").textContent = precioAlineacion.toFixed(2);
document.getElementById("precio-motor").textContent = precioMotor.toFixed(2);
document.getElementById("precio-suspension").textContent = precioSuspension.toFixed(2);

const tarjetaGeneral = document.querySelector("#tarjeta-general");
tarjetaGeneral.classList.add("recomendada");
document.getElementById("etiqueta-recomendada").textContent = "Servicio recomendado";

// La promoción se evalúa al abrir la página.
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
}

document.getElementById("precio-general").textContent = precioFinal.toFixed(2);
