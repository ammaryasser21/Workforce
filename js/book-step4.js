document.addEventListener('DOMContentLoaded', function () {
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
});

if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.next-step-btn',
        radios: ['payment_method']
    });
}
