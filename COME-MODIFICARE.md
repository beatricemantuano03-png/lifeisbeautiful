# Life is Beautiful: come funziona e come cambiarlo

Questa cartella è tutto il tuo blog. Non c'è niente da installare: GitHub la trasforma in sito da solo ogni volta che salvi una modifica, e dopo circa un minuto la vedi online.

## 1. Metterlo online (una volta sola)

1. Crea un account gratuito su **github.com**.
2. Clicca su **+** in alto a destra, poi **New repository**. Come nome scrivi `lifeisbeautiful`, tutto minuscolo. Lascialo **Public** e clicca **Create repository**. (Se usi un altro nome, cambia anche la riga `baseurl` in `_config.yml`.)
3. Nella pagina che si apre clicca **uploading an existing file**. Trascina dentro **il contenuto** di questa cartella (non la cartella stessa: i file e le sottocartelle che ci sono dentro). Poi clicca **Commit changes**.
   - Il file `.pages.yml` inizia con un punto, quindi sul Mac potrebbe essere invisibile e non venire caricato. Se dopo il caricamento non lo vedi nell'elenco, crealo a mano: **Add file**, **Create new file**, nome `.pages.yml`, e ci incolli dentro il contenuto (aprilo con TextEdit o con Blocco note).
4. Vai in **Settings**, poi **Pages**. Alla voce "Build and deployment" scegli **Deploy from a branch**, ramo `main`, cartella `/ (root)`, e clicca **Save**.
5. Dopo uno o due minuti il sito è online su `https://iltuonomeutente.github.io/lifeisbeautiful/`.

## 2. Far funzionare i moduli (Scrivimi, commenti, newsletter)

1. Crea un account gratuito su **formspree.io** con la tua email.
2. Crea un nuovo form (**New Form**). Ti dà un indirizzo tipo `https://formspree.io/f/xyzabcde`.
3. Copia solo la parte finale (`xyzabcde`) e mettila nel campo `formspree` del file `_data/impostazioni.yml`.

Da quel momento ogni messaggio, commento o iscrizione ti arriva per email, con scritto in cima di che tipo è.

## 3. Il pannello per scrivere (consigliato)

Vai su **app.pagescms.org**, entra con il tuo account GitHub e scegli il repository del blog. Vedrai un menu con:

- **Articoli**: scrivi, modifichi o cancelli gli articoli come in un editor normale.
- **Pagina "Chi sono"**: testo e foto.
- **Impostazioni del blog**: versione della home, modalità sera, codice Formspree, PayPal.
- **Pagina "Non sei solo/a"**: numeri e servizi d'aiuto.
- **Temi** e **"Come stai, davvero?"**.

Ogni volta che salvi lì, dopo circa un minuto la modifica è online.

## 4. Dove si cambia cosa (anche senza pannello)

Tutti i file si possono modificare direttamente su GitHub: apri il file e clicca sulla matita in alto a destra, poi **Commit changes**.

| Cosa vuoi cambiare | File |
|---|---|
| Un articolo | `_posts/` (un file per articolo) |
| Testo di "Chi sono", foto | `chi-sono.md` |
| Versione della home, Formspree, PayPal, frase in fondo | `_data/impostazioni.yml` |
| Numeri d'aiuto e "Tre piccole cose" | `_data/aiuto.yml` |
| I temi (nome, frase, colori) | `_data/temi.yml` |
| I pulsanti di "Come stai, davvero?" | `_data/umori.yml` |
| Le voci del menu | `_data/menu.yml` |
| I colori di tutto il sito | `assets/css/organic.css`, in alto (le righe `--color-...`) |
| Testi fissi della home | `index.html` |
| Privacy policy | `privacy.md` (**da completare prima di pubblicare**) |

## 5. Scrivere un articolo a mano

Crea un file in `_posts` con il nome `ANNO-MESE-GIORNO-titolo-senza-spazi.md`, per esempio `2027-01-10-un-nuovo-anno.md`. Dentro scrivi:

```
---
title: "Un nuovo anno"
date: 2027-01-10
tema: crescita
estratto: "La frase che compare nelle anteprime."
canzone: "Artista — Titolo"
canzone_link: ""
---

Il primo paragrafo.

Il secondo paragrafo.

> Una frase da mettere in evidenza nel riquadro grande.

Altri paragrafi...
```

- **tema** deve essere uno tra `rapporti`, `crescita`, `timidezza`, `cambiamenti` (o un tema che aggiungi in `_data/temi.yml`).
- I **minuti di lettura** si calcolano da soli.
- La firma "Con affetto, Bea" la aggiunge il sito.
- Una riga vuota separa i paragrafi. `**parola**` diventa grassetto, `*parola*` corsivo.

## 6. Approvare un commento

I commenti ti arrivano per email e non compaiono da soli. Quando vuoi pubblicarne uno, apri l'articolo (nel pannello trovi "Commenti approvati", oppure nel file la parte in alto) e aggiungi:

```
commenti:
  - nome: "Giulia"
    quando: "2 giorni fa"
    testo: "Il testo del commento."
```

## 7. Gli articoli d'esempio

I sei articoli nella cartella `_posts` sono segnaposto. Puoi cancellarli quando hai i tuoi: il sito ha bisogno di almeno un articolo per la home.

## 8. Collegare il tuo dominio

1. Compra il dominio (per esempio da Cloudflare, Namecheap, Aruba o Register.it).
2. Su GitHub: **Settings**, **Pages**, **Custom domain**. Scrivi il dominio con il www (`www.iltuodominio.it`) e salva.
3. Nel pannello di chi ti ha venduto il dominio, alla voce DNS, aggiungi:
   - quattro record **A** per `@` con questi valori: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - un record **CNAME** per `www` con valore `iltuonomeutente.github.io`
4. Aspetta (a volte qualche ora). Poi torna in **Settings › Pages** e spunta **Enforce HTTPS**.
5. In `_config.yml` scrivi il dominio alla voce `url`, per esempio `url: "https://www.iltuodominio.it"`, e svuota la riga sotto: `baseurl: ""`. Senza questo passaggio il sito col dominio si vede senza colori. Nel file `.pages.yml`, in alto, cambia anche `output: /lifeisbeautiful/assets/img` in `output: /assets/img`.

## 9. Offrimi un tè

Il riquadro compare solo quando scrivi il tuo nome utente PayPal.me nel campo `paypal_me` di `_data/impostazioni.yml`. Il link PayPal.me lo crei dal tuo account PayPal. Ricordati di aggiungere PayPal nella privacy policy.
