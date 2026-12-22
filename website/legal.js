// H2O legal pages: language switch (shared with index.html through localStorage 'h2o-lang'),
// the page title in both languages, and the two preview forms (Contact, Delete account).
// The forms only check their fields here: nothing is sent anywhere until H2O launches.
(() => {
  const root = document.documentElement;
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  let lang = root.lang === 'fr' ? 'fr' : 'en';

  // Error messages, by kind, in both languages
  const ERR = {
    topic:   { en: 'Choose a topic.', fr: 'Choisissez un sujet.' },
    email:   { en: 'Enter your email address.', fr: 'Saisissez votre adresse e-mail.' },
    format:  { en: 'Check the email address. It looks like name@example.com.', fr: 'Vérifiez l’adresse e-mail. Elle ressemble à nom@exemple.fr.' },
    message: { en: 'Write your message.', fr: 'Écrivez votre message.' },
    confirm: { en: 'Tick the box to confirm.', fr: 'Cochez la case pour confirmer.' }
  };

  function apply() {
    root.lang = lang;
    document.title = root.dataset['title' + (lang === 'fr' ? 'Fr' : 'En')] || document.title;
    $$('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    // <option> can't hold two languages, so its text is swapped
    $$('option[data-en]').forEach(o => { o.textContent = o.dataset[lang]; });
    $$('.err[data-kind]').forEach(e => { e.textContent = ERR[e.dataset.kind][lang]; });
  }
  $$('[data-set-lang]').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.setLang;
    try { localStorage.setItem('h2o-lang', lang); } catch (e) {}
    apply();
  }));

  // ── Preview forms ──
  function problem(el) {
    if (el.type === 'checkbox') return el.checked ? '' : 'confirm';
    const v = el.value.trim();
    if (el.tagName === 'SELECT') return v ? '' : 'topic';
    if (el.type === 'email') {
      if (!v) return 'email';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'format';
    }
    return v ? '' : 'message';
  }
  function show(el, kind) {
    const err = document.getElementById(el.id + '-err');
    el.setAttribute('aria-invalid', String(!!kind));
    if (!err) return;
    if (kind) { err.dataset.kind = kind; err.textContent = ERR[kind][lang]; err.hidden = false; }
    else { delete err.dataset.kind; err.textContent = ''; err.hidden = true; }
  }

  $$('form[data-preview]').forEach(form => {
    const fields = $$('[required]', form);
    const notice = form.querySelector('.notice[role=status]');
    fields.forEach(el => {
      const recheck = () => { if (el.getAttribute('aria-invalid') === 'true') show(el, problem(el)); };
      el.addEventListener('input', recheck);
      el.addEventListener('change', recheck);
      el.addEventListener('blur', () => { if (el.type !== 'checkbox' && el.value.trim()) show(el, problem(el)); });
    });
    form.addEventListener('input', () => { if (notice) notice.hidden = true; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      fields.forEach(el => { const k = problem(el); show(el, k); if (k && !first) first = el; });
      if (first) { if (notice) notice.hidden = true; first.focus(); return; }
      if (notice) { notice.hidden = false; notice.focus(); }
    });
  });

  apply();
})();
