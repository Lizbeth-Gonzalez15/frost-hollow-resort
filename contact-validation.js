/* ==========================================================
   Frost Hollow Family Resort - contact form validation
   Final Deliverable: JavaScript form validation
   - Capitalizes the first letter of First Name, Last Name and City
   - Validates ZIP code (12345 or 12345-6789)
   - Validates email address format
   - Checks required fields, phone format, dates and guest counts
   ========================================================== */
(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) { return; }

  var summary = document.getElementById("form-summary");

  // Regular expressions used for validation
  var NAME_RE  = /^[A-Za-zÀ-ÿ' \-]{2,40}$/;
  var CITY_RE  = /^[A-Za-zÀ-ÿ.' \-]{2,50}$/;
  var ZIP_RE   = /^\d{5}(-\d{4})?$/;
  var EMAIL_RE = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/;
  var PHONE_RE = /^\(?\d{3}\)?[\-. ]?\d{3}[\-. ]?\d{4}$/;

  /* ---------- helpers ---------- */

  // "mary ann" -> "Mary Ann", "smith-jones" -> "Smith-Jones", "o'neil" -> "O'Neil".
  // Only the first letter of each part is changed; the rest stays as typed (so "McDonald" is kept).
  function capitalizeFirstLetters(value) {
    return value
      .trim()
      .replace(/\s+/g, " ")
      .replace(/(^|[\s\-'])([a-zà-ÿ])/g, function (match, sep, letter) {
        return sep + letter.toUpperCase();
      });
  }

  function setError(field, message) {
    var errorEl = document.getElementById(field.id + "-error");
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
    field.setAttribute("aria-invalid", "true");
    if (errorEl) { errorEl.textContent = message; }
    return false;
  }

  function setValid(field) {
    var errorEl = document.getElementById(field.id + "-error");
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    field.removeAttribute("aria-invalid");
    if (errorEl) { errorEl.textContent = ""; }
    return true;
  }

  function clearState(field) {
    var errorEl = document.getElementById(field.id + "-error");
    field.classList.remove("is-invalid", "is-valid");
    field.removeAttribute("aria-invalid");
    if (errorEl) { errorEl.textContent = ""; }
  }

  function parseDate(value) {
    // value comes from <input type="date"> as YYYY-MM-DD
    var parts = value.split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  /* ---------- individual field validators ---------- */

  var validators = {
    firstName: function (f) {
      f.value = capitalizeFirstLetters(f.value);
      if (f.value === "") { return setError(f, "Please enter your first name."); }
      if (!NAME_RE.test(f.value)) { return setError(f, "First name must be 2-40 letters (spaces, hyphens and apostrophes allowed)."); }
      return setValid(f);
    },

    lastName: function (f) {
      f.value = capitalizeFirstLetters(f.value);
      if (f.value === "") { return setError(f, "Please enter your last name."); }
      if (!NAME_RE.test(f.value)) { return setError(f, "Last name must be 2-40 letters (spaces, hyphens and apostrophes allowed)."); }
      return setValid(f);
    },

    email: function (f) {
      f.value = f.value.trim();
      if (f.value === "") { return setError(f, "Please enter your email address."); }
      if (!EMAIL_RE.test(f.value)) { return setError(f, "Please enter a valid email address, such as name@example.com."); }
      return setValid(f);
    },

    phone: function (f) {
      f.value = f.value.trim();
      if (f.value === "") { clearState(f); return true; } // optional
      if (!PHONE_RE.test(f.value)) { return setError(f, "Please enter a 10-digit phone number, such as 970-555-0142."); }
      return setValid(f);
    },

    city: function (f) {
      f.value = capitalizeFirstLetters(f.value);
      if (f.value === "") { return setError(f, "Please enter your city."); }
      if (!CITY_RE.test(f.value)) { return setError(f, "City must be 2-50 letters."); }
      return setValid(f);
    },

    state: function (f) {
      if (f.value === "") { return setError(f, "Please choose your state."); }
      return setValid(f);
    },

    zip: function (f) {
      f.value = f.value.trim();
      if (f.value === "") { return setError(f, "Please enter your ZIP code."); }
      if (!ZIP_RE.test(f.value)) { return setError(f, "ZIP code must be 5 digits (80424) or ZIP+4 (80424-1234)."); }
      return setValid(f);
    },

    arrival: function (f) {
      if (f.value === "") { return setError(f, "Please choose an arrival date."); }
      var d = parseDate(f.value);
      var today = new Date(); today.setHours(0, 0, 0, 0);
      if (d < today) { return setError(f, "Arrival date cannot be in the past."); }
      if (f.min && d < parseDate(f.min) || f.max && d > parseDate(f.max)) {
        return setError(f, "We are open November 27, 2026 - April 11, 2027. Please choose a date in the season.");
      }
      return setValid(f);
    },

    departure: function (f) {
      if (f.value === "") { return setError(f, "Please choose a departure date."); }
      var arrival = document.getElementById("arrival");
      var d = parseDate(f.value);
      if (f.max && d > parseDate(f.max)) { return setError(f, "Departure must be on or before April 11, 2027."); }
      if (arrival.value !== "") {
        var a = parseDate(arrival.value);
        var nights = Math.round((d - a) / 86400000);
        if (nights < 1) { return setError(f, "Departure must be after your arrival date."); }
        if (nights < 2) { return setError(f, "Our minimum stay is two nights."); }
      }
      return setValid(f);
    },

    adults: function (f) {
      var n = Number(f.value);
      if (f.value === "" || !Number.isInteger(n) || n < 1 || n > 8) { return setError(f, "Please enter 1 to 8 adults."); }
      return setValid(f);
    },

    children: function (f) {
      if (f.value === "") { f.value = "0"; }
      var n = Number(f.value);
      if (!Number.isInteger(n) || n < 0 || n > 7) { return setError(f, "Please enter 0 to 7 children."); }
      var adults = Number(document.getElementById("adults").value) || 0;
      if (adults + n > 8) { return setError(f, "Our largest cabin sleeps 8. For bigger groups, choose \"Group or school trip\" below."); }
      return setValid(f);
    },

    roomType: function (f) {
      if (f.value === "") { return setError(f, "Please choose a room type (or \"Not sure yet\")."); }
      return setValid(f);
    },

    message: function (f) {
      var len = f.value.trim().length;
      if (len === 0) { return setError(f, "Please type a message."); }
      if (len < 10) { return setError(f, "Your message needs at least 10 characters (" + len + " so far)."); }
      if (len > 1000) { return setError(f, "Please keep your message under 1,000 characters."); }
      return setValid(f);
    }
  };

  function validateReason() {
    var checked = form.querySelector("input[name='reason']:checked");
    var errorEl = document.getElementById("reason-error");
    if (!checked) {
      errorEl.textContent = "Please choose a reason for contacting us.";
      return false;
    }
    errorEl.textContent = "";
    return true;
  }

  /* ---------- live feedback ---------- */

  Object.keys(validators).forEach(function (id) {
    var field = document.getElementById(id);
    if (!field) { return; }
    // validate when the visitor leaves a field (this is also when names/city get capitalized)
    field.addEventListener("blur", function () {
      if (field.value !== "" || field.classList.contains("is-invalid")) {
        validators[id](field);
      }
    });
    // once a field has been flagged, re-check it as the visitor fixes it
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid") && id !== "firstName" && id !== "lastName" && id !== "city") {
        validators[id](field);
      }
    });
  });

  // keep departure in step with arrival
  document.getElementById("arrival").addEventListener("change", function () {
    var dep = document.getElementById("departure");
    if (this.value) {
      var next = parseDate(this.value);
      next.setDate(next.getDate() + 1);
      dep.min = next.getFullYear() + "-" + String(next.getMonth() + 1).padStart(2, "0") + "-" + String(next.getDate()).padStart(2, "0");
    }
    if (dep.value !== "") { validators.departure(dep); }
  });

  form.querySelectorAll("input[name='reason']").forEach(function (r) {
    r.addEventListener("change", validateReason);
  });

  /* ---------- submit ---------- */

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // GitHub Pages is a static host, so we confirm on the page instead of posting

    var errors = [];
    var firstInvalid = null;

    Object.keys(validators).forEach(function (id) {
      var field = document.getElementById(id);
      if (field && !validators[id](field)) {
        var label = form.querySelector("label[for='" + id + "']");
        var errorText = document.getElementById(id + "-error").textContent;
        errors.push({ id: id, label: label ? label.textContent.replace("*", "").trim() : id, text: errorText });
        if (!firstInvalid) { firstInvalid = field; }
      }
    });

    if (!validateReason()) {
      errors.push({ id: "reason", label: "Reason for Contacting Us", text: "Please choose a reason for contacting us." });
      if (!firstInvalid) { firstInvalid = form.querySelector("input[name='reason']"); }
    }

    summary.hidden = false;

    if (errors.length > 0) {
      summary.className = "form-summary error";
      summary.innerHTML = "<strong>Please fix " + errors.length + (errors.length === 1 ? " problem" : " problems") +
        " before sending:</strong><ul>" +
        errors.map(function (e) {
          var target = e.id === "reason" ? "reason-reservation" : e.id;
          return "<li><a href='#" + target + "'>" + e.label + "</a>: " + e.text + "</li>";
        }).join("") + "</ul>";
      summary.scrollIntoView({ behavior: "smooth", block: "center" });
      if (firstInvalid) { firstInvalid.focus({ preventScroll: true }); }
      return;
    }

    var first = document.getElementById("firstName").value;
    var last = document.getElementById("lastName").value;
    var email = document.getElementById("email").value;
    var nights = Math.round((parseDate(document.getElementById("departure").value) - parseDate(document.getElementById("arrival").value)) / 86400000);

    summary.className = "form-summary success";
    summary.innerHTML = "<strong>Thank you, " + escapeHtml(first) + " " + escapeHtml(last) + "!</strong> " +
      "Your request for a " + nights + "-night stay has been received. Our reservations team will reply to " +
      escapeHtml(email) + " within one business day.";
    summary.scrollIntoView({ behavior: "smooth", block: "center" });
    summary.focus({ preventScroll: true });

    form.reset();
    form.querySelectorAll(".is-valid, .is-invalid").forEach(clearState);
  });

  form.addEventListener("reset", function () {
    form.querySelectorAll(".is-valid, .is-invalid").forEach(clearState);
    document.getElementById("reason-error").textContent = "";
    if (summary.classList.contains("error")) { summary.hidden = true; }
  });

  function escapeHtml(text) {
    var div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
