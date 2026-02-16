document.addEventListener('DOMContentLoaded', function () {
    // --- 1. Load Data from Previous Steps ---
    const step1Data = JSON.parse(localStorage.getItem('booking_step1'));
    const step2Data = JSON.parse(localStorage.getItem('booking_step2'));

    // Populate Step 1 Data (Service, Duration, Price)
    if (step1Data) {
        const summaryServiceType = document.getElementById('summary-service-type');
        if (summaryServiceType) summaryServiceType.textContent = step1Data.serviceName;

        const summaryDuration = document.getElementById('summary-duration');
        if (summaryDuration) {
            let durationText = '';
            const quantity = parseInt(step1Data.quantity, 10);
            
            if (quantity === 1) {
                durationText = `1 ${step1Data.unit}`;
            } else if (quantity === 2) {
                 durationText = `2 ${step1Data.unit === 'ساعة' ? 'ساعتين' : (step1Data.unit === 'يوم' ? 'يومين' : (step1Data.unit === 'شهر' ? 'شهرين' : 'أسبوعين'))}`;
            } else if (quantity >= 3 && quantity <= 10) {
                durationText = `${quantity} ${step1Data.plural}`;
            } else {
                durationText = `${quantity} ${step1Data.unit}`;
            }
            summaryDuration.textContent = durationText;
        }

        const summaryBasePrice = document.getElementById('summary-base-price');
        const summaryVat = document.getElementById('summary-vat');
        const summaryTotal = document.getElementById('summary-total');

        if (summaryBasePrice) summaryBasePrice.textContent = `${step1Data.basePrice} ر.س`;
        if (summaryVat) summaryVat.textContent = `${step1Data.vat.toFixed(2)} ر.س`;
        if (summaryTotal) summaryTotal.textContent = `${step1Data.total.toFixed(2)} ر.س`;
    }

    // Populate Step 2 Data (Date, Time)
    if (step2Data) {
        const summaryDate = document.getElementById('summary-date');
        const summaryTime = document.getElementById('summary-time');

        if (summaryDate && step2Data.startDate) {
             const parts = step2Data.startDate.split('-');
             if (parts.length === 3) {
                  summaryDate.textContent = `${parts[2]} - ${parts[1]} - ${parts[0]}`;
             } else {
                  summaryDate.textContent = step2Data.startDate;
             }
        }
        
        if (summaryTime && step2Data.startTime) {
            summaryTime.textContent = step2Data.startTime;
        }
    }

    // --- 2. Handle Step 3 Form Submission ---
    const form = document.getElementById('booking-step3-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            // e.preventDefault(); // Uncomment if you want to handle navigation manually

            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const emailInput = document.getElementById('email');
            const cityDropdown = document.querySelector('.custom-dropdown .dropdown-current'); // Or get selected item
            const neighborhoodInput = document.getElementById('neighborhood');
            const notesInput = document.getElementById('notes');

            const bookingStep3 = {
                name: nameInput ? nameInput.value : '',
                phone: phoneInput ? phoneInput.value : '',
                email: emailInput ? emailInput.value : '',
                city: cityDropdown ? cityDropdown.textContent.trim() : '',
                neighborhood: neighborhoodInput ? neighborhoodInput.value : '',
                notes: notesInput ? notesInput.value : ''
            };

            localStorage.setItem('booking_step3', JSON.stringify(bookingStep3));
        });
    }
});

// Initialize validation
if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.next-step-btn',
        inputs: ['#name', '#phone', '#email', '#neighborhood'],
        dropdowns: ['.custom-dropdown']
    });
}
