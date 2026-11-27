/* ============================================================
   Silverpine University — shared site script (vanilla JS)
   1. Mobile menu toggle
   2. Footer year
   3. Active nav link
   4. Stat count-up animation
   5. Form validation
   Every feature checks that its elements exist first, so the
   same file can load on all five pages without errors.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  /* 1. Mobile menu toggle ------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
  }

  /* 2. Footer year --------------------------------------------- */
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* 3. Active nav link ------------------------------------------ */
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    if (link.getAttribute("href") === page) {
      link.classList.add("active");
    }
  });

  /* 4. Stat count-up -------------------------------------------- */
  var stats = document.querySelectorAll(".stat-number[data-target]");
  function countUp(el) {
    var target = parseInt(el.dataset.target, 10);
    var step = Math.max(1, Math.round(target / 60));
    var current = 0;
    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 20);
  }
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    });
    stats.forEach(function (el) {
      observer.observe(el);
    });
    /* Safety net: if a counter never reaches its final value
       (e.g. the element was never scrolled into view), show it after 2s. */
    setTimeout(function () {
      stats.forEach(function (el) {
        if (el.textContent !== el.dataset.target) {
          el.textContent = el.dataset.target;
        }
      });
    }, 2000);
  } else {
    stats.forEach(countUp);
  }

  /* 5. Form validation ------------------------------------------- */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      var firstInvalid = null;
      form.querySelectorAll("[required]").forEach(function (field) {
        var group = field.closest(".form-group");
        var error = group ? group.querySelector(".error-text") : null;
        var value = field.value.trim();
        var message = "";
        if (!value) {
          message = "This field is required.";
        } else if (field.type === "email" && !emailPattern.test(value)) {
          message = "Please enter a valid email address.";
        }
        if (error) {
          error.textContent = message;
          error.classList.toggle("show", message !== "");
        }
        if (message && !firstInvalid) {
          firstInvalid = field;
        }
      });
      if (firstInvalid) {
        event.preventDefault();
        firstInvalid.focus();
      } else {
        event.preventDefault();
        var status = form.querySelector(".form-status");
        if (status) {
          status.textContent = "Thank you! Your submission has been received (demo only — nothing was sent).";
          status.classList.add("show");
        }
        form.reset();
      }
    });
  });
});