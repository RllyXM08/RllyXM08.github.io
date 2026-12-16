// ==========================================================
// main.js : menu, header, active section, scroll animations,
// contact form and "copy email". Starts everything on page load.
// ==========================================================

// Contact form: paste your Formspree form ID here (https://formspree.io, free).
// Example: "xyzabcde". While it is empty, the form opens the visitor's email app instead.
const FORMSPREE_ID = "xwlbqrll";
const CONTACT_EMAIL = "hilqyamupoyi08@gmail.com";

// ---------- Mobile menu ----------
function initMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

// ---------- Header border + active link ----------
function initHeader() {
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const links = [...document.querySelectorAll(".nav__link")];
  const sections = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = "#" + entry.target.id;
      links.forEach(l => {
        const on = l.getAttribute("href") === id;
        l.classList.toggle("is-active", on);
        if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => observer.observe(s));
}

// ---------- Reveal on scroll ----------
let revealObserver = null;
function observeReveal(nodes) {
  if (!("IntersectionObserver" in window)) { nodes.forEach(n => n.classList.add("is-visible")); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
  }
  nodes.forEach(n => revealObserver.observe(n));
}
function initReveal() {
  document.querySelectorAll(".section__head, .featured, .skill-group, .timeline__item, .about__text, .form, .contact-links")
    .forEach(n => n.classList.add("reveal"));
  observeReveal(document.querySelectorAll(".reveal"));
}

// ---------- Contact form ----------
function initForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");

  const rules = {
    name: v => v.trim().length >= 2 ? "" : t("contact.errName"),
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : t("contact.errEmail"),
    message: v => v.trim().length >= 10 ? "" : t("contact.errMessage")
  };

  const check = input => {
    const msg = rules[input.name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("has-error", msg !== "");
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    const err = document.getElementById(input.id + "-error");
    err.textContent = msg;
    if (msg) input.setAttribute("aria-describedby", err.id); else input.removeAttribute("aria-describedby");
    return msg === "";
  };

  form.querySelectorAll("input, textarea").forEach(input => {
    input.addEventListener("blur", () => { if (input.value) check(input); });
    input.addEventListener("input", () => { if (input.closest(".field").classList.contains("has-error")) check(input); });
  });

  // Error messages follow the language switch
  document.addEventListener("languagechange", () => {
    form.querySelectorAll(".has-error input, .has-error textarea").forEach(check);
    status.textContent = "";
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.textContent = "";
    const inputs = [...form.querySelectorAll("input, textarea")];
    const valid = inputs.map(check).every(Boolean);
    if (!valid) { inputs.find(i => i.getAttribute("aria-invalid") === "true").focus(); return; }

    const data = Object.fromEntries(new FormData(form));

    if (!FORMSPREE_ID) {
      // No form service yet: open the visitor's email app with everything filled in
      const subject = encodeURIComponent("Portfolio – " + data.name);
      const body = encodeURIComponent(data.message + "\n\n— " + data.name + " (" + data.email + ")");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      status.style.color = "";
      status.textContent = t("contact.mailto");
      return;
    }

    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    status.style.color = "var(--muted)";
    status.textContent = t("contact.sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.style.color = "";
      status.textContent = t("contact.ok");
    } catch (err) {
      status.style.color = "var(--danger)";
      status.textContent = t("contact.fail");
    } finally {
      button.disabled = false;
    }
  });
}

// ---------- Copy email ----------
function initCopy() {
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add("is-copied");
        btn.setAttribute("aria-label", t("contact.copied"));
        setTimeout(() => { btn.classList.remove("is-copied"); btn.setAttribute("aria-label", t("contact.copy")); }, 2000);
      } catch (e) {
        window.location.href = "mailto:" + btn.dataset.copy;
      }
    });
  });
}

// ---------- CV viewer ----------
// Opens the PDF inside the page. On phones (or browsers without a PDF viewer)
// the PDF opens in a new tab instead, because PDFs don't display well in a frame there.
function initCvViewer() {
  const modal = document.getElementById("cv-modal");
  if (!modal) return;
  const frame = document.getElementById("cv-frame");
  const download = document.getElementById("cv-download");
  const langButtons = modal.querySelectorAll("[data-cv-lang]");
  let lastFocus = null;

  const show = lang => {
    frame.src = CV_FILES[lang] + "#view=FitH";
    download.href = CV_FILES[lang];
    langButtons.forEach(b => {
      const on = b.dataset.cvLang === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  };

  document.querySelectorAll("[data-open-cv]").forEach(btn => {
    btn.addEventListener("click", () => {
      const canEmbed = navigator.pdfViewerEnabled !== false && window.matchMedia("(min-width: 700px)").matches;
      if (!canEmbed) { window.open(CV_FILES[currentLang], "_blank", "noopener"); return; }
      lastFocus = document.activeElement;
      show(currentLang);
      modal.showModal();
    });
  });
  langButtons.forEach(b => b.addEventListener("click", () => show(b.dataset.cvLang)));
  document.getElementById("cv-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => { frame.src = "about:blank"; if (lastFocus) lastFocus.focus(); });
}

// ---------- Start ----------
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "fr" : "en");
  });

  initMenu();
  initHeader();
  initFilters();
  initModal();
  initForm();
  initCopy();
  initCvViewer();
  applyLanguage(currentLang); // draws the project cards too (languagechange event)
  initReveal();
});
