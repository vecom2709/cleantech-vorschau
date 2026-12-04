/* Rechtsseiten: Rückweg zur gewählten Sprache, Hinweis auf deutsche Fassung */
(() => {
  const TEXTE = {
    hr: ['← Na početnu stranicu', 'Pravni tekstovi trenutačno su dostupni samo na njemačkom jeziku.'],
    hu: ['← Vissza a kezdőlapra', 'A jogi szövegek jelenleg csak német nyelven érhetők el.'],
    sl: ['← Na začetno stran', 'Pravna besedila so trenutno na voljo samo v nemščini.']
  };
  // Sprache aus dem Parameter, ersatzweise aus der Herkunftsseite (falls der Server die Adresse umschreibt)
  let code = new URLSearchParams(location.search).get('sprache');
  if (!code) { const m = (document.referrer || '').match(/\/(hr|hu|sl)\//); code = m && m[1]; }
  if (!TEXTE[code]) return;
  document.querySelectorAll('[data-start]').forEach((a) => { a.href = code + '/index.html'; });
  const knopf = document.querySelector('[data-start-text]');
  if (knopf) { knopf.textContent = TEXTE[code][0]; knopf.lang = code; }
  const hinweis = document.querySelector('[data-sprach-hinweis]');
  if (hinweis) { hinweis.textContent = TEXTE[code][1]; hinweis.lang = code; hinweis.hidden = false; }
  document.querySelectorAll('a[href$="impressum.html"], a[href$="datenschutz.html"]').forEach((a) => { a.href = a.getAttribute('href') + '?sprache=' + code; });
})();
