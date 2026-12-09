/**
 * Yemen Lab — Frontend Form Validation & Interactive Demonstrations
 * Note: All forms validate locally in the browser and provide frontend-only
 * confirmations with optional WhatsApp message handoff. No backend storage.
 */
(function (global) {
  'use strict';

  var WHATSAPP_NUMBER = '967785712799';

  function setError(input, message) {
    if (!input) return;
    input.classList.add('is-invalid');
    var errEl = input.parentElement.querySelector('.form-error');
    if (errEl) errEl.textContent = message;
  }

  function clearError(input) {
    if (!input) return;
    input.classList.remove('is-invalid');
    var errEl = input.parentElement.querySelector('.form-error');
    if (errEl) errEl.textContent = '';
  }

  function isValidPhone(val) {
    var cleaned = String(val || '').replace(/[\s\-()]/g, '');
    return /^\+?[0-9]{7,15}$/.test(cleaned);
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
  }

  function buildWhatsAppUrl(text) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var successBox = document.getElementById('contact-form-success');
    var phoneInput = form.querySelector('[name="phone"]');

    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^\d+\s()-]/g, '');
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = global.YemenLabI18n.getLang();
      var valid = true;

      var nameEl = form.querySelector('[name="fullName"]');
      var emailEl = form.querySelector('[name="email"]');
      var subjectEl = form.querySelector('[name="subject"]');
      var msgEl = form.querySelector('[name="message"]');

      [nameEl, phoneInput, emailEl, subjectEl, msgEl].forEach(clearError);

      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
        setError(nameEl, lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
        valid = false;
      }
      if (!isValidPhone(phoneInput.value)) {
        setError(phoneInput, lang === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter a valid phone number.');
        valid = false;
      }
      if (!isValidEmail(emailEl.value)) {
        setError(emailEl, lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.');
        valid = false;
      }
      if (!subjectEl.value.trim()) {
        setError(subjectEl, lang === 'ar' ? 'يرجى كتابة موضوع الرسالة.' : 'Please enter a subject.');
        valid = false;
      }
      if (!msgEl.value.trim() || msgEl.value.trim().length < 8) {
        setError(msgEl, lang === 'ar' ? 'يرجى كتابة رسالة لا تقل عن 8 أحرف.' : 'Please enter a message (at least 8 characters).');
        valid = false;
      }

      if (!valid) return;

      var waText =
        'Yemen Lab Inquiry\n' +
        'Name: ' + nameEl.value.trim() + '\n' +
        'Phone: ' + phoneInput.value.trim() + '\n' +
        'Email: ' + emailEl.value.trim() + '\n' +
        'Subject: ' + subjectEl.value.trim() + '\n' +
        'Message: ' + msgEl.value.trim();

      if (successBox) {
        successBox.hidden = false;
        successBox.innerHTML =
          '<h3 style="margin-bottom:0.5rem;">' + (lang === 'ar' ? 'تم التحقق من الرسالة محلياً بنجاح' : 'Message Validated Locally') + '</h3>' +
          '<p style="margin-bottom:1rem;">' +
            (lang === 'ar'
              ? 'هذا نموذج عرض واجهة أمامية فقط ولا يتم حفظ البيانات أو إرسالها لخادم. يمكنك متابعة إرسال رسالتك مباشرة عبر واتساب:'
              : 'This is a frontend demonstration form—no information is stored or sent to a backend server. You may send this inquiry directly via WhatsApp:') +
          '</p>' +
          '<a class="btn btn--whatsapp" target="_blank" rel="noopener noreferrer" href="' + buildWhatsAppUrl(waText) + '">' +
            (lang === 'ar' ? 'إرسال عبر واتساب' : 'Send via WhatsApp') +
          '</a>';
      }
      form.reset();
    });
  }

  function initAppointmentForm() {
    var form = document.getElementById('appointment-form');
    if (!form) return;

    var nameEl = form.querySelector('[name="fullName"]');
    var serviceSelect = form.querySelector('[name="serviceType"]');
    var targetSelect = form.querySelector('[name="selection"]');
    var dateInput = form.querySelector('[name="preferredDate"]');
    var timeEl = form.querySelector('[name="preferredTime"]');
    var notesEl = form.querySelector('[name="notes"]');
    var phoneInput = form.querySelector('[name="phone"]');

    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    var minDateStr = yyyy + '-' + mm + '-' + dd;
    if (dateInput) dateInput.setAttribute('min', minDateStr);

    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^\d+\s()-]/g, '');
      });
    }

    function buildAppointmentDraft(lang) {
      var isAr = lang === 'ar';
      var nameVal = nameEl ? nameEl.value.trim() : '';
      var phoneVal = phoneInput ? phoneInput.value.trim() : '';
      var serviceLabel = serviceSelect && serviceSelect.selectedIndex >= 0
        ? serviceSelect.options[serviceSelect.selectedIndex].textContent
        : '';
      var selectedLabel = targetSelect && targetSelect.selectedIndex >= 0 && targetSelect.value
        ? targetSelect.options[targetSelect.selectedIndex].textContent
        : '';
      var dateVal = dateInput ? dateInput.value : '';
      var timeVal = timeEl ? timeEl.value : '';
      var notesVal = notesEl ? notesEl.value.trim() : '';

      var lines = [
        isAr ? 'مختبر يمن لاب — طلب حجز موعد' : 'Yemen Lab — Appointment Request',
        (isAr ? 'الاسم: ' : 'Name: ') + (nameVal || (isAr ? '—' : '—')),
        (isAr ? 'رقم الهاتف: ' : 'Phone: ') + (phoneVal || '—'),
        (isAr ? 'نوع الخدمة: ' : 'Service: ') + (serviceLabel || '—'),
        (isAr ? 'الفحص / القسم / الباقة: ' : 'Selection: ') + (selectedLabel || '—'),
        (isAr ? 'التاريخ المفضل: ' : 'Date: ') + (dateVal || '—'),
        (isAr ? 'الفترة الزمنية: ' : 'Time: ') + (timeVal || '—')
      ];
      if (notesVal) {
        lines.push((isAr ? 'سبب الفحص / ملاحظات: ' : 'Reason / Notes: ') + notesVal);
      }
      return lines.join('\n');
    }

    function populateSelections() {
      if (!targetSelect) return;
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var serviceType = serviceSelect ? serviceSelect.value : 'lab';
      var currentVal = targetSelect.value;

      var options = [];
      if (serviceType === 'consult' && global.YL_DOCTORS) {
        options = global.YL_DOCTORS.map(function (d) {
          return { value: d.id, label: pick(d.name, lang) };
        });
      } else {
        if (global.YL_PACKAGES) {
          global.YL_PACKAGES.forEach(function (p) {
            options.push({ value: p.id, label: (lang === 'ar' ? 'باقة: ' : 'Package: ') + pick(p.name, lang) });
          });
        }
        if (global.YL_DEPARTMENTS) {
          global.YL_DEPARTMENTS.forEach(function (d) {
            options.push({ value: d.id, label: (lang === 'ar' ? 'قسم: ' : 'Department: ') + pick(d.name, lang) });
          });
        }
        if (global.YL_TESTS) {
          global.YL_TESTS.forEach(function (test) {
            options.push({ value: test.id, label: (lang === 'ar' ? 'فحص: ' : 'Test: ') + pick(test.name, lang) });
          });
        }
      }

      targetSelect.innerHTML = '<option value="">' + (lang === 'ar' ? '-- اختر الخدمة أو الفحص --' : '-- Select Option --') + '</option>' +
        options.map(function (o) {
          return '<option value="' + o.value + '">' + o.label + '</option>';
        }).join('');

      var params = new URLSearchParams(global.location.search);
      var preselect = params.get('package') || params.get('test') || params.get('service') || params.get('doctor') || currentVal;
      if (preselect) targetSelect.value = preselect;
    }

    var params = new URLSearchParams(global.location.search);
    if (serviceSelect) {
      if (params.get('type') === 'home') serviceSelect.value = 'home';
      if (params.get('doctor')) serviceSelect.value = 'consult';
      serviceSelect.addEventListener('change', populateSelections);
    }

    document.addEventListener('yl:langchange', populateSelections);
    populateSelections();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = global.YemenLabI18n.getLang();
      var valid = true;

      [nameEl, phoneInput, serviceSelect, targetSelect, dateInput, timeEl].forEach(clearError);

      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
        setError(nameEl, lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
        valid = false;
      }
      if (!isValidPhone(phoneInput.value)) {
        setError(phoneInput, lang === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter a valid phone number.');
        valid = false;
      }
      if (!targetSelect.value) {
        setError(targetSelect, lang === 'ar' ? 'يرجى اختيار القسم أو الباقة أو الطبيب.' : 'Please choose a department, package, or doctor.');
        valid = false;
      }
      if (!dateInput.value || dateInput.value < minDateStr) {
        setError(dateInput, lang === 'ar' ? 'يرجى اختيار تاريخ اليوم أو تاريخ لاحق.' : 'Please choose today or a future date.');
        valid = false;
      }
      if (!timeEl.value) {
        setError(timeEl, lang === 'ar' ? 'يرجى اختيار الفترة الزمنية.' : 'Please choose a preferred time window.');
        valid = false;
      }

      if (!valid) return;

      var waText = buildAppointmentDraft(lang);
      var waUrl = buildWhatsAppUrl(waText);

      var waPopup = global.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!waPopup) {
        global.location.href = waUrl;
      }
    });
  }

  global.YemenLabForms = {
    initContact: initContactForm,
    initAppointment: initAppointmentForm
  };
})(window);
