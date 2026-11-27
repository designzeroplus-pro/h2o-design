// H2O legal pages: language switch (shared with index.html through localStorage 'h2o-lang'),
// the page title in both languages, and the deletion request form (not connected to a server yet).
(() => {
  const root = document.documentElement;
  const $$ = s => [...document.querySelectorAll(s)];
  let lang = root.lang === 'fr' ? 'fr' : 'en';
  function apply() {
    root.lang = lang;
    document.title = root.dataset['title' + (lang === 'fr' ? 'Fr' : 'En')] || document.title;
    $$('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
  }
  $$('[data-set-lang]').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.setLang;
    try { localStorage.setItem('h2o-lang', lang); } catch (e) {}
    apply();
  }));
  apply();

  // Delete account: the request form checks its fields, then says plainly that nothing is sent yet.
  const form = document.getElementById('deleteForm');
  if (form) {
    const btn = form.querySelector('button[type="submit"]');
    const sync = () => { btn.disabled = !form.checkValidity(); };
    form.addEventListener('input', sync); form.addEventListener('change', sync); sync();
    form.addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('formNote').hidden = false;
    });
  }
})();
