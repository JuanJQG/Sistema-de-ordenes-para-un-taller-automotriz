document.addEventListener("DOMContentLoaded", () => {
  const inputBusqueda = document.getElementById("buscar-marca");
  const tarjetasMarca = Array.from(document.querySelectorAll(".brand-card"));
  const marcaSeleccionadaTexto = document.getElementById("marca-seleccionada");
  const btnAgendarMarca = document.getElementById("btn-agendar-marca");
  const grid = document.querySelector(".brands-grid");

  const normalizarTexto = (texto) =>
    (texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();

  const obtenerNombreMarca = (card) => {
    const nombreEl = card.querySelector(".brand-name");
    return (nombreEl ? nombreEl.textContent : card.textContent)
      .replace("✓", "")
      .trim();
  };

  const seleccionarMarca = (card) => {
    tarjetasMarca.forEach((item) => item.classList.remove("selected"));

    if (!card) {
      if (marcaSeleccionadaTexto) {
        marcaSeleccionadaTexto.textContent =
          "Haz clic en una marca para seleccionarla";
      }
      if (btnAgendarMarca) {
        btnAgendarMarca.href = "./AgendaTuCita.html";
        btnAgendarMarca.textContent = "Agendar cita";
        btnAgendarMarca.setAttribute("aria-disabled", "true");
        btnAgendarMarca.classList.remove("is-ready");
      }
      return;
    }

    card.classList.add("selected");
    const nombreLimpio = obtenerNombreMarca(card);

    if (nombreLimpio) {
      if (marcaSeleccionadaTexto) {
        marcaSeleccionadaTexto.textContent = `Marca seleccionada: ${nombreLimpio}`;
      }
      if (btnAgendarMarca) {
        btnAgendarMarca.href = `./AgendaTuCita.html?marca=${encodeURIComponent(nombreLimpio)}`;
        btnAgendarMarca.textContent = `Agendar cita para ${nombreLimpio}`;
        btnAgendarMarca.setAttribute("aria-disabled", "false");
        btnAgendarMarca.classList.add("is-ready");
      }
    }
  };

  let avisoVacio = document.getElementById("sin-resultados");
  if (!avisoVacio && grid) {
    avisoVacio = document.createElement("p");
    avisoVacio.id = "sin-resultados";
    avisoVacio.textContent = "No se encontraron marcas con ese nombre.";
    avisoVacio.className = "no-results-msg";
    avisoVacio.style.display = "none";
    avisoVacio.style.gridColumn = "1 / -1";
    avisoVacio.style.padding = "14px";
    avisoVacio.style.color = "#666666";
    grid.appendChild(avisoVacio);
  }

  if (inputBusqueda) {
    inputBusqueda.addEventListener("input", () => {
      const termino = normalizarTexto(inputBusqueda.value);
      const coincidencias = [];

      tarjetasMarca.forEach((card) => {
        const nombreMarca = normalizarTexto(obtenerNombreMarca(card));
        const coincide = termino === "" || nombreMarca.includes(termino);

        card.classList.toggle("is-hidden", !coincide);
        if (coincide) {
          coincidencias.push(card);
        }
      });

      if (avisoVacio) {
        avisoVacio.style.display =
          coincidencias.length === 0 ? "block" : "none";
      }

      if (termino !== "" && coincidencias.length === 1) {
        seleccionarMarca(coincidencias[0]);
      } else if (termino === "") {
        seleccionarMarca(null);
      }
    });
  }

  if (btnAgendarMarca) {
    btnAgendarMarca.addEventListener("click", (event) => {
      if (btnAgendarMarca.getAttribute("aria-disabled") === "true") {
        event.preventDefault();
      }
    });
  }

  tarjetasMarca.forEach((card) => {
    card.addEventListener("click", () => {
      seleccionarMarca(card);
    });
  });

  /* Menú hamburguesa */
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");

  if (navToggle && navList) {
    const closeMenu = () => {
      navList.classList.remove("nav-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("nav-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navList.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!navToggle.contains(event.target) && !navList.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navList.classList.contains("nav-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }
});