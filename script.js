var HELP_KEY = "tcarHelpChoice";

var helpOptions = [
  {
    id: "volunteer",
    label: "Volunteer",
    note: "You chose volunteer. The form will open with that choice filled in."
  },
  {
    id: "foster",
    label: "Foster",
    note: "You chose foster. The form will open with that choice filled in."
  },
  {
    id: "adoption",
    label: "Adoption information",
    note: "You chose adoption information. The form will open with that choice filled in."
  }
];

var fieldRules = [
  {
    id: "name",
    message: "Enter your name.",
    test: function (value) {
      return value.trim().length >= 2;
    }
  },
  {
    id: "email",
    message: "Enter an email like name@email.com.",
    test: function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    }
  }
];

function loadHelpChoice() {
  return localStorage.getItem(HELP_KEY);
}

function saveHelpChoice(choiceId) {
  localStorage.setItem(HELP_KEY, choiceId);
}

function findHelpOption(choiceId) {
  var match = null;
  helpOptions.forEach(function (option) {
    if (option.id === choiceId) {
      match = option;
    }
  });
  return match;
}

function showSavedChoice(choiceId) {
  var result = document.querySelector("#help-result");
  var option = findHelpOption(choiceId);
  if (!result || !option) {
    return;
  }
  result.textContent = option.note;
  document.querySelectorAll(".help-button").forEach(function (button) {
    var chosen = button.getAttribute("data-choice") === choiceId;
    button.classList.toggle("is-chosen", chosen);
    button.setAttribute("aria-pressed", chosen ? "true" : "false");
  });
}

function renderHelpChoices() {
  var box = document.querySelector("#help-choices");
  if (!box) {
    return;
  }
  helpOptions.forEach(function (option) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "help-button";
    button.textContent = option.label;
    button.setAttribute("data-choice", option.id);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", function () {
      saveHelpChoice(option.id);
      showSavedChoice(option.id);
    });
    box.appendChild(button);
  });
  var saved = loadHelpChoice();
  if (saved) {
    showSavedChoice(saved);
  }
}

function applySavedInterest() {
  var interest = document.querySelector("#interest");
  var saved = loadHelpChoice();
  if (!interest || !saved || !findHelpOption(saved)) {
    return;
  }
  interest.value = saved;
}

function showFieldError(fieldId, message) {
  var field = document.querySelector("#" + fieldId);
  var error = document.querySelector("#" + fieldId + "-error");
  if (error) {
    error.textContent = message;
  }
  if (field) {
    field.setAttribute("aria-invalid", message ? "true" : "false");
  }
}

function validateContactForm() {
  var formIsValid = true;
  fieldRules.forEach(function (rule) {
    var field = document.querySelector("#" + rule.id);
    var value = field ? field.value : "";
    if (!rule.test(value)) {
      showFieldError(rule.id, rule.message);
      formIsValid = false;
    } else {
      showFieldError(rule.id, "");
    }
  });
  return formIsValid;
}

function startContactForm() {
  var form = document.querySelector("#interest-form");
  if (!form) {
    return;
  }
  applySavedInterest();
  form.addEventListener("submit", function (event) {
    if (!validateContactForm()) {
      event.preventDefault();
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderHelpChoices();
  startContactForm();
});
