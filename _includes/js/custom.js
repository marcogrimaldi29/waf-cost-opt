// Accessibility additions to the Just the Docs script. The theme appends this
// file to assets/js/just-the-docs.js, outside its own closure, so `jtd` is
// the global the theme defines.

// ── Tables that scroll sideways ──────────────────────────────────────────
// A table wider than the page scrolls inside its .table-wrapper. While it
// overflows, the wrapper becomes a focusable region named after the nearest
// heading above it, so keyboard users can reach it and scroll it with the
// arrow keys. When it fits again, it goes back to a plain div.
(function () {
  function headingBefore(el) {
    var node = el;
    while (node && node !== document.body) {
      var prev = node.previousElementSibling;
      while (prev) {
        if (/^H[1-6]$/.test(prev.tagName)) return prev.textContent.trim();
        prev = prev.previousElementSibling;
      }
      node = node.parentElement;
    }
    return '';
  }

  function updateRegions(wrappers) {
    var used = {};
    wrappers.forEach(function (wrapper) {
      if (wrapper.scrollWidth > wrapper.clientWidth + 1) {
        var base = 'Table: ' + (headingBefore(wrapper) || 'notes');
        used[base] = (used[base] || 0) + 1;
        var label = used[base] > 1 ? base + ' (' + used[base] + ')' : base;
        wrapper.setAttribute('role', 'region');
        wrapper.setAttribute('tabindex', '0');
        wrapper.setAttribute('aria-label', label);
      } else {
        wrapper.removeAttribute('role');
        wrapper.removeAttribute('tabindex');
        wrapper.removeAttribute('aria-label');
      }
    });
  }

  jtd.onReady(function () {
    var wrappers = Array.prototype.slice.call(
      document.querySelectorAll('.main-content .table-wrapper')
    );
    if (!wrappers.length) return;
    var update = function () { updateRegions(wrappers); };
    update();
    if ('ResizeObserver' in window) {
      var observer = new ResizeObserver(update);
      wrappers.forEach(function (wrapper) { observer.observe(wrapper); });
    } else {
      window.addEventListener('resize', update);
    }
  });
})();

// ── Search ───────────────────────────────────────────────────────────────
// The theme moves a visual .active class through the results with the arrow
// keys while focus stays in the search box. These roles and states let a
// screen reader follow it: the box is a combobox, the results list is a
// listbox, each result link is itself an option, and the box points at the
// selected one with aria-activedescendant. Results stay out of the Tab order;
// the arrow keys and Enter reach them. A status region announces the count.
(function () {
  jtd.onReady(function () {
    var input = document.getElementById('search-input');
    var results = document.getElementById('search-results');
    if (!input || !results) return;

    var status = document.createElement('div');
    status.className = 'visually-hidden';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    (input.closest('.search') || results.parentNode).appendChild(status);

    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-controls', 'search-results');
    input.setAttribute('aria-expanded', 'false');

    var announceTimer;
    var lastAnnounced = '';

    function isOpen() {
      return document.documentElement.classList.contains('search-active') &&
        input.value.trim() !== '';
    }

    function sync() {
      var list = results.querySelector('.search-results-list');
      var options = results.querySelectorAll('.search-result');
      var activeId = '';

      if (list) {
        list.setAttribute('role', 'listbox');
        list.setAttribute('aria-label', 'Search results');
      }
      Array.prototype.forEach.call(options, function (option, i) {
        if (!option.id) option.id = 'search-result-' + i;
        option.setAttribute('role', 'option');
        option.setAttribute('tabindex', '-1');
        var selected = option.classList.contains('active');
        option.setAttribute('aria-selected', selected ? 'true' : 'false');
        if (selected) activeId = option.id;
        if (option.parentElement) option.parentElement.setAttribute('role', 'presentation');
      });

      var open = isOpen() && (options.length > 0 || !!results.querySelector('.search-no-result'));
      input.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && activeId) {
        input.setAttribute('aria-activedescendant', activeId);
      } else {
        input.removeAttribute('aria-activedescendant');
      }

      // Results arrive in batches, so wait for them to settle before announcing.
      clearTimeout(announceTimer);
      announceTimer = setTimeout(function () {
        var message = '';
        if (isOpen()) {
          var count = results.querySelectorAll('.search-result').length;
          if (count > 0) {
            message = count === 1 ? '1 result' : count + ' results';
          } else if (results.querySelector('.search-no-result')) {
            message = 'No results';
          }
        }
        if (message !== lastAnnounced) {
          status.textContent = message;
          lastAnnounced = message;
        }
      }, 500);
    }

    new MutationObserver(sync).observe(results, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    input.addEventListener('input', sync);
  });
})();

// ── Current page in the sidebar ──────────────────────────────────────────
jtd.onReady(function () {
  var current = document.querySelector('.site-nav .nav-list-link.active');
  if (current) current.setAttribute('aria-current', 'page');
});
