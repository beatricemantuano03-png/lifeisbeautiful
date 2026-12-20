// Le parti del blog che si muovono: modalità sera, ricerca nell'archivio,
// "Come stai, davvero?", i moduli e "Offrimi un tè".
(function () {
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  // Bottoni a scelta: accende quello scelto, spegne gli altri
  function accendi(bottoni, scelto) {
    bottoni.forEach(function (b) {
      var on = b === scelto;
      b.classList.toggle('btn-primary', on);
      b.classList.toggle('btn-secondary', !on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  // ── Modalità sera ───────────────────────────────────────────
  var sera = $('[data-sera]');
  if (sera) {
    var aggiorna = function () {
      sera.setAttribute('aria-pressed', document.documentElement.getAttribute('data-theme') === 'night' ? 'true' : 'false');
    };
    aggiorna();
    sera.addEventListener('click', function () {
      var nuovo = document.documentElement.getAttribute('data-theme') === 'night' ? 'day' : 'night';
      document.documentElement.setAttribute('data-theme', nuovo);
      try { localStorage.setItem('tema-colore', nuovo); } catch (e) {}
      aggiorna();
    });
  }

  // ── "Torna indietro" negli articoli ──────────────────────────
  var indietro = $('[data-indietro]');
  if (indietro) {
    indietro.addEventListener('click', function (e) {
      try {
        if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
          e.preventDefault();
          history.back();
        }
      } catch (err) {}
    });
  }

  // ── Archivio: ricerca e filtri per tema ─────────────────────
  var archivio = $('[data-archivio]');
  if (archivio) {
    var cerca = $('[data-cerca]', archivio);
    var filtri = $$('[data-filtro]', archivio);
    var voci = $$('.voce-archivio', archivio);
    var mesi = $$('[data-mese]', archivio);
    var conta = $('[data-conta]', archivio);
    var vuoto = $('[data-vuoto]', archivio);
    var temaScelto = 'tutti';

    var applica = function () {
      var q = (cerca.value || '').trim().toLowerCase();
      var n = 0;
      voci.forEach(function (v) {
        var ok = (temaScelto === 'tutti' || v.getAttribute('data-tema') === temaScelto) &&
                 (!q || v.getAttribute('data-testo').indexOf(q) !== -1);
        v.hidden = !ok;
        if (ok) n++;
      });
      mesi.forEach(function (m) { m.hidden = !$$('.voce-archivio', m).some(function (v) { return !v.hidden; }); });
      conta.textContent = n === 1 ? '1 articolo, scritto con cura.' : n + ' articoli, scritti con cura.';
      vuoto.hidden = n !== 0;
    };

    filtri.forEach(function (f) {
      f.addEventListener('click', function () {
        temaScelto = f.getAttribute('data-filtro');
        accendi(filtri, f);
        applica();
      });
    });
    cerca.addEventListener('input', applica);

    // Arrivando da un tema (articoli/?tema=crescita) il filtro è già scelto
    var daUrl = new URLSearchParams(location.search).get('tema');
    var filtroUrl = daUrl && filtri.filter(function (f) { return f.getAttribute('data-filtro') === daUrl; })[0];
    if (filtroUrl) { temaScelto = daUrl; accendi(filtri, filtroUrl); applica(); }
  }

  // ── Home bacheca: "Come stai, davvero?" ─────────────────────
  var umori = $('[data-umori]');
  if (umori) {
    var bottoniUmore = $$('[data-umore]', umori);
    bottoniUmore.forEach(function (b) {
      b.addEventListener('click', function () {
        var giaAperto = b.getAttribute('aria-pressed') === 'true';
        $$('.umore-risposta').forEach(function (r) { r.hidden = true; });
        if (giaAperto) {
          accendi(bottoniUmore, null);
        } else {
          accendi(bottoniUmore, b);
          document.getElementById('umore-' + b.getAttribute('data-umore')).hidden = false;
        }
      });
    });
  }

  // ── Scrivimi: anonimo o con il nome ─────────────────────────
  var scrivimi = $('[data-scrivimi]');
  if (scrivimi) {
    var modi = $$('[data-modo]', scrivimi);
    var campi = $('[data-campi-nome]', scrivimi);
    modi.forEach(function (m) {
      m.addEventListener('click', function () {
        accendi(modi, m);
        var conNome = m.getAttribute('data-modo') === 'nome';
        campi.hidden = !conNome;
        // In anonimo nome ed email non vengono proprio inviati
        $$('input', campi).forEach(function (i) { i.disabled = !conNome; });
      });
    });
    var ancora = $('[data-scrivi-ancora]');
    if (ancora) {
      ancora.addEventListener('click', function () {
        scrivimi.reset();
        scrivimi.hidden = false;
        $('#scrivimi-ok').hidden = true;
        accendi(modi, modi[0]);
        campi.hidden = true;
        $$('input', campi).forEach(function (i) { i.disabled = true; });
        $('textarea', scrivimi).focus();
      });
    }
  }

  // ── Invio dei moduli a Formspree, senza cambiare pagina ─────
  $$('form[data-modulo]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bottone = $('button[type="submit"]', form);
      if (!form.getAttribute('action')) {
        alert('Il modulo non è ancora collegato: manca il codice Formspree in _data/impostazioni.yml.');
        return;
      }
      bottone.disabled = true;
      fetch(form.getAttribute('action'), {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (r) {
        if (!r.ok) throw new Error('invio non riuscito');
        var box = form.getAttribute('data-ok-box');
        if (box) {
          form.hidden = true;
          var ok = $(box);
          ok.hidden = false;
          ok.focus();
        } else {
          var grazie = document.createElement('p');
          grazie.className = 'modulo-grazie';
          grazie.setAttribute('role', 'status');
          grazie.textContent = form.getAttribute('data-ok');
          form.replaceWith(grazie);
        }
      }).catch(function () {
        bottone.disabled = false;
        alert('Non sono riuscita a inviare il messaggio. Riprova tra poco.');
      });
    });
  });

  // ── Offrimi un tè ───────────────────────────────────────────
  var te = $('[data-te]');
  if (te) {
    var opzioni = $$('.te-opzione', te);
    var link = $('[data-te-link]', te);
    var scegli = function (o) {
      opzioni.forEach(function (x) { x.setAttribute('aria-checked', x === o ? 'true' : 'false'); });
      var importo = o.getAttribute('data-importo');
      link.href = 'https://paypal.me/' + te.getAttribute('data-paypal') + '/' + importo + 'EUR';
      link.textContent = 'Offri ' + importo + ' €';
    };
    opzioni.forEach(function (o) { o.addEventListener('click', function () { scegli(o); }); });
    var iniziale = opzioni.filter(function (o) { return o.getAttribute('aria-checked') === 'true'; })[0] || opzioni[0];
    if (iniziale) scegli(iniziale);
  }
})();
