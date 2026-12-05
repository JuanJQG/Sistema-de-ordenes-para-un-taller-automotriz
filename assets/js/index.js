document.addEventListener("DOMContentLoaded", function () {
  // 1. AÑO ACTUAL EN FOOTER
  // Actualiza automáticamente el año del copyright
  const copyright = document.querySelector(".copyright");
  if (copyright) {
    copyright.textContent = copyright.textContent.replace(
      /\d{4}/,
      new Date().getFullYear(),
    );
  }

  // 2. SMOOTH SCROLL PARA ANCLAS
  // Desplazamiento suave al hacer clic en enlaces internos con anclas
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

  // 3. RESALTAR ENLACE ACTIVO EN NAVEGACIÓN DE SECCIONES
  // Marca qué sección de la página de Inicio se está viendo
  const sections = document.querySelectorAll("section[id]");
  const sectionLinks = document.querySelectorAll(
    '.section-nav-link[href^="#"]',
  );

  function updateActiveSection() {
    const scrollPos = window.scrollY + 100;
    let currentId = sections[0].getAttribute("id");

    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });

    // Al llegar al final, mantiene activa la última sección
    const pageBottom = window.innerHeight + window.scrollY;
    if (pageBottom >= document.documentElement.scrollHeight - 2) {
      currentId = sections[sections.length - 1].getAttribute("id");
    }

    sectionLinks.forEach(function (link) {
      const isActive = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (sections.length && sectionLinks.length) {
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);
  }

  // 4. MENÚ HAMBURGUESA PARA MÓVIL
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");
  if (navToggle && navList) {
    const nav = navToggle.closest(".nav");
    if (nav) nav.classList.add("nav-ready");

    function closeMenu() {
      navList.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", function () {
      const isOpen = navList.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navList.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navList.classList.contains("nav-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  // 5. RETROALIMENTACIÓN VISUAL EN FORMULARIOS
  // Añade la clase touched al salir de cada campo
  const formFields = document.querySelectorAll(
    ".formulario input, .formulario select, .formulario textarea, " +
      ".contact-form input, .contact-form select, .contact-form textarea",
  );

  formFields.forEach(function (field) {
    field.addEventListener("blur", function () {
      field.classList.add("touched");
    });
  });

  // Limpia los estilos de validación al restablecer el formulario
  document
    .querySelectorAll(".formulario, .contact-form")
    .forEach(function (form) {
      form.addEventListener("reset", function () {
        window.setTimeout(function () {
          form.querySelectorAll(".touched").forEach(function (field) {
            field.classList.remove("touched");
          });
        }, 0);
      });
    });
});
