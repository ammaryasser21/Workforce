/**
 * Booking Step Form Validation
 * Disables the next button until all required fields have values.
 *
 * Usage:
 *   initBookingValidation({
 *     nextBtnSelector: '.btn.next-step-btn',
 *     inputs:       ['#name', '#phone'],        // required text/email/tel inputs
 *     numberInputs: [{ selector: '#qty', min: 1 }], // required number inputs
 *     radios:       ['service_type'],            // required radio group names
 *     dropdowns:    ['.custom-dropdown'],         // required custom dropdowns
 *     isLink:       false                        // true if next button is an <a> tag
 *   });
 */
function initBookingValidation(config) {
  document.addEventListener('DOMContentLoaded', function () {
    var nextBtn = document.querySelector(config.nextBtnSelector);
    if (!nextBtn) return;

    var isLink = config.isLink || false;

    function validateStep() {
      var isValid = true;

      // Validate text/email/tel inputs
      if (config.inputs) {
        config.inputs.forEach(function (selector) {
          var input = document.querySelector(selector);
          if (!input || input.value.trim() === '') {
            isValid = false;
          }
        });
      }

      // Validate number inputs with min value
      if (config.numberInputs) {
        config.numberInputs.forEach(function (item) {
          var input = document.querySelector(item.selector);
          if (!input || input.value.trim() === '' || parseInt(input.value) < (item.min || 1)) {
            isValid = false;
          }
        });
      }

      // Validate radio groups
      if (config.radios) {
        config.radios.forEach(function (name) {
          var checked = document.querySelector('input[name="' + name + '"]:checked');
          if (!checked) {
            isValid = false;
          }
        });
      }

      // Validate custom dropdowns
      if (config.dropdowns) {
        config.dropdowns.forEach(function (selector) {
          var dropdown = document.querySelector(selector);
          if (!dropdown || !dropdown.querySelector('.dropdown-options li.selected')) {
            isValid = false;
          }
        });
      }

      // Toggle button state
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

    // Listen on text/email/tel inputs
    if (config.inputs) {
      config.inputs.forEach(function (selector) {
        var input = document.querySelector(selector);
        if (input) {
          input.addEventListener('input', validateStep);
          input.addEventListener('change', validateStep);
        }
      });
    }

    // Listen on number inputs
    if (config.numberInputs) {
      config.numberInputs.forEach(function (item) {
        var input = document.querySelector(item.selector);
        if (input) {
          input.addEventListener('input', validateStep);
        }
      });
    }

    // Listen on radio groups
    if (config.radios) {
      config.radios.forEach(function (name) {
        var radios = document.querySelectorAll('input[name="' + name + '"]');
        radios.forEach(function (radio) {
          radio.addEventListener('change', validateStep);
        });
      });
    }

    // Listen on custom dropdowns
    if (config.dropdowns) {
      config.dropdowns.forEach(function (selector) {
        var dropdown = document.querySelector(selector);
        if (dropdown) {
          dropdown.addEventListener('dropdown-select', validateStep);
        }
      });
    }

    // Prevent navigation when link-type button is disabled
    if (isLink) {
      nextBtn.addEventListener('click', function (e) {
        if (nextBtn.classList.contains('disabled')) {
          e.preventDefault();
        }
      });
    }

    // Prevent form submission when disabled
    var form = document.querySelector('.booking-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        if (nextBtn.disabled) {
          e.preventDefault();
        }
      });
    }

    // Run initial validation
    validateStep();
  });
}
