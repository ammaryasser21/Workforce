// Book Step 2 - Validation
if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.next-step-btn',
        inputs: ['#start-date'],
        dropdowns: ['.custom-dropdown']
    });
}
