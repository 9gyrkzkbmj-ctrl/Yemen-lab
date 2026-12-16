/**
 * Yemen Lab — Frontend Form Validation & Interactive Demonstrations
 * Note: All forms validate locally in the browser and provide frontend-only
 * confirmations with optional WhatsApp message handoff. No backend storage.
 */
(function (global) {
  'use strict';

  var WHATSAPP_APPOINTMENT_NUMBER = '967777710071';
  var WHATSAPP_CONTACT_NUMBER = '967781010451';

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

  function buildWhatsAppUrl(text, number) {
    return 'https://wa.me/' + (number || WHATSAPP_CONTACT_NUMBER) + '?text=' + encodeURIComponent(text);
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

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

      var isAr = lang === 'ar';
      var waText =
        (isAr ? 'استفسار عبر موقع يمن لاب' : 'Yemen Lab Inquiry') + '\n' +
        (isAr ? 'الاسم: ' : 'Name: ') + nameEl.value.trim() + '\n' +
        (isAr ? 'رقم الهاتف: ' : 'Phone: ') + phoneInput.value.trim() + '\n' +
        (isAr ? 'البريد الإلكتروني: ' : 'Email: ') + emailEl.value.trim() + '\n' +
        (isAr ? 'الموضوع: ' : 'Subject: ') + subjectEl.value.trim() + '\n' +
        (isAr ? 'الرسالة: ' : 'Message: ') + msgEl.value.trim();

      var waUrl = buildWhatsAppUrl(waText);
      var waPopup = global.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!waPopup) {
        global.location.href = waUrl;
      }
      form.reset();
    });
  }

  function initAppointmentForm() {
    var form = document.getElementById('appointment-form');
    if (!form) return;

    var nameEl = form.querySelector('[name="fullName"]');
    var branchSelect = form.querySelector('[name="branch"]');
    var serviceSelect = form.querySelector('[name="serviceType"]');
    var targetSelect = form.querySelector('[name="selection"]');
    var dateInput = form.querySelector('[name="preferredDate"]');
    var timeEl = form.querySelector('[name="preferredTime"]');
    var notesEl = form.querySelector('[name="notes"]');
    var phoneInput = form.querySelector('[name="phone"]');
    var pickerWrap = document.getElementById('test-picker');
    var pickerSearch = document.getElementById('test-picker-search');
    var pickerChips = document.getElementById('test-picker-chips');
    var pickerDropdown = document.getElementById('test-picker-dropdown');
    var pickerError = document.getElementById('test-picker-error');
    var selectedTestIds = [];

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

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function getSelectedTests() {
      var list = global.YL_TESTS || [];
      return selectedTestIds
        .map(function (id) { return list.find(function (t) { return t.id === id; }); })
        .filter(Boolean);
    }

    function renderChips() {
      if (!pickerChips) return;
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var selected = getSelectedTests();
      if (!selected.length) {
        pickerChips.hidden = true;
        pickerChips.innerHTML = '';
        return;
      }
      pickerChips.hidden = false;
      var chipsHtml = selected.map(function (test) {
        var label = escapeHtml(pick(test.name, lang));
        return (
          '<span class="test-chip">' +
            '<span>' + label + '</span>' +
            '<button type="button" class="test-chip__remove" data-remove-test="' + escapeHtml(test.id) + '" aria-label="' + (lang === 'ar' ? 'إزالة ' : 'Remove ') + label + '">&times;</button>' +
          '</span>'
        );
      }).join('');

      if (selected.length > 1) {
        chipsHtml += '<button type="button" class="test-chip__clear" id="test-picker-clear">' + (lang === 'ar' ? 'مسح الكل' : 'Clear all') + '</button>';
      }
      pickerChips.innerHTML = chipsHtml;
    }

    function renderPickerList() {
      if (!pickerDropdown) return;
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var q = pickerSearch ? pickerSearch.value.trim() : '';
      var tests = global.YL_TESTS || [];

      var matches = tests.filter(function (test) {
        if (!q) return true;
        var secEn = test.section ? test.section.en : '';
        var secAr = test.section ? test.section.ar : '';
        return global.YemenLabFilters.matchesQuery([
          pick(test.name, 'en'),
          pick(test.name, 'ar'),
          secEn,
          secAr
        ], q);
      });

      var headerHtml =
        '<div class="test-picker__header">' +
          '<span>' + (lang === 'ar'
            ? (selectedTestIds.length ? 'المحدد: ' + selectedTestIds.length : 'اضغط لاختيار الفحوصات')
            : (selectedTestIds.length ? 'Selected: ' + selectedTestIds.length : 'Tap to select tests')) + '</span>' +
          '<button type="button" class="test-picker__done" data-close-picker>' + (lang === 'ar' ? 'تم' : 'Done') + '</button>' +
        '</div>';

      if (!matches.length) {
        pickerDropdown.innerHTML = headerHtml + '<div class="test-picker__empty">' + global.YemenLabI18n.t('common.noResults', lang) + '</div>';
        return;
      }

      pickerDropdown.innerHTML = headerHtml + matches.slice(0, 60).map(function (test) {
        var isSelected = selectedTestIds.indexOf(test.id) !== -1;
        var secLabel = test.section ? pick(test.section, lang) : '';
        var checkSvg = isSelected
          ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>'
          : '';
        return (
          '<button type="button" class="test-picker__option' + (isSelected ? ' is-selected' : '') + '" role="option" aria-selected="' + String(isSelected) + '" data-toggle-test="' + escapeHtml(test.id) + '">' +
            '<span class="test-picker__option-main">' +
              '<span class="test-picker__check" aria-hidden="true">' + checkSvg + '</span>' +
              '<span>' + escapeHtml(pick(test.name, lang)) + '</span>' +
            '</span>' +
            (secLabel ? '<span class="test-picker__option-section">' + escapeHtml(secLabel) + '</span>' : '') +
          '</button>'
        );
      }).join('');
    }

    function openPicker() {
      if (!pickerDropdown || !pickerSearch) return;
      renderPickerList();
      pickerDropdown.hidden = false;
      pickerSearch.setAttribute('aria-expanded', 'true');
    }

    function closePicker() {
      if (!pickerDropdown || !pickerSearch) return;
      pickerDropdown.hidden = true;
      pickerSearch.setAttribute('aria-expanded', 'false');
    }

    function toggleTestSelection(testId) {
      var idx = selectedTestIds.indexOf(testId);
      if (idx === -1) {
        selectedTestIds.push(testId);
      } else {
        selectedTestIds.splice(idx, 1);
      }
      if (pickerError) pickerError.textContent = '';
      clearError(targetSelect);
      renderChips();
      renderPickerList();
    }

    if (pickerSearch) {
      pickerSearch.addEventListener('focus', openPicker);
      pickerSearch.addEventListener('click', openPicker);
      pickerSearch.addEventListener('input', openPicker);
      pickerSearch.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closePicker();
      });
    }

    if (pickerDropdown) {
      pickerDropdown.addEventListener('click', function (e) {
        if (e.target.closest('[data-close-picker]')) {
          closePicker();
          return;
        }
        var opt = e.target.closest('[data-toggle-test]');
        if (!opt) return;
        toggleTestSelection(opt.getAttribute('data-toggle-test'));
      });
    }

    if (pickerChips) {
      pickerChips.addEventListener('click', function (e) {
        var removeBtn = e.target.closest('[data-remove-test]');
        if (removeBtn) {
          toggleTestSelection(removeBtn.getAttribute('data-remove-test'));
          return;
        }
        if (e.target.closest('#test-picker-clear')) {
          selectedTestIds = [];
          renderChips();
          renderPickerList();
        }
      });
    }

    document.addEventListener('click', function (e) {
      if (pickerWrap && !pickerWrap.contains(e.target)) {
        closePicker();
      }
    });

    function buildAppointmentDraft(lang) {
      var isAr = lang === 'ar';
      var pick = global.YemenLabI18n.pick;
      var nameVal = nameEl ? nameEl.value.trim() : '';
      var phoneVal = phoneInput ? phoneInput.value.trim() : '';
      var branchLabel = branchSelect && branchSelect.selectedIndex >= 0 && branchSelect.value
        ? branchSelect.options[branchSelect.selectedIndex].textContent
        : '';
      var serviceLabel = serviceSelect && serviceSelect.selectedIndex >= 0
        ? serviceSelect.options[serviceSelect.selectedIndex].textContent
        : '';
      var selectedLabel = targetSelect && targetSelect.selectedIndex >= 0 && targetSelect.value
        ? targetSelect.options[targetSelect.selectedIndex].textContent
        : '';
      var chosenTests = getSelectedTests();
      var dateVal = dateInput ? dateInput.value : '';
      var timeVal = timeEl ? timeEl.value : '';
      var notesVal = notesEl ? notesEl.value.trim() : '';

      var lines = [
        isAr ? 'مختبر يمن لاب — طلب حجز موعد' : 'Yemen Lab — Appointment Request',
        (isAr ? 'الاسم: ' : 'Name: ') + (nameVal || '—'),
        (isAr ? 'رقم الهاتف: ' : 'Phone: ') + (phoneVal || '—'),
        (isAr ? 'الفرع: ' : 'Branch: ') + (branchLabel || '—'),
        (isAr ? 'نوع الخدمة: ' : 'Service: ') + (serviceLabel || '—')
      ];
      if (selectedLabel) {
        lines.push((isAr ? 'القسم / الباقة / الطبيب: ' : 'Department / Package / Doctor: ') + selectedLabel);
      }
      if (chosenTests.length) {
        lines.push((isAr ? 'الفحوصات المطلوبة (' + chosenTests.length + '):' : 'Selected Tests (' + chosenTests.length + '):'));
        chosenTests.forEach(function (test) {
          lines.push('• ' + pick(test.name, lang));
        });
      }
      lines.push((isAr ? 'التاريخ المفضل: ' : 'Date: ') + (dateVal || '—'));
      lines.push((isAr ? 'الفترة الزمنية: ' : 'Time: ') + (timeVal || '—'));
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

      var optionsHtml = '';
      if (serviceType === 'consult' && global.YL_DOCTORS) {
        var chosenBranch = branchSelect ? branchSelect.value : '';
        var docs = chosenBranch
          ? global.YL_DOCTORS.filter(function (d) { return d.branchId === chosenBranch; })
          : global.YL_DOCTORS;
        optionsHtml = docs.map(function (d) {
          var branchTag = !chosenBranch && d.branchId
            ? ' (' + (d.branchId === 'alsafia'
                ? (lang === 'ar' ? 'فرع الصافية' : 'Alsafia Branch')
                : (lang === 'ar' ? 'فرع الزبيري' : 'Al-Zubairi Branch')) + ')'
            : '';
          return '<option value="' + d.id + '">' + pick(d.name, lang) + branchTag + '</option>';
        }).join('');
      } else {
        if (global.YL_PACKAGES && global.YL_PACKAGES.length) {
          optionsHtml += '<optgroup label="' + (lang === 'ar' ? 'الباقات الصحية' : 'Health Packages') + '">' +
            global.YL_PACKAGES.map(function (p) {
              return '<option value="' + p.id + '">' + pick(p.name, lang) + '</option>';
            }).join('') +
          '</optgroup>';
        }
        if (global.YL_DEPARTMENTS && global.YL_DEPARTMENTS.length) {
          optionsHtml += '<optgroup label="' + (lang === 'ar' ? 'الأقسام الطبية' : 'Medical Departments') + '">' +
            global.YL_DEPARTMENTS.map(function (d) {
              return '<option value="' + d.id + '">' + pick(d.name, lang) + '</option>';
            }).join('') +
          '</optgroup>';
        }
      }

      targetSelect.innerHTML = '<option value="">' + (lang === 'ar' ? '-- اختياري: اختر قسم أو باقة --' : '-- Optional: Select Package / Dept --') + '</option>' + optionsHtml;
      if (serviceType === 'consult') {
        targetSelect.options[0].textContent = lang === 'ar' ? '-- اختر الطبيب --' : '-- Select Doctor --';
      }

      var params = new URLSearchParams(global.location.search);
      var preselect = params.get('package') || params.get('service') || params.get('doctor') || currentVal;
      if (preselect) targetSelect.value = preselect;

      renderChips();
      if (pickerDropdown && !pickerDropdown.hidden) renderPickerList();
    }

    var params = new URLSearchParams(global.location.search);
    var preTestParam = params.get('tests') || params.get('test');
    if (preTestParam && global.YL_TESTS) {
      preTestParam.split(',').forEach(function (id) {
        var trimmed = id.trim();
        if (trimmed && selectedTestIds.indexOf(trimmed) === -1 && global.YL_TESTS.some(function (t) { return t.id === trimmed; })) {
          selectedTestIds.push(trimmed);
        }
      });
    }
    if (branchSelect) {
      if (params.get('branch') === 'alsafia' || params.get('branch') === 'alzubairi') {
        branchSelect.value = params.get('branch');
      } else if (params.get('doctor') && global.YL_DOCTORS) {
        var preDoc = global.YL_DOCTORS.find(function (d) { return d.id === params.get('doctor'); });
        if (preDoc && preDoc.branchId) branchSelect.value = preDoc.branchId;
      }
      branchSelect.addEventListener('change', populateSelections);
    }
    if (serviceSelect) {
      if (params.get('type') === 'home') serviceSelect.value = 'home';
      if (params.get('doctor')) serviceSelect.value = 'consult';
      serviceSelect.addEventListener('change', populateSelections);
    }
    if (targetSelect) {
      targetSelect.addEventListener('change', function () {
        if (serviceSelect && serviceSelect.value === 'consult' && branchSelect && !branchSelect.value && targetSelect.value && global.YL_DOCTORS) {
          var pickedDoc = global.YL_DOCTORS.find(function (d) { return d.id === targetSelect.value; });
          if (pickedDoc && pickedDoc.branchId) {
            branchSelect.value = pickedDoc.branchId;
          }
        }
      });
    }

    document.addEventListener('yl:langchange', populateSelections);
    populateSelections();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = global.YemenLabI18n.getLang();
      var valid = true;

      [nameEl, phoneInput, branchSelect, serviceSelect, targetSelect, dateInput, timeEl].forEach(clearError);
      if (pickerError) pickerError.textContent = '';

      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
        setError(nameEl, lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
        valid = false;
      }
      if (!isValidPhone(phoneInput.value)) {
        setError(phoneInput, lang === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter a valid phone number.');
        valid = false;
      }
      if (branchSelect && !branchSelect.value) {
        setError(branchSelect, lang === 'ar' ? 'يرجى اختيار الفرع.' : 'Please choose a branch.');
        valid = false;
      }
      if (!targetSelect.value && !selectedTestIds.length) {
        var msg = lang === 'ar'
          ? 'يرجى اختيار قسم أو باقة أو طبيب، أو تحديد فحص واحد على الأقل.'
          : 'Please choose a department, package, or doctor, or select at least one test.';
        setError(targetSelect, msg);
        if (pickerError) pickerError.textContent = msg;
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
      var waUrl = buildWhatsAppUrl(waText, WHATSAPP_APPOINTMENT_NUMBER);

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
