/* CleanTech – Interaktionen (ohne Bibliotheken, ohne Tracking, ohne Cookies) */
(() => {
  'use strict';
  const reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const SPRACHE = (document.documentElement.lang || 'de').slice(0, 2);
  const TEXTE = {
    de: { auf: 'Menü öffnen', zu: 'Menü schließen', pflicht: 'Bitte füllen Sie die markierten Pflichtfelder aus.', sendet: 'Wird gesendet …',
      mail: 'Ihr E-Mail-Programm wurde mit der Anfrage geöffnet.', ok: 'Vielen Dank! Ihre Anfrage ist bei uns eingegangen – wir melden uns persönlich bei Ihnen.',
      fehler: 'Senden hat nicht geklappt. Wir öffnen Ihr E-Mail-Programm mit der fertigen Anfrage.', pause: 'Bildwechsel pausieren', fortsetzen: 'Bildwechsel fortsetzen',
      schritt: 'Schritt {n} von 3', typ: 'Bitte nur Fotos im Format JPG, PNG oder WebP wählen.', gross: 'Die Fotos sind zusammen zu groß – bitte weniger Bilder wählen.',
      max: 'Es sind höchstens 3 Fotos möglich.', entfernen: 'Entfernen', mailFotos: 'Fotos bitte direkt an die E-Mail anhängen.', filter: 'Angezeigte Projekte: {n}' },
    hr: { auf: 'Otvori izbornik', zu: 'Zatvori izbornik', pflicht: 'Molimo ispunite označena obvezna polja.', sendet: 'Šalje se …',
      mail: 'Vaš program za e-poštu otvoren je s upitom.', ok: 'Hvala! Vaš upit je zaprimljen – javit ćemo vam se osobno.',
      fehler: 'Slanje nije uspjelo. Otvaramo vaš program za e-poštu s gotovim upitom.', pause: 'Pauziraj izmjenu slika', fortsetzen: 'Nastavi izmjenu slika',
      schritt: 'Korak {n} od 3', typ: 'Molimo odaberite samo fotografije u formatu JPG, PNG ili WebP.', gross: 'Fotografije su zajedno prevelike – odaberite manje slika.',
      max: 'Moguće su najviše 3 fotografije.', entfernen: 'Ukloni', mailFotos: 'Fotografije priložite izravno uz e-poruku.', filter: 'Prikazano projekata: {n}' },
    hu: { auf: 'Menü megnyitása', zu: 'Menü bezárása', pflicht: 'Kérjük, töltse ki a megjelölt kötelező mezőket.', sendet: 'Küldés folyamatban …',
      mail: 'Levelezőprogramja megnyílt az ajánlatkéréssel.', ok: 'Köszönjük! Ajánlatkérése megérkezett – személyesen jelentkezünk Önnél.',
      fehler: 'A küldés nem sikerült. Megnyitjuk levelezőprogramját a kész ajánlatkéréssel.', pause: 'Képváltás szüneteltetése', fortsetzen: 'Képváltás folytatása',
      schritt: '{n}. lépés a 3-ból', typ: 'Kérjük, csak JPG, PNG vagy WebP formátumú fotókat válasszon.', gross: 'A fotók együtt túl nagyok – kérjük, válasszon kevesebb képet.',
      max: 'Legfeljebb 3 fotó tölthető fel.', entfernen: 'Eltávolítás', mailFotos: 'A fotókat kérjük, közvetlenül csatolja az e-mailhez.', filter: 'Megjelenített projektek: {n}' },
    sl: { auf: 'Odpri meni', zu: 'Zapri meni', pflicht: 'Prosimo, izpolnite označena obvezna polja.', sendet: 'Pošiljanje …',
      mail: 'Vaš e-poštni program se je odprl s povpraševanjem.', ok: 'Hvala! Vaše povpraševanje smo prejeli – osebno se vam bomo oglasili.',
      fehler: 'Pošiljanje ni uspelo. Odpiramo vaš e-poštni program s pripravljenim povpraševanjem.', pause: 'Ustavi menjavo slik', fortsetzen: 'Nadaljuj menjavo slik',
      schritt: 'Korak {n} od 3', typ: 'Izberite samo fotografije v formatu JPG, PNG ali WebP.', gross: 'Fotografije so skupaj prevelike – izberite manj slik.',
      max: 'Mogoče so največ 3 fotografije.', entfernen: 'Odstrani', mailFotos: 'Fotografije priložite neposredno e-pošti.', filter: 'Prikazani projekti: {n}' }
  };
  const T = TEXTE[SPRACHE] || TEXTE.de;

  /* ---------- Header, Vorteilsleiste, mobile CTA ---------- */
  const header = $('#header');
  const hero = $('.hero');
  const leiste = $('.vorteile-leiste');
  const ctaLeiste = $('#cta-leiste');
  const kontakt = $('#kontakt');
  let heroUnten = 400;
  const messen = () => {
    if (hero && leiste) hero.style.setProperty('--leiste-h', leiste.offsetHeight + 'px');
    heroUnten = hero ? hero.offsetTop + hero.offsetHeight * .7 : 400;
  };
  const beimScrollen = () => {
    if (header) header.classList.toggle('ist-gescrollt', scrollY > 12);
    if (ctaLeiste) {
      const imKontakt = kontakt && kontakt.getBoundingClientRect().top < innerHeight * .9;
      ctaLeiste.classList.toggle('ist-sichtbar', scrollY > heroUnten && !imKontakt);
    }
  };
  messen(); beimScrollen();
  addEventListener('scroll', beimScrollen, { passive: true });
  addEventListener('resize', () => { messen(); beimScrollen(); });
  document.fonts && document.fonts.ready.then(messen);

  /* ---------- Mobilmenü ---------- */
  const knopf = $('.menue-knopf');
  const menue = $('#mobilmenue');
  const menueSetzen = (offen) => {
    if (!knopf || !menue) return;
    knopf.setAttribute('aria-expanded', String(offen));
    knopf.setAttribute('aria-label', offen ? T.zu : T.auf);
    menue.classList.toggle('ist-offen', offen);
    document.body.style.overflow = offen ? 'hidden' : '';
    if (offen) $('a', menue).focus();
  };
  knopf?.addEventListener('click', () => menueSetzen(knopf.getAttribute('aria-expanded') !== 'true'));
  menue?.addEventListener('click', (e) => { if (e.target.closest('a')) menueSetzen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menue?.classList.contains('ist-offen')) { menueSetzen(false); knopf.focus(); } });
  matchMedia('(min-width:1240px)').addEventListener('change', (m) => { if (m.matches) menueSetzen(false); });

  /* ---------- Reveal und Zähler ---------- */
  const zaehlen = (el) => {
    const ziel = Number(el.dataset.zahl);
    if (reduziert || ziel === 0) { el.textContent = ziel; return; }
    const start = performance.now();
    const schritt = (t) => {
      const p = Math.min(1, (t - start) / 1100);
      el.textContent = Math.round(ziel * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  };
  const beobachter = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('ist-sichtbar');
      if (e.target.matches('[data-zahl]')) zaehlen(e.target);
      $$('[data-zahl]', e.target).forEach(zaehlen);
      beobachter.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: .1 });
  $$('[data-reveal], [data-beobachten]').forEach((el) => beobachter.observe(el));

  /* ---------- Aktiver Navigationspunkt ---------- */
  const navLinks = $$('.nav a');
  const navBeob = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      if (e.isIntersecting) navLinks.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach((a) => { const z = $(a.getAttribute('href')); if (z) navBeob.observe(z); });

  /* ---------- Hero: Laser zieht bei jedem Durchlauf ein neues Foto ein ---------- */
  const show = $('[data-laser-show]');
  if (show && !reduziert && 'animate' in Element.prototype) {
    const folien = $$('[data-folie]', show);
    const scan = $('.hero__scan', show);
    const nrEl = $('[data-folie-nr]');
    const pauseKnopf = $('[data-pause]');
    const pauseText = $('[data-pause-text]');
    const verbindung = navigator.connection || {};
    // Ressourcenschonend: auf Mobilgeräten und bei langsamer Verbindung nur der erste Durchlauf
    const sparen = matchMedia('(max-width: 899px)').matches || verbindung.saveData || /(^|-)2g|3g/.test(verbindung.effectiveType || '');
    if (sparen) hero.classList.add('show-aus');
    const DAUER = 2600, PAUSE = 4600, EASE = 'cubic-bezier(.65,0,.35,1)';
    let aktiv = -1, sichtbar = true, laeuft = false, pausiert = false, timer = 0;
    const laden = (img) => { img.loading = 'eager'; return img.decode ? img.decode().catch(() => {}) : Promise.resolve(); };
    const planen = () => {
      clearTimeout(timer);
      if (!sichtbar || document.hidden || laeuft || pausiert) return;
      if (sparen && aktiv >= 0) return;
      timer = setTimeout(durchlauf, aktiv < 0 ? 450 : PAUSE);
    };
    async function durchlauf() {
      if (laeuft) return;
      const ziel = (aktiv + 1) % folien.length;
      const neu = folien[ziel];
      laeuft = true;
      await laden(neu);
      if (!sichtbar || document.hidden || (pausiert && aktiv >= 0)) { laeuft = false; return; }
      neu.classList.remove('ist-start');
      neu.classList.add('ist-neu');
      const zeit = { duration: DAUER, easing: EASE };
      const freilegen = neu.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], zeit);
      scan.animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(100%)', opacity: 1 }], zeit);
      if (nrEl) nrEl.textContent = String(ziel + 1).padStart(2, '0');
      await freilegen.finished.catch(() => {});
      folien.forEach((f, i) => f.classList.toggle('ist-aktiv', i === ziel));
      neu.classList.remove('ist-neu');
      aktiv = ziel;
      laeuft = false;
      if (!sparen) laden(folien[(ziel + 1) % folien.length]);
      planen();
    }
    pauseKnopf?.addEventListener('click', () => {
      pausiert = !pausiert;
      pauseKnopf.setAttribute('aria-pressed', String(pausiert));
      if (pauseText) pauseText.textContent = pausiert ? T.fortsetzen : T.pause;
      $('use', pauseKnopf)?.setAttribute('href', pausiert ? '#i-play' : '#i-pause');
      pausiert ? clearTimeout(timer) : planen();
    });
    new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; sichtbar ? planen() : clearTimeout(timer); }).observe(show);
    document.addEventListener('visibilitychange', () => { document.hidden ? clearTimeout(timer) : planen(); });
  } else if (hero) {
    hero.classList.add('show-aus');
  }

  /* ---------- Tabs (Branchen, Technologie) nach WAI-ARIA ---------- */
  const tabsEinrichten = (box, beiWahl) => {
    const tabs = $$('[role="tab"]', box);
    const waehlen = (tab, fokus) => {
      tabs.forEach((t) => {
        const an = t === tab;
        t.setAttribute('aria-selected', String(an));
        t.tabIndex = an ? 0 : -1;
        const p = $('#' + t.getAttribute('aria-controls'));
        if (p) p.hidden = !an;
      });
      if (fokus) tab.focus();
      beiWahl && beiWahl(tabs.indexOf(tab));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => waehlen(t, false));
      t.addEventListener('keydown', (e) => {
        const tasten = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        if (e.key in tasten) { e.preventDefault(); waehlen(tabs[(i + tasten[e.key] + tabs.length) % tabs.length], true); }
        if (e.key === 'Home') { e.preventDefault(); waehlen(tabs[0], true); }
        if (e.key === 'End') { e.preventDefault(); waehlen(tabs[tabs.length - 1], true); }
      });
    });
  };
  $$('[data-tabs]').forEach((box) => tabsEinrichten(box, (i) => {
    const t = $$('[role="tab"]', box)[i];
    if (matchMedia('(max-width: 999px)').matches) t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduziert ? 'auto' : 'smooth' });
  }));
  $$('[data-tech]').forEach((box) => tabsEinrichten(box, (i) => box.setAttribute('data-schritt', String(i + 1))));

  /* ---------- Vorher-Nachher-Regler (Maus, Touch, Tastatur) ---------- */
  $$('[data-vergleich]').forEach((fig) => {
    const buehne = $('.vs__buehne', fig);
    const griff = $('.vs__griff', fig);
    let pos = 50, beruehrt = false, ziehen = false;
    const setzen = (p) => {
      pos = Math.max(0, Math.min(100, p));
      fig.style.setProperty('--pos', pos + '%');
      griff.setAttribute('aria-valuenow', String(Math.round(pos)));
      griff.setAttribute('aria-valuetext', Math.round(pos) + ' %');
    };
    const ausZeiger = (e) => { const r = buehne.getBoundingClientRect(); setzen(((e.clientX - r.left) / r.width) * 100); };
    buehne.addEventListener('pointerdown', (e) => { beruehrt = true; ziehen = true; buehne.setPointerCapture(e.pointerId); ausZeiger(e); });
    buehne.addEventListener('pointermove', (e) => { if (ziehen) ausZeiger(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => buehne.addEventListener(n, () => { ziehen = false; }));
    griff.addEventListener('keydown', (e) => {
      const k = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 };
      if (e.key in k) { e.preventDefault(); beruehrt = true; setzen(pos + k[e.key]); }
      if (e.key === 'Home') { e.preventDefault(); setzen(0); }
      if (e.key === 'End') { e.preventDefault(); setzen(100); }
    });
    // Einmaliger, ruhiger Hinweis auf die Bedienbarkeit
    if (!reduziert) {
      new IntersectionObserver(([e], o) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        const punkte = [50, 72, 30, 50], start = performance.now() + 500, dauer = 2200;
        const lauf = (t) => {
          if (beruehrt) return;
          const p = Math.max(0, Math.min(1, (t - start) / dauer));
          const seg = Math.min(2, Math.floor(p * 3)), lp = p * 3 - seg, e2 = lp < .5 ? 2 * lp * lp : 1 - Math.pow(-2 * lp + 2, 2) / 2;
          setzen(punkte[seg] + (punkte[seg + 1] - punkte[seg]) * e2);
          if (p < 1) requestAnimationFrame(lauf);
        };
        requestAnimationFrame(lauf);
      }, { threshold: .6 }).observe(fig);
    }
  });

  /* ---------- Projektfilter ---------- */
  const filterStatus = $('[data-filter-status]');
  $$('.filter__knopf').forEach((k) => k.addEventListener('click', () => {
    const f = k.dataset.filter;
    $$('.filter__knopf').forEach((x) => x.setAttribute('aria-pressed', String(x === k)));
    let n = 0;
    $$('.projekt[data-branche]').forEach((p) => {
      const an = f === 'alle' || p.dataset.branche === f;
      p.hidden = !an;
      if (an) { n++; $$('[data-reveal]', p).forEach((r) => r.classList.add('ist-sichtbar')); }
    });
    if (filterStatus) filterStatus.textContent = T.filter.replace('{n}', n);
  }));

  /* ---------- Projektanfrage: Assistent in 3 Schritten ---------- */
  const form = $('[data-anfrage]');
  if (form) {
    const schritte = $$('.anfrage__schritt', form);
    const fortschritt = $$('.anfrage__fortschritt li', form);
    const standText = $('[data-schritt-text]', form);
    const status = $('.anfrage__status', form);
    const weiter = $('[data-weiter]', form), zurueck = $('[data-zurueck]', form), senden = $('[data-senden]', form);
    let akt = 0;
    const meldung = (text, art) => { status.textContent = text; status.className = 'anfrage__status ' + (art || ''); };
    const zeigen = (i, fokus) => {
      akt = i;
      schritte.forEach((s, j) => s.classList.toggle('ist-aktiv', j === i));
      fortschritt.forEach((li, j) => { li.classList.toggle('ist-aktiv', j === i); li.classList.toggle('ist-erledigt', j < i); });
      form.classList.toggle('ist-letzter', i === schritte.length - 1);
      zurueck.hidden = i === 0;
      standText.textContent = T.schritt.replace('{n}', i + 1);
      if (fokus) {
        form.scrollIntoView({ block: 'start', behavior: reduziert ? 'auto' : 'smooth' });
        const f = $('select, input:not([type="hidden"]):not([hidden]):not(.fotos__eingabe), textarea', schritte[i]);
        f && setTimeout(() => f.focus({ preventScroll: true }), reduziert ? 0 : 350);
      }
    };
    const pruefen = (i) => {
      for (const f of $$('input, select, textarea', schritte[i])) {
        if (f.type === 'file' || f.type === 'hidden') continue;
        if (!f.checkValidity()) { f.classList.add('ist-fehler'); f.reportValidity(); meldung(T.pflicht, 'fehler'); return false; }
        f.classList.remove('ist-fehler');
      }
      meldung('');
      return true;
    };
    weiter.addEventListener('click', () => { if (pruefen(akt)) zeigen(akt + 1, true); });
    zurueck.addEventListener('click', () => zeigen(akt - 1, true));
    zeigen(0, false);

    // Vorbelegung aus "Anfragen"-Links (Werte sind sprachunabhängig)
    $$('[data-leistung], [data-bereich]').forEach((a) => a.addEventListener('click', () => {
      if (a.dataset.leistung) $('#f-leistung').value = a.dataset.leistung;
      if (a.dataset.bereich) $('#f-branche').value = a.dataset.bereich;
      zeigen(0, false);
    }));

    // Fotos: verkleinern (max. 1600 px), als JPEG neu kodieren – entfernt Standort- und Kameradaten
    const eingabe = $('#f-fotos');
    const slots = ['foto1', 'foto2', 'foto3'].map((n) => $(`input[name="${n}"]`, form));
    const liste = $('[data-fotos-liste]', form);
    let fotos = [];
    let dtGeht = true;
    try { new DataTransfer(); } catch { dtGeht = false; }
    if (dtGeht && eingabe) eingabe.removeAttribute('name');
    const verkleinern = async (datei) => {
      const bild = await createImageBitmap(datei);
      const f = Math.min(1, 1600 / Math.max(bild.width, bild.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bild.width * f); c.height = Math.round(bild.height * f);
      c.getContext('2d').drawImage(bild, 0, 0, c.width, c.height);
      const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', .82));
      return new File([blob], datei.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
    };
    const zeichnen = () => {
      slots.forEach((s, i) => { const dt = new DataTransfer(); if (fotos[i]) dt.items.add(fotos[i]); s.files = dt.files; });
      liste.replaceChildren(...fotos.map((f, i) => {
        const li = document.createElement('li');
        const img = document.createElement('img'); img.src = URL.createObjectURL(f); img.alt = ''; img.onload = () => URL.revokeObjectURL(img.src);
        const name = document.createElement('span'); name.textContent = f.name.length > 22 ? f.name.slice(0, 20) + '…' : f.name;
        const weg = document.createElement('button'); weg.type = 'button'; weg.textContent = T.entfernen; weg.setAttribute('aria-label', T.entfernen + ': ' + f.name);
        weg.addEventListener('click', () => { fotos.splice(i, 1); zeichnen(); eingabe.focus(); });
        li.append(img, name, weg);
        return li;
      }));
    };
    if (dtGeht && eingabe) eingabe.addEventListener('change', async () => {
      const neu = [...eingabe.files];
      eingabe.value = '';
      meldung('');
      for (const d of neu) {
        if (fotos.length >= 3) { meldung(T.max, 'fehler'); break; }
        if (!/^image\/(jpeg|png|webp)$/.test(d.type)) { meldung(T.typ, 'fehler'); continue; }
        try { fotos.push(await verkleinern(d)); } catch { meldung(T.typ, 'fehler'); }
      }
      while (fotos.reduce((s, f) => s + f.size, 0) > 7.5 * 1024 * 1024) { fotos.pop(); meldung(T.gross, 'fehler'); }
      zeichnen();
    });

    const perMail = (d) => {
      const z = (k, w) => k + ': ' + (w || '–');
      const zeilen = [z('Leistung', d.get('leistung')), z('Branche', d.get('branche')), z('Zeitraum', d.get('zeitraum')), z('Material', d.get('material')),
        z('Fläche', d.get('flaeche')), z('Einsatzort', d.get('einsatzort')), z('Land', d.get('land')), '', z('Name', d.get('name')), z('Unternehmen', d.get('unternehmen')),
        z('E-Mail', d.get('email')), z('Telefon', d.get('telefon')), z('Sprache der Website', SPRACHE.toUpperCase()), '', d.get('nachricht') || ''];
      location.href = 'mailto:info@cleantech-pro.eu?subject=' + encodeURIComponent('Projektanfrage (' + SPRACHE.toUpperCase() + ') – ' + d.get('name')) + '&body=' + encodeURIComponent(zeilen.join('\n'));
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.classList.contains('ist-letzter')) { if (pruefen(akt)) zeigen(akt + 1, true); return; }
      for (let i = 0; i < schritte.length; i++) { if (!pruefen(i)) { zeigen(i, true); setTimeout(() => pruefen(i), 400); return; } }
      const daten = new FormData(form);
      if (daten.get('firma-url')) return; // Spam-Falle
      senden.disabled = true;
      meldung(T.sendet);
      const fotoHinweis = fotos.length ? ' ' + T.mailFotos : '';
      if (location.protocol === 'file:') { perMail(daten); senden.disabled = false; meldung(T.mail + fotoHinweis, 'ok'); return; }
      try {
        const antwort = await fetch('/', { method: 'POST', body: daten });
        if (!antwort.ok) throw new Error(String(antwort.status));
        form.classList.add('ist-gesendet');
        meldung(T.ok, 'ok');
      } catch {
        senden.disabled = false;
        meldung(T.fehler + fotoHinweis, 'fehler');
        perMail(daten);
      }
    });
  }

  /* ---------- Sprachmenü: schließt bei Klick daneben und mit Escape ---------- */
  const sprachMenue = $('.sprache');
  if (sprachMenue) {
    document.addEventListener('click', (e) => { if (sprachMenue.open && !sprachMenue.contains(e.target)) sprachMenue.open = false; });
    sprachMenue.addEventListener('keydown', (e) => { if (e.key === 'Escape') { sprachMenue.open = false; $('summary', sprachMenue).focus(); } });
  }

  /* ---------- Sprungmarken: Ziel genau treffen, auch wenn Bereiche erst beim Scrollen gerendert werden ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    const ziel = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (!ziel) return;
    e.preventDefault();
    const springen = (art) => ziel.scrollIntoView({ behavior: art, block: 'start' });
    springen(reduziert ? 'auto' : 'smooth');
    if (history.pushState) history.pushState(null, '', a.getAttribute('href'));
    let n = 0;
    const nachstellen = () => {
      const abstand = ziel.getBoundingClientRect().top - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
      if (Math.abs(abstand) > 6 && n++ < 5) { springen('auto'); setTimeout(nachstellen, 140); }
    };
    setTimeout(nachstellen, reduziert ? 60 : 950);
  });

  /* ---------- Jahreszahl ---------- */
  $$('[data-jahr]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
