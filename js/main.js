/* =========================================================
   Automatización de cotizaciones — comportamiento de la página
   ========================================================= */
(function () {
  "use strict";

  var WSP_NUMBER = "56972432307";

  /* ---------- Año del footer ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Encabezado con sombra al bajar ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menú en celular ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu");

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !e.target.closest(".site-header")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Video: se reproduce solo cuando está a la vista ---------- */
  var video = document.querySelector(".demo-video");
  if (video && "IntersectionObserver" in window) {
    var pausadoPorUsuario = false;
    video.addEventListener("pause", function () {
      // Si la persona lo pausó con los controles, no volver a reproducirlo solo.
      if (!video.dataset.autoPausa) pausadoPorUsuario = true;
      delete video.dataset.autoPausa;
    });
    video.addEventListener("play", function () { pausadoPorUsuario = false; });

    new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting && !pausadoPorUsuario) {
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        } else if (!e.isIntersecting && !video.paused) {
          video.dataset.autoPausa = "1";
          video.pause();
        }
      });
    }, { threshold: 0.4 }).observe(video);
  }

  /* ---------- Visor de capturas ampliadas ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    var lbImg = lightbox.querySelector("img");

    document.querySelectorAll(".shot-img").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var inner = btn.querySelector("img");
        lbImg.src = btn.getAttribute("data-full");
        lbImg.alt = inner ? inner.alt : "";
        lightbox.showModal();
      });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
      lightbox.close();
    });
    // Cerrar al tocar fuera de la imagen
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  } else {
    // Navegadores antiguos: abrir la imagen en otra pestaña
    document.querySelectorAll(".shot-img").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.open(btn.getAttribute("data-full"), "_blank");
      });
    });
  }

  /* ---------- Formulario de contacto (Formspree) ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var statusEl = form.querySelector(".form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var success = document.querySelector(".form-success");

  var messages = {
    nombre: "Escribe tu nombre.",
    negocio: "Escribe el nombre de tu negocio.",
    telefono: "Escribe un teléfono válido (ej: +56 9 1234 5678)."
  };

  function setError(input, msg) {
    var field = input.closest(".field");
    var existing = field.querySelector(".error-msg");
    if (msg) {
      field.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
      if (!existing) {
        existing = document.createElement("span");
        existing.className = "error-msg";
        existing.id = input.id + "-error";
        field.appendChild(existing);
        input.setAttribute("aria-describedby", existing.id);
      }
      existing.textContent = msg;
    } else {
      field.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
      if (existing) existing.remove();
    }
  }

  function validate() {
    var firstInvalid = null;
    ["nombre", "negocio", "telefono"].forEach(function (name) {
      var input = form.elements[name];
      var value = input.value.trim();
      var ok = value.length > 1;
      if (name === "telefono") ok = value.replace(/\D/g, "").length >= 8;
      setError(input, ok ? "" : messages[name]);
      if (!ok && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  // Quitar el error apenas la persona corrige el campo
  form.addEventListener("input", function (e) {
    if (e.target.closest(".field.invalid")) setError(e.target, "");
  });

  function showSuccess() {
    form.hidden = true;
    success.hidden = false;
    success.setAttribute("tabindex", "-1");
    success.focus();
  }

  // Si aún no se ha configurado Formspree, se envían los datos por WhatsApp
  function sendByWhatsApp() {
    var f = form.elements;
    var text =
      "Hola Sebastián, vi tu página y me interesa automatizar mis cotizaciones.\n\n" +
      "Nombre: " + f.nombre.value.trim() + "\n" +
      "Negocio: " + f.negocio.value.trim() + "\n" +
      "Teléfono: " + f.telefono.value.trim() +
      (f.mensaje.value.trim() ? "\nMensaje: " + f.mensaje.value.trim() : "");
    window.open("https://wa.me/" + WSP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
    showSuccess();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    statusEl.textContent = "";
    if (!validate()) return;

    if (form.action.indexOf("TU_ID_FORMSPREE") !== -1) {
      sendByWhatsApp();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando…";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Error " + res.status);
        form.reset();
        showSuccess();
      })
      .catch(function () {
        statusEl.textContent =
          "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por WhatsApp.";
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar mensaje";
      });
  });
})();
