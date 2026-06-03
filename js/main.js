/* ============================================================
   Casa de Festas Vô Pedrinho — interações
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Ano no rodapé ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    // Fecha ao clicar num link
    nav.addEventListener("click", function (e) {
      if (e.target.classList.contains("nav__link")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Filtro de temas (decoração) ---------- */
  var filters = document.querySelectorAll(".filter");
  var themes = document.querySelectorAll(".theme");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filters.forEach(function (f) {
        f.classList.remove("is-active");
        f.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      themes.forEach(function (t) {
        var show = cat === "all" || t.getAttribute("data-cat") === cat;
        t.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Formulário -> WhatsApp ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var nome = (form.nome.value || "").trim();
      var email = (form.email.value || "").trim();
      var tel = (form.telefone.value || "").trim();
      var cidade = (form.cidade.value || "").trim();
      var msg = (form.mensagem.value || "").trim();

      if (!nome || !tel) {
        if (!nome) form.nome.focus();
        else form.telefone.focus();
        return;
      }

      var linhas = [
        "Olá! Gostaria de um orçamento para uma festa. 🎉",
        "",
        "*Nome:* " + nome,
        tel ? "*Telefone:* " + tel : "",
        email ? "*E-mail:* " + email : "",
        cidade ? "*Cidade:* " + cidade : "",
        msg ? "*Mensagem:* " + msg : ""
      ].filter(Boolean);

      var texto = encodeURIComponent(linhas.join("\n"));
      var url = "https://api.whatsapp.com/send?phone=5519996555549&text=" + texto;
      window.open(url, "_blank", "noopener");
    });
  }
})();
