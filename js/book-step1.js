document.addEventListener('DOMContentLoaded', function () {
    // Service Configuration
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

    // DOM Elements
    const durationInput = document.getElementById('duration-input');
    const durationLabel = document.getElementById('duration-label');
    const serviceTypeRadios = document.querySelectorAll('input[name="service_type"]');
    
    // Summary Elements
    const summaryServiceType = document.getElementById('summary-service-type');
    const summaryDuration = document.getElementById('summary-duration');
    const summaryBasePrice = document.getElementById('summary-base-price');
    const summaryVat = document.getElementById('summary-vat');
    const summaryTotal = document.getElementById('summary-total');

    // State
    let currentService = 'weekly'; // Default
    let quantity = 4; // Default

    // Initialize
    function init() {
        // Add event listeners
        serviceTypeRadios.forEach(radio => {
            radio.addEventListener('change', handleServiceChange);
        });

        if (durationInput) {
            durationInput.addEventListener('input', handleQuantityChange);
            // Initialize quantity from input if present
            quantity = parseInt(durationInput.value) || 1;
        }

        // Check initial checked radio
        const checkedRadio = document.querySelector('input[name="service_type"]:checked');
        if (checkedRadio) {
            currentService = checkedRadio.value;
            // Update initial state from DOM
            updateUI();
        }
    }

    // Handle Service Type Change
    function handleServiceChange(e) {
        currentService = e.target.value;
        const config = services[currentService];
        
        // Update Label
        if (durationLabel) {
            durationLabel.textContent = config.label;
        }

        // Update Input Constraints
        if (durationInput) {
            durationInput.min = config.min;
            // Reset quantity to min if current is less than min, or keep current
            if (quantity < config.min) {
                quantity = config.min;
                durationInput.value = quantity;
            }
        }

        updateUI();
    }

    // Handle Quantity Change
    function handleQuantityChange(e) {
        const val = parseInt(e.target.value);
        const config = services[currentService];

        if (val >= config.min) {
            quantity = val;
            updateUI();
        } else if (e.target.value !== '') {
            // Optional: enforce min immediately or validate on blur
            // quantity = config.min;
        }
    }

    // Update UI Calculation
    function updateUI() {
        const config = services[currentService];
        
        // Calculate Totals
        const basePrice = config.price * quantity;
        const vat = basePrice * 0.15;
        const total = basePrice + vat;

        // Update Summary
        if (summaryServiceType) summaryServiceType.textContent = config.name;
        
        // Format Duration Text (Handle pluralization simply for now)
        let durationText = `${quantity} ${quantity > 10 ? config.unit : config.plural}`;
        if (quantity === 1) durationText = `1 ${config.unit}`;
        if (quantity === 2) durationText = `2 ${config.plural}`; // In Arabic dual is usually different, but keeping simple for now or using general plural
        // Better Arabic pluralization:
        if (quantity === 1) durationText = `1 ${config.unit}`;
        else if (quantity === 2) durationText = `2 ${config.unit === 'ساعة' ? 'ساعتين' : (config.unit === 'يوم' ? 'يومين' : (config.unit === 'شهر' ? 'شهرين' : 'أسبوعين'))}`;
        else if (quantity >= 3 && quantity <= 10) durationText = `${quantity} ${config.plural}`;
        else durationText = `${quantity} ${config.unit}`; // 11+ often singular accusative in Arabic, using unit as singular or plural depends, but 'unit' is singular form here.
        // Let's refine based on typical usage:
        // 1 day: 1 يوم
        // 2 days: 2 يومين
        // 3-10 days: 3 أيام
        // 11+ days: 11 يوم
        
        // Using the config provided:
        if (quantity === 1) {
            durationText = `1 ${config.unit}`;
        } else if (quantity === 2) {
             // hardcoded duals for simplicity
             const duals = {
                 'يوم': 'يومين',
                 'ساعة': 'ساعتين',
                 'شهر': 'شهرين',
                 'أسبوع': 'أسبوعين'
             };
             durationText = `2 ${duals[config.unit]}`;
        } else if (quantity >= 3 && quantity <= 10) {
            durationText = `${quantity} ${config.plural}`;
        } else {
             // For 11+, typically singular
             durationText = `${quantity} ${config.unit}`;
             if (config.unit === 'ساعة') durationText = `${quantity} ساعة`; // Specific adjustments if needed
        }

        if (summaryDuration) summaryDuration.textContent = durationText;

        // Format Currency
        if (summaryBasePrice) summaryBasePrice.textContent = `${basePrice} ر.س`;
        if (summaryVat) summaryVat.textContent = `${vat.toFixed(2)} ر.س`;
        if (summaryTotal) summaryTotal.textContent = `${total.toFixed(2)} ر.س`;
    }

    // Run Initialization
    init();
});
