document.addEventListener('DOMContentLoaded', function () {
    // --- 1. Load Data from Step 1 ---
    const step1Data = JSON.parse(localStorage.getItem('booking_step1'));

    if (step1Data) {
        // Populate Service Type
        const summaryServiceType = document.getElementById('summary-service-type');
        if (summaryServiceType) {
            summaryServiceType.textContent = step1Data.serviceName;
        }

        // Populate Duration
        const summaryDuration = document.getElementById('summary-duration');
        if (summaryDuration) {
            let durationText = '';
            const quantity = parseInt(step1Data.quantity, 10);
            
            // Re-implement basic pluralization logic for display
            if (quantity === 1) {
                durationText = `1 ${step1Data.unit}`;
            } else if (quantity === 2) {
                 // Simple dual handling or just use plural
                 durationText = `2 ${step1Data.unit === 'ساعة' ? 'ساعتين' : (step1Data.unit === 'يوم' ? 'يومين' : (step1Data.unit === 'شهر' ? 'شهرين' : 'أسبوعين'))}`;
            } else if (quantity >= 3 && quantity <= 10) {
                durationText = `${quantity} ${step1Data.plural}`;
            } else {
                durationText = `${quantity} ${step1Data.unit}`;
            }
            summaryDuration.textContent = durationText;
        }

        // Populate Prices
        const summaryBasePrice = document.getElementById('summary-base-price');
        const summaryVat = document.getElementById('summary-vat');
        const summaryTotal = document.getElementById('summary-total');

        if (summaryBasePrice) summaryBasePrice.textContent = `${step1Data.basePrice} ر.س`;
        if (summaryVat) summaryVat.textContent = `${step1Data.vat.toFixed(2)} ر.س`;
        if (summaryTotal) summaryTotal.textContent = `${step1Data.total.toFixed(2)} ر.س`;
    }

    // --- 2. Handle Step 2 Interactions ---
    const startDateInput = document.getElementById('start-date');
    const timeDropdown = document.querySelector('.custom-dropdown');
    const notesInput = document.getElementById('notes');
    
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');

    function updateDateDisplay(val) {
        if (!summaryDate) return;
        if (val) {
            // val is usually yyyy-mm-dd
            const parts = val.split('-');
            if (parts.length === 3) {
                 // Display as dd - mm - yyyy
                 summaryDate.textContent = `${parts[2]} - ${parts[1]} - ${parts[0]}`;
            } else {
                 summaryDate.textContent = val;
            }
        } else {
            summaryDate.textContent = '--/--/----';
        }
    }

    // Update Date in Summary
    if (startDateInput) {
        startDateInput.addEventListener('change', function(e) {
            updateDateDisplay(e.target.value);
        });
        
        startDateInput.addEventListener('input', function(e) {
            updateDateDisplay(e.target.value);
        });
    }

    // Update Time in Summary (Custom Dropdown)
    if (timeDropdown && summaryTime) {
        // Listen for the custom event 'dropdown-select'
        timeDropdown.addEventListener('dropdown-select', function(e) {
            if (e.detail && e.detail.text) {
                summaryTime.textContent = e.detail.text.trim();
            }
        });
    }

    // --- 3. Save Data on Submit ---
    const form = document.getElementById('booking-step2-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            const selectedTimeText = summaryTime ? (summaryTime.textContent !== '--:--' ? summaryTime.textContent : '') : '';
            
            const bookingStep2 = {
                startDate: startDateInput ? startDateInput.value : '',
                startTime: selectedTimeText,
                notes: notesInput ? notesInput.value : ''
            };

            localStorage.setItem('booking_step2', JSON.stringify(bookingStep2));
        });
    }
});

// Initialize validation
if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.next-step-btn',
        inputs: ['#start-date'],
        dropdowns: ['.custom-dropdown']
    });
}
