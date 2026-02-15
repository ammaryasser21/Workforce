document.addEventListener('DOMContentLoaded', function () {

    const services = {
        daily: {
            price: 250,
            unit: 'يوم',
            plural: 'أيام',
            label: 'عدد الأيام',
            min: 1,
            name: 'حجز يومي'
        },
        hourly: {
            price: 35,
            unit: 'ساعة',
            plural: 'ساعات',
            label: 'عدد الساعات',
            min: 2,
            name: 'حجز بالساعة'
        },
        monthly: {
            price: 2800,
            unit: 'شهر',
            plural: 'أشهر',
            label: 'عدد الأشهر',
            min: 1,
            name: 'حجز شهري'
        },
        weekly: {
            price: 1500,
            unit: 'أسبوع',
            plural: 'أسابيع',
            label: 'عدد الأسابيع',
            min: 1,
            name: 'حجز أسبوعي'
        }
    };

    const durationInput = document.getElementById('duration-input');
    const durationLabel = document.getElementById('duration-label');
    const serviceTypeRadios = document.querySelectorAll('input[name="service_type"]');

    const summaryServiceType = document.getElementById('summary-service-type');
    const summaryDuration = document.getElementById('summary-duration');
    const summaryBasePrice = document.getElementById('summary-base-price');
    const summaryVat = document.getElementById('summary-vat');
    const summaryTotal = document.getElementById('summary-total');

    let currentService = 'weekly'; // Default
    let quantity = 4; // Default

    function init() {

        serviceTypeRadios.forEach(radio => {
            radio.addEventListener('change', handleServiceChange);
        });

        if (durationInput) {
            durationInput.addEventListener('input', handleQuantityChange);

            quantity = parseInt(durationInput.value) || 1;
        }

        const checkedRadio = document.querySelector('input[name="service_type"]:checked');
        if (checkedRadio) {
            currentService = checkedRadio.value;

            updateUI();
        }
    }

    function handleServiceChange(e) {
        currentService = e.target.value;
        const config = services[currentService];

        if (durationLabel) {
            durationLabel.textContent = config.label;
        }

        if (durationInput) {
            durationInput.min = config.min;

            if (quantity < config.min) {
                quantity = config.min;
                durationInput.value = quantity;
            }
        }

        updateUI();
    }

    function handleQuantityChange(e) {
        const val = parseInt(e.target.value);
        const config = services[currentService];

        if (val >= config.min) {
            quantity = val;
            updateUI();
        } else if (e.target.value !== '') {


        }
    }

    function updateUI() {
        const config = services[currentService];

        const basePrice = config.price * quantity;
        const vat = basePrice * 0.15;
        const total = basePrice + vat;

        if (summaryServiceType) summaryServiceType.textContent = config.name;

        let durationText = `${quantity} ${quantity > 10 ? config.unit : config.plural}`;
        if (quantity === 1) durationText = `1 ${config.unit}`;
        if (quantity === 2) durationText = `2 ${config.plural}`; // In Arabic dual is usually different, but keeping simple for now or using general plural

        if (quantity === 1) durationText = `1 ${config.unit}`;
        else if (quantity === 2) durationText = `2 ${config.unit === 'ساعة' ? 'ساعتين' : (config.unit === 'يوم' ? 'يومين' : (config.unit === 'شهر' ? 'شهرين' : 'أسبوعين'))}`;
        else if (quantity >= 3 && quantity <= 10) durationText = `${quantity} ${config.plural}`;
        else durationText = `${quantity} ${config.unit}`; // 11+ often singular accusative in Arabic, using unit as singular or plural depends, but 'unit' is singular form here.

        if (summaryDuration) summaryDuration.textContent = durationText;

        if (summaryBasePrice) summaryBasePrice.textContent = `${basePrice} ر.س`;
        if (summaryVat) summaryVat.textContent = `${vat.toFixed(2)} ر.س`;
        if (summaryTotal) summaryTotal.textContent = `${total.toFixed(2)} ر.س`;
    }

    init();
});

if (typeof initBookingValidation === 'function') {
    initBookingValidation({
        nextBtnSelector: '.btn.main-button',
        radios: ['service_type'],
        numberInputs: [{ selector: '#duration-input', min: 1 }],
        isLink: true
    });
}
