
if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.next-step-btn',
        inputs: ['#name', '#phone', '#email', '#neighborhood'],
        dropdowns: ['.custom-dropdown']
    });
}
