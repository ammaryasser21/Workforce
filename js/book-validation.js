
function initBookingValidation(config) {
  document.addEventListener('DOMContentLoaded', function () {
    var nextBtn = document.querySelector(config.nextBtnSelector);
    if (!nextBtn) return;

    var isLink = config.isLink || false;

    function validateStep() {
      var isValid = true;
      if (config.inputs) {
        config.inputs.forEach(function (selector) {
          var input = document.querySelector(selector);
          if (!input || input.value.trim() === '') {
            isValid = false;
          }
        });
      }
      if (config.numberInputs) {
        config.numberInputs.forEach(function (item) {
          var input = document.querySelector(item.selector);
          if (!input) {
            isValid = false;
            return;
          }
          var inputMin = parseInt(input.getAttribute('min'), 10);
          var minVal = !isNaN(inputMin) ? inputMin : (item.min !== undefined ? item.min : 1);
          minVal = Math.max(1, minVal);
          var numVal = parseInt(input.value, 10);
          if (input.value.trim() === '' || isNaN(numVal) || numVal < minVal || numVal < 1) {
            isValid = false;
          }
        });
      }
      if (config.radios) {
        config.radios.forEach(function (name) {
          var checked = document.querySelector('input[name="' + name + '"]:checked');
          if (!checked) {
            isValid = false;
          }
        });
      }
      if (config.dropdowns) {
        config.dropdowns.forEach(function (selector) {
          var dropdown = document.querySelector(selector);
          if (!dropdown || !dropdown.querySelector('.dropdown-options li.selected')) {
            isValid = false;
          }
        });
      }
      if (isLink) {
        if (isValid) {
          nextBtn.classList.remove('disabled');
        } else {
          nextBtn.classList.add('disabled');
        }
      } else {
        nextBtn.disabled = !isValid;
      }
    }
    if (config.inputs) {
      config.inputs.forEach(function (selector) {
        var input = document.querySelector(selector);
        if (input) {
          input.addEventListener('input', validateStep);
          input.addEventListener('change', validateStep);
        }
      });
    }
    if (config.numberInputs) {
      config.numberInputs.forEach(function (item) {
        var input = document.querySelector(item.selector);
        if (input) {
          input.addEventListener('input', validateStep);
        }
      });
    }
    if (config.radios) {
      config.radios.forEach(function (name) {
        var radios = document.querySelectorAll('input[name="' + name + '"]');
        radios.forEach(function (radio) {
          radio.addEventListener('change', validateStep);
        });
      });
    }
    if (config.dropdowns) {
      config.dropdowns.forEach(function (selector) {
        var dropdown = document.querySelector(selector);
        if (dropdown) {
          dropdown.addEventListener('dropdown-select', validateStep);
        }
      });
    }
    if (isLink) {
      nextBtn.addEventListener('click', function (e) {
        if (nextBtn.classList.contains('disabled')) {
          e.preventDefault();
        }
      });
    }
    var form = document.querySelector('.booking-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        if (nextBtn.disabled) {
          e.preventDefault();
        }
      });
    }
    validateStep();
  });
}
