(function () {
  "use strict";

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Close the mobile menu after choosing a link
  var navEl = document.getElementById("mainNav");
  document.querySelectorAll("#mainNav a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navEl.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navEl).hide();
      }
    });
  });

  // Highlight the nav link for the section in view
  var sections = document.querySelectorAll("main section[id]");
  var links = document.querySelectorAll(".navbar .nav-link");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });

    // Reveal cards as they scroll into view
    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".service, .project, .cert").forEach(function (el) {
      el.classList.add("reveal");
      reveal.observe(el);
    });
  }

  // Certificate preview modal
  var modal = document.getElementById("certModal");
  if (modal) {
    modal.addEventListener("show.bs.modal", function (event) {
      var trigger = event.relatedTarget;
      var img = document.getElementById("certModalImg");
      img.src = trigger.getAttribute("data-img");
      img.alt = trigger.getAttribute("data-title");
      document.getElementById("certModalTitle").textContent = trigger.getAttribute("data-title");
    });
  }

  // Contact form: validates, then opens the visitor's email app addressed to you.
  // (GitHub Pages has no backend, so this uses a mailto link.)
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  var TO_EMAIL = "salmanfarizpr@gmail.com";
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#name");
      var email = form.querySelector("#email");
      var message = form.querySelector("#message");
      var ok = true;
      [name, email, message].forEach(function (f) {
        var valid = f.value.trim() !== "" && (f.type !== "email" || /^\S+@\S+\.\S+$/.test(f.value));
        f.classList.toggle("is-invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) {
        note.textContent = "Please fill in your name, a valid email and a message.";
        return;
      }
      var subject = encodeURIComponent("Website enquiry from " + name.value.trim());
      var body = encodeURIComponent(message.value.trim() + "\n\n" + name.value.trim() + "\n" + email.value.trim());
      note.textContent = "Opening your email app to send the message.";
      window.location.href = "mailto:" + TO_EMAIL + "?subject=" + subject + "&body=" + body;
    });
  }
})();
