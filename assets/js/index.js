document.addEventListener("DOMContentLoaded", function () {
  // 1. AÑO ACTUAL EN FOOTER
  // Actualiza automáticamente el año del copyright
  const yearEl = document.querySelector(".copyright");
  if (yearEl) {
    yearEl.textContent = yearEl.textContent.replace(
      /\d{4}/,
      new Date().getFullYear(),
    );
  }

  // 2. SMOOTH SCROLL PARA ANCLAS
  // Desplazamiento suave al click en enlaces internos (#contacto, #servicios, etc.)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 3. RESALTAR ENLACE ACTIVO EN NAV SEGÚN SCROLL
  // Marca qué sección se está viendo
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", function () {
      const scrollPos = window.scrollY + 100;
      sections.forEach(function (section) {
        if (
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          const id = section.getAttribute("id");
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + id,
            );
          });
        }
      });
    });
  }

  // 4. MENÚ HAMBURGUESA BÁSICO (para móvil)
  // Requiere botón .nav-toggle en el HTML
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");
  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      navList.classList.toggle("nav-open");
      navToggle.setAttribute(
        "aria-expanded",
        navList.classList.contains("nav-open"),
      );
    });
    navList.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        navList.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 5. MEJORA VISUAL FORMULARIO
  // Añade clase 'touched' al salir del campo
  const form = document.querySelector(".formulario, .contact-form");
  if (form) {
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("blur", function () {
        this.classList.add("touched");
      });
    });
  }
});

console.log("PitStop Control - JS básico cargado");
