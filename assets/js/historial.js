function filtrar(categoria) {
  const tarjetas = document.querySelectorAll('.history-card');
  const botones = document.querySelectorAll('.filter-btn');

  // Quitar la clase active de los botones y ponerla al presionado
  botones.forEach(btn => btn.classList.remove('active'));
  // Encontrar el botón correspondiente por su onclick
  const btnActivo = document.querySelector(`.filter-btn[onclick*="${categoria}"]`);
  if (btnActivo) btnActivo.classList.add('active');

  tarjetas.forEach(tarjeta => {
    if (categoria === 'todos') {
      tarjeta.style.display = 'block';
    } else {
      if (tarjeta.classList.contains(categoria)) {
        tarjeta.style.display = 'block';
      } else {
        tarjeta.style.display = 'none';
      }
    }
  });

  actualizarContadores();
}

document.getElementById('inputBuscador').addEventListener('keyup', function() {
  const texto = this.value.toLowerCase();
  const tarjetas = document.querySelectorAll('.history-card');

  tarjetas.forEach(tarjeta => {
    const contenido = tarjeta.textContent.toLowerCase();
    if (contenido.includes(texto)) {
      tarjeta.style.display = 'block';
    } else {
      tarjeta.style.display = 'none';
    }
  });

  actualizarContadores();
});

function actualizarContadores() {
  const tarjetas = document.querySelectorAll('.history-card');
  let completados = 0;
  let enTransito = 0;

  tarjetas.forEach(tarjeta => {
    if (tarjeta.style.display !== 'none') {
      if (tarjeta.querySelector('.completed')) completados++;
      if (tarjeta.querySelector('.transit')) enTransito++;
    }
  });

  document.getElementById('cntCompletado').textContent = completados;
  document.getElementById('cntTransito').textContent = enTransito;
}

actualizarContadores();