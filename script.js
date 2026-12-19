/* Cobb Strategic Leadership & Behavior Services LLC
   Mobile navigation and contact form delivery. */

(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  var forms = document.querySelectorAll("form[data-form]");

  forms.forEach(function (form) {
    var status = form.querySelector(".form-status");
    var button = form.querySelector('button[type="submit"]');
    var originalLabel = button ? button.textContent : "Send";

    form.addEventListener("submit", function (event) {
      if (!form.checkValidity()) {
        return;
      }

      event.preventDefault();

      if (button) {
        button.disabled = true;
        button.textContent = "Sending...";
      }

      if (status) {
        status.className = "form-status";
        status.textContent = "";
      }

      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = value;
      });

      fetch("https://formsubmit.co/ajax/bransoncobb@cobbllc.net", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      })
        .then(function (response) {
          return response.json().then(function (body) {
            return { ok: response.ok, body: body };
          });
        })
        .then(function (result) {
          var body = result.body || {};
          var success = result.ok && body.success !== "false" && body.success !== false;
          if (!success) {
            throw new Error(body.message || "The form could not be sent.");
          }
          window.location.href = "thank-you.html";
        })
        .catch(function () {
          if (button) {
            button.disabled = false;
            button.textContent = originalLabel;
          }
          if (status) {
            status.className = "form-status is-error is-visible";
            status.innerHTML =
              'We could not send your message right now. Please email <a href="mailto:bransoncobb@cobbllc.net">bransoncobb@cobbllc.net</a> directly.';
          }
        });
    });
  });
})();
