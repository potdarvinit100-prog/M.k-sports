/* ============================================================
   M.K. Pro Sports — Main scripts
   ============================================================ */
(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var body = document.body;
  var header = document.querySelector(".site-header");

  /* ---------- Mobile menu ---------- */
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.querySelectorAll(".mobile-menu a").forEach(function (link) {
      link.addEventListener("click", function () {
        body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Sticky header shadow ---------- */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 8) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  var currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var file = href.split("#")[0].split("?")[0] || "index.html";
    if (file === currentPath) {
      a.classList.add("is-active");
    }
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Smooth scroll for same-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- Contact / enquiry form ---------- */
  var forms = document.querySelectorAll("form[data-validate]");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var firstError = null;

      form.querySelectorAll("[required]").forEach(function (field) {
        var wrap = field.closest(".form-field");
        var value = field.value.trim();
        var ok = true;

        if (!value) {
          ok = false;
        } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          ok = false;
        } else if (field.tagName === "INPUT" && field.name === "phone" && !/^[+0-9\s-]{7,15}$/.test(value)) {
          ok = false;
        }

        if (!ok) {
          wrap.classList.add("has-error");
          valid = false;
          if (!firstError) firstError = field;
        } else {
          wrap.classList.remove("has-error");
        }
      });

      if (!valid) {
        if (firstError) {
          firstError.focus();
        }
        return;
      }

      var success = form.querySelector(".form-success");
      if (success) {
        success.classList.add("show");
        success.setAttribute("aria-live", "polite");
        form.reset();
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        field.closest(".form-field").classList.remove("has-error");
      });
    });
  });

  /* ---------- Prefill interest from URL (?product=...) ---------- */
  var params = new URLSearchParams(window.location.search);
  var interest = params.get("product");
  if (interest) {
    var interestField = document.querySelector("#interest");
    if (interestField) {
      interestField.value = interest;
    }
  }

  /* ---------- Product category filter ---------- */
  var filterBar = document.querySelector("[data-filter-bar]");
  if (filterBar) {
    var cards = document.querySelectorAll("[data-filter-card]");
    var chips = filterBar.querySelectorAll("button");

    function applyFilter(value) {
      cards.forEach(function (card) {
        var match = value === "all" || card.getAttribute("data-cat") === value;
        card.style.display = match ? "" : "none";
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) {
          c.classList.remove("is-active");
          c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("is-active");
        chip.setAttribute("aria-pressed", "true");
        applyFilter(chip.getAttribute("data-filter"));
      });
    });
  }
})();
