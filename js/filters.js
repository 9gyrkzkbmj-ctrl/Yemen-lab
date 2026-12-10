/**
 * Yemen Lab — Shared Filtering, Searching, and Sorting Utilities
 */
(function (global) {
  'use strict';

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .trim()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي');
  }

  function matchesQuery(fields, query) {
    var q = normalizeText(query);
    if (!q) return true;
    return fields.some(function (field) {
      return normalizeText(field).indexOf(q) !== -1;
    });
  }

  function sortByLocale(items, getValue, lang) {
    var locale = lang === 'ar' ? 'ar' : 'en';
    return items.slice().sort(function (a, b) {
      return String(getValue(a)).localeCompare(String(getValue(b)), locale);
    });
  }


  function renderNotFound(container, backHref, backKey, heroIds) {
    var I18n = global.YemenLabI18n;
    var lang = I18n.getLang();
    var title = I18n.t('notfound.title', lang);
    (heroIds || []).forEach(function (id, idx) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = idx === 2 ? '' : title;
    });
    container.innerHTML =
      '<div class="empty-state" role="status">' +
        '<h2 style="font-size:1.5rem;margin-bottom:0.6rem;">' + title + '</h2>' +
        '<p style="color:var(--yl-muted-dark);max-width:520px;margin:0 auto 1.5rem;">' + I18n.t('notfound.desc', lang) + '</p>' +
        '<a class="btn btn--primary" href="' + backHref + '">' + I18n.t(backKey, lang) + '</a>' +
      '</div>';
  }

  global.YemenLabFilters = {
    renderNotFound: renderNotFound,
    normalizeText: normalizeText,
    matchesQuery: matchesQuery,
    sortByLocale: sortByLocale
  };
})(window);
