document.addEventListener('DOMContentLoaded', function () {
    // --- 1. Load Data from Previous Steps ---
    const step1Data = JSON.parse(localStorage.getItem('booking_step1'));
    const step2Data = JSON.parse(localStorage.getItem('booking_step2'));
    // const step3Data = JSON.parse(localStorage.getItem('booking_step3')); // Use if needed for display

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

    // --- 2. Handle Payment Method Toggle ---
    const paymentRadios = document.querySelectorAll('input[name="payment_method"]');
    const creditCardSection = document.getElementById('credit-card-details');
    const bankTransferSection = document.getElementById('bank-transfer-details');

    function updateSections() {
        const checked = document.querySelector('input[name="payment_method"]:checked');
        if (!checked) return;

        const selected = checked.value;

        if (creditCardSection) creditCardSection.classList.add('hidden');
        if (bankTransferSection) bankTransferSection.classList.add('hidden');

        if (selected === 'credit_card') {
            if (creditCardSection) creditCardSection.classList.remove('hidden');
        } else if (selected === 'bank_transfer') {
            if (bankTransferSection) bankTransferSection.classList.remove('hidden');
        }
    }

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', updateSections);
    });

    updateSections();

    // --- 3. Handle Form Submission ---
    const form = document.getElementById('booking-step4-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            // Here you would typically send all data to the server
            // const allBookingData = { ...step1Data, ...step2Data, ...step3Data, paymentMethod: ... };
            
            // For now, just clear storage or keep it for the success page
            // localStorage.removeItem('booking_step1');
            // localStorage.removeItem('booking_step2');
            // localStorage.removeItem('booking_step3');
        });
    }
});

// Initialize validation
if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.next-step-btn',
        radios: ['payment_method']
    });
}
