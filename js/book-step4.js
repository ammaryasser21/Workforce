document.addEventListener('DOMContentLoaded', function() {
    const paymentRadios = document.querySelectorAll('input[name="payment_method"]');
    const creditCardSection = document.getElementById('credit-card-details');
    const bankTransferSection = document.getElementById('bank-transfer-details');
    
    function updateSections() {
        // Get selected radio if any
        const checked = document.querySelector('input[name="payment_method"]:checked');
        if (!checked) return;
        
        const selected = checked.value;
        
        // Hide all
        if (creditCardSection) creditCardSection.classList.add('hidden');
        if (bankTransferSection) bankTransferSection.classList.add('hidden');
        
        // Show selected
        if (selected === 'credit_card') {
            if (creditCardSection) creditCardSection.classList.remove('hidden');
        } else if (selected === 'bank_transfer') {
            if (bankTransferSection) bankTransferSection.classList.remove('hidden');
        }
    }
    
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', updateSections);
    });
    
    // Initial run
    updateSections();
});

// Initialize Validation
if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.next-step-btn',
        radios: ['payment_method']
    });
}
