/* =========================================================
   CONFIGURAÇÃO: edite apenas este bloco para personalizar
   ========================================================= */
const CONFIG = {
  // Formato: código do país + DDD + número, só dígitos. Ex.: 5511999998888
  // O valor abaixo é de demonstração e NÃO é um número real de atendimento.
  whatsappNumber: "5500000000000",
  message: "Olá! Gostaria de conversar com a Almeida & Ribeiro Advocacia."
};

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Links de WhatsApp montados a partir da configuração */
  const waUrl = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(CONFIG.message);
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.href = waUrl;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  /* 2. Telefone ilustrativo usa o mesmo número da configuração */
  document.querySelectorAll("[data-phone]").forEach(function (el) {
    el.href = "tel:+" + CONFIG.whatsappNumber;
  });

  /* 3. Rolagem suave entre seções (respeita "reduzir movimento") */
  document.querySelectorAll("[data-scroll]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      const target = document.querySelector(el.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", el.getAttribute("href"));
    });
  });

  /* 4. Animações leves de entrada, executadas uma única vez */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* 5. Botão flutuante: aparece depois que o visitante rola um pouco */
  const floatBtn = document.querySelector(".wa-float");
  let ticking = false;
  function updateFloat() {
    floatBtn.classList.toggle("is-hidden", window.scrollY < 240);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(updateFloat); ticking = true; }
  }, { passive: true });
  updateFloat();

  /* 6. Ano atual no rodapé */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
