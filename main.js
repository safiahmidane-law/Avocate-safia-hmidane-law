(function () {
  "use strict";
  const STORAGE_KEY = "sh_site_lang";
  const dict = window.SITE_TRANSLATIONS || {};

  function applyLanguage(lang) {
    const target = dict[lang] ? lang : "fr";
    const strings = dict[target];
    document.documentElement.lang = target;
    document.documentElement.dir = target === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (strings && Object.prototype.hasOwnProperty.call(strings, key)) {
        el.textContent = strings[key];
      }
    });

    if (strings && strings.meta_title) document.title = strings.meta_title;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === target;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try { localStorage.setItem(STORAGE_KEY, target); } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    let saved = "fr";
    try { saved = localStorage.getItem(STORAGE_KEY) || "fr"; } catch (e) {}
    applyLanguage(saved);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
    });

    const toggle = document.getElementById("mobileMenuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    const consultForm = document.getElementById("consultationForm");
    const formStatus = document.getElementById("formStatus");
    if (consultForm) {
      consultForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (document.getElementById("clientName")?.value || "").trim();
        const email = (document.getElementById("clientEmail")?.value || "").trim();
        const topic = (document.getElementById("clientTopic")?.value || "").trim();
        const msg = (document.getElementById("clientMessage")?.value || "").trim();
        const subject = encodeURIComponent(`[Demande de consultation] ${topic || name}`);
        const body = encodeURIComponent(
          `Nom / Société: ${name}\nEmail: ${email}\nObjet: ${topic}\n\nRésumé:\n${msg}\n\n---\nNote: Demande soumise sous réserve de vérification des conflits d'intérêts.`
        );
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.textContent = "Ouverture de votre client de messagerie vers safia.hmidane.law@gmail.com. La demande reste soumise à validation préalable.";
        }
        window.location.href = `mailto:safia.hmidane.law@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  });
})();
