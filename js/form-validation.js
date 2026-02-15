(function () {
  if (typeof JustValidate === 'undefined') return;

  const createValidator = (formSelector) => {
    const form = document.querySelector(formSelector);
    if (!form) return null;

    return new JustValidate(form, {
      errorFieldCssClass: 'is-invalid',
      errorLabelCssClass: ['validation-error-label', 'error-message'],
      focusInvalidField: true,
      lockForm: true,
      validateOnInput: true,
      validateOnEdge: true,
    });
  };

  const loginValidator = createValidator('#login-form');
  if (loginValidator) {
    loginValidator
      .addField('[name="email"]', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني مطلوب' },
        { rule: 'email', errorMessage: 'الرجاء إدخال بريد إلكتروني صحيح' },
      ])
      .addField('[name="password"]', [
        { rule: 'required', errorMessage: 'كلمة المرور مطلوبة' },
        { rule: 'minLength', value: 6, errorMessage: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' },
      ])
      .onSuccess(() => {
        window.location.href = '../home/index.html';
      });
  }

  const signupValidator = createValidator('#signup-form');
  if (signupValidator) {
    signupValidator
      .addField('[name="email"]', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني مطلوب' },
        { rule: 'email', errorMessage: 'الرجاء إدخال بريد إلكتروني صحيح' },
      ])
      .addField('[name="phone"]', [
        { rule: 'required', errorMessage: 'رقم الجوال مطلوب' },
        {
          rule: 'customRegexp',
          value: /^(05\d{8}|\+9665\d{8}|009665\d{8}|9665\d{8})$/,
          errorMessage: 'رقم الجوال غير صحيح (مثال: 05xxxxxxxx)',
        },
      ])
      .addField('[name="password"]', [
        { rule: 'required', errorMessage: 'كلمة المرور مطلوبة' },
        { rule: 'minLength', value: 6, errorMessage: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' },
      ])
      .addField('[name="confirm_password"]', [
        { rule: 'required', errorMessage: 'إعادة كلمة المرور مطلوبة' },
        {
          validator: (value, fields) =>
            value === (fields['[name="password"]'] && fields['[name="password"]'].elem ? fields['[name="password"]'].elem.value : ''),
          errorMessage: 'كلمتا المرور غير متطابقتين',
        },
      ])
      .onSuccess(() => {
        console.log('Signup form valid');
      });
  }

  const forgetValidator = createValidator('#forget-form');
  if (forgetValidator) {
    forgetValidator
      .addField('[name="email"]', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني مطلوب' },
        { rule: 'email', errorMessage: 'الرجاء إدخال بريد إلكتروني صحيح' },
      ])
      .onSuccess(() => {
        window.location.href = '../reset-message/index.html';
      });
  }

  const contactValidator = createValidator('#contact-form');
  if (contactValidator) {
    contactValidator
      .addField('[name="name"]', [
        { rule: 'required', errorMessage: 'الاسم مطلوب' },
        { rule: 'minLength', value: 3, errorMessage: 'الاسم يجب أن يكون 3 أحرف على الأقل' },
      ])
      .addField('[name="email"]', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني مطلوب' },
        { rule: 'email', errorMessage: 'الرجاء إدخال بريد إلكتروني صحيح' },
      ])
      .addField('[name="phone"]', [
        { rule: 'required', errorMessage: 'رقم الهاتف مطلوب' },
        {
          rule: 'customRegexp',
          value: /^(05\d{8}|\+9665\d{8}|009665\d{8}|9665\d{8})$/,
          errorMessage: 'رقم الهاتف غير صحيح (مثال: 05xxxxxxxx)',
        },
      ])
      .addField('[name="message"]', [
        { rule: 'required', errorMessage: 'الرسالة مطلوبة' },
        { rule: 'minLength', value: 10, errorMessage: 'الرسالة يجب أن تكون 10 أحرف على الأقل' },
      ])
      .onSuccess(() => {
        const isContactPage = window.location.pathname.replace(/\\/g, '/').indexOf('contact') !== -1;
        window.location.href = isContactPage ? '../contact/index.html' : '../contact/index.html';
      });
  }

  const paymentValidator = createValidator('#payment-customer-form');
  if (paymentValidator) {
    paymentValidator
      .addField('[name="cust-name"]', [
        { rule: 'required', errorMessage: 'الاسم الكامل مطلوب' },
        { rule: 'minLength', value: 3, errorMessage: 'الاسم يجب أن يكون 3 أحرف على الأقل' },
      ])
      .addField('[name="cust-email"]', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني مطلوب' },
        { rule: 'email', errorMessage: 'الرجاء إدخال بريد إلكتروني صحيح' },
      ])
      .addField('[name="cust-phone"]', [
        { rule: 'required', errorMessage: 'رقم الجوال مطلوب' },
        {
          rule: 'customRegexp',
          value: /^(05\d{8}|\+9665\d{8}|009665\d{8}|9665\d{8})$/,
          errorMessage: 'يجب أن يبدأ بـ 05 أو +9665 أو 009665 أو 9665 متبوعة بـ 8 أرقام',
        },
      ])
      .addField('[name="cust-password"]', [
        { rule: 'required', errorMessage: 'كلمة المرور مطلوبة' },
        { rule: 'minLength', value: 6, errorMessage: '6 أحرف على الأقل' },
      ])
      .addField('[name="cust-confirm-password"]', [
        { rule: 'required', errorMessage: 'تأكيد كلمة المرور مطلوب' },
        {
          validator: (value, fields) => {
            const pass = fields['[name="cust-password"]']?.elem?.value;
            return value === pass;
          },
          errorMessage: 'كلمتا المرور غير متطابقتين',
        },
      ]);
  }

  const creditCardValidator = createValidator('#credit-card-form');
  if (creditCardValidator) {
    creditCardValidator
      .addField('[name="credit-card-number"]', [
        { rule: 'required', errorMessage: 'رقم البطاقة مطلوب' },
        {
          rule: 'customRegexp',
          value: /^(\d{4}\s?){4}$|^\d{16}$/,
          errorMessage: 'رقم البطاقة غير صحيح',
        },
        { rule: 'maxLength', value: 19, errorMessage: 'لا يزيد عن 16 أرقام' },
        { rule: 'minLength', value: 19, errorMessage: 'يجب أن يكون 16 أرقام' },
      ])
      .addField('[name="credit-card-holder-name"]', [
        { rule: 'required', errorMessage: 'اسم حامل البطاقة مطلوب' },
        { rule: 'minLength', value: 3, errorMessage: 'الاسم يجب أن يكون 3 أحرف على الأقل' },
      ])
      .addField('[name="credit-card-cvv"]', [
        { rule: 'required', errorMessage: 'رقم CVV مطلوب' },
        { rule: 'customRegexp', value: /^\d{3}$/, errorMessage: '3 أرقام فقط' },
        { rule: 'maxLength', value: 3, errorMessage: '3 أرقام فقط' },
        { rule: 'minLength', value: 3, errorMessage: '3 أرقام فقط' },
      ])
      .addField('[name="credit-card-expiry-date"]', [
        { rule: 'required', errorMessage: 'تاريخ الانتهاء مطلوب' }

      ]);
  }

  const stcPayValidator = createValidator('#stc-pay-form');
  if (stcPayValidator) {
    stcPayValidator.addField('[name="stc-mobile"]', [
      { rule: 'required', errorMessage: 'رقم الجوال مطلوب' },
      {
        rule: 'customRegexp',
        value: /^(05\d{8}|\+9665\d{8}|009665\d{8}|9665\d{8})$/,
        errorMessage: 'يجب أن يبدأ بـ 05 أو +9665 أو 009665 أو 9665 متبوعة بـ 8 أرقام',
      },
    ]);
  }

  const profileValidator = createValidator('#profile-form');
  if (profileValidator) {
    profileValidator
      .addField('[name="fullname"]', [
        { rule: 'required', errorMessage: 'الاسم الكامل مطلوب' },
        { rule: 'minLength', value: 3, errorMessage: 'الاسم يجب أن يكون 3 أحرف على الأقل' },
      ])
      .addField('[name="email"]', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني مطلوب' },
        { rule: 'email', errorMessage: 'الرجاء إدخال بريد إلكتروني صحيح' },
      ])
      .addField('[name="phone"]', [
        { rule: 'required', errorMessage: 'رقم الجوال مطلوب' },
        {
          rule: 'customRegexp',
          value: /^(05\d{8}|\+9665\d{8}|009665\d{8}|9665\d{8})$/,
          errorMessage: 'رقم الجوال غير صحيح',
        },
      ])
      .addField('[name="dob"]', [
        { rule: 'required', errorMessage: 'تاريخ الميلاد مطلوب' },
      ])
      .onSuccess((event) => {

        console.log('Profile updated');

      });
  }

  const completeBtn = document.getElementById('complete-order-btn');
  if (completeBtn) {
    completeBtn.addEventListener('click', async (e) => {
      e.preventDefault();

      const isCustomerValid = await paymentValidator.revalidate();
      if (!isCustomerValid) return;

      const activeMethod = document.querySelector('.payment-option.active');
      let isPaymentValid = false;

      if (activeMethod.id === 'credit-card-option') {
        isPaymentValid = await creditCardValidator.revalidate();
      } else if (activeMethod.id === 'stc-pay-option') {
        isPaymentValid = await stcPayValidator.revalidate();
      }

      if (isPaymentValid) {
        window.location.href = '../success/index.html';
      }
    });
  }

  const bookingStep2Validator = createValidator('#booking-step2-form');
  if (bookingStep2Validator) {
    bookingStep2Validator
      .addField('[name="start-date"]', [
        { rule: 'required', errorMessage: 'تاريخ البدء مطلوب' },
      ])
      .onSuccess((e) => {
        e.target.submit();
      });
  }

  const bookingStep3Validator = createValidator('#booking-step3-form');
  if (bookingStep3Validator) {
    bookingStep3Validator
      .addField('[name="name"]', [
        { rule: 'required', errorMessage: 'الاسم الكامل مطلوب' },
        { rule: 'minLength', value: 3, errorMessage: 'الاسم يجب أن يكون 3 أحرف على الأقل' },
      ])
      .addField('[name="phone"]', [
        { rule: 'required', errorMessage: 'رقم الجوال مطلوب' },
        {
          rule: 'customRegexp',
          value: /^(05\d{8}|\+9665\d{8}|009665\d{8}|9665\d{8})$/,
          errorMessage: 'رقم الجوال غير صحيح',
        },
      ])
      .addField('[name="email"]', [
        { rule: 'required', errorMessage: 'البريد الإلكتروني مطلوب' },
        { rule: 'email', errorMessage: 'الرجاء إدخال بريد إلكتروني صحيح' },
      ])
      .onSuccess((e) => {
        e.target.submit();
      });
  }

  const bookingStep4Form = document.querySelector('#booking-step4-form');
  if (bookingStep4Form) {
    const cardNumInput = bookingStep4Form.querySelector('[name="card-number"]');
    if (cardNumInput) {
      const bookingStep4Validator = createValidator('#booking-step4-form');
      if (bookingStep4Validator) {
        const isCardRequired = () => {
          const pm = bookingStep4Form.querySelector('input[name="payment_method"]:checked');
          return pm && pm.value === 'credit_card';
        };
        bookingStep4Validator
          .addField('[name="card-number"]', [
            {
              validator: (value) => {
                if (!isCardRequired()) return true;
                const digits = (value || '').replace(/\s/g, '');
                return digits.length === 16 && /^\d{16}$/.test(digits);
              },
              errorMessage: 'رقم البطاقة غير صحيح (16 رقم)',
            },
          ])
          .addField('[name="card-holder"]', [
            { validator: (value) => !isCardRequired() || (value && value.length >= 3), errorMessage: 'اسم حامل البطاقة مطلوب (3 أحرف على الأقل)' },
          ])
          .addField('[name="card-expiry"]', [
            { validator: (value) => !isCardRequired() || (value && /^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(value)), errorMessage: 'تاريخ الانتهاء MM/YY' },
          ])
          .addField('[name="card-cvv"]', [
            { validator: (value) => !isCardRequired() || (value && /^\d{3}$/.test(value)), errorMessage: 'CVV 3 أرقام فقط' },
          ])
          .onSuccess((e) => { e.target.submit(); });
      }
    } else {
      const bookingStep4Validator = createValidator('#booking-step4-form');
      if (bookingStep4Validator) {
        bookingStep4Validator.onSuccess((e) => { e.target.submit(); });
      }
    }
  }

  const newAddressValidator = createValidator('#new-address-form');
  if (newAddressValidator) {
    newAddressValidator
      .addField('[name="address_label"]', [
        { rule: 'required', errorMessage: 'عنوان المكان مطلوب' },
        { rule: 'minLength', value: 2, errorMessage: 'عنوان المكان قصير جداً' },
      ])
      .addField('[name="neighborhood"]', [
        { rule: 'required', errorMessage: 'الحي مطلوب' },
        { rule: 'minLength', value: 2, errorMessage: 'الحي قصير جداً' },
      ])
      .addField('[name="street"]', [
        { rule: 'required', errorMessage: 'اسم الشارع مطلوب' },
        { rule: 'minLength', value: 2, errorMessage: 'اسم الشارع قصير جداً' },
      ])
      .addField('[name="building"]', [
        { rule: 'required', errorMessage: 'رقم المبنى مطلوب' },
        { rule: 'minLength', value: 1, errorMessage: 'رقم المبنى مطلوب' },
      ])
      .onSuccess(() => {
        document.getElementById('new-address-form-container').style.display = 'none';
      });
  }
})();