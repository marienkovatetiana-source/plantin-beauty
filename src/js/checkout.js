/* Checkout */
(function () {
  var KEY = 'plantin-order';
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var form = document.querySelector('[data-checkout]');
  if (form) {
    var name = form.elements.name, email = form.elements.email, consent = form.elements.withdrawal;
    var pay = form.querySelector('button[type="submit"]');

    var nameOk = function () { return name.value.trim().length > 1; };
    var emailOk = function () { return EMAIL.test(email.value.trim()); };
    var allOk = function () { return nameOk() && emailOk() && consent.checked; };

    var mark = function (input, ok) {
      var field = input.closest('[data-field]');
      field.classList.toggle('is-invalid', !ok);
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    };
    var refresh = function () { pay.disabled = !allOk(); };

    [[name, nameOk], [email, emailOk]].forEach(function (pair) {
      var input = pair[0], ok = pair[1];
      input.addEventListener('blur', function () { if (input.value) mark(input, ok()); });
      input.addEventListener('input', function () {
        if (input.closest('[data-field]').classList.contains('is-invalid') && ok()) mark(input, true);
        refresh();
      });
    });
    consent.addEventListener('change', refresh);
    refresh();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      mark(name, nameOk()); mark(email, emailOk());
      if (!allOk()) { (!nameOk() ? name : email).focus(); return; }
      var order = { name: name.value.trim(), email: email.value.trim(), id: 'PB-' + Math.floor(1000 + Math.random() * 9000) };
      try { sessionStorage.setItem(KEY, JSON.stringify(order)); } catch (err) { }
      window.location.href = 'thank-you.html';
    });
  }

  var nameEl = document.querySelector('[data-order-name]');
  if (nameEl) {
    var order = null;
    try { order = JSON.parse(sessionStorage.getItem(KEY)); } catch (err) { }
    if (order) {
      nameEl.textContent = ', ' + order.name.split(/\s+/)[0];
      document.querySelector('[data-order-email]').textContent = order.email;
      document.querySelector('[data-order-id]').textContent = ' · Order ' + order.id;
    }
  }
})();
