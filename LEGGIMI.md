# Cinque sotto zero, versione 1.0.1

Otto gare invernali in pixel art, da 1 a 4 giocatori a turno.

## Pubblicare su GitHub Pages
1. Carica tutti i file di questa cartella nella radice del repository.
2. Settings, Pages, Deploy from a branch, main, cartella / (root).
3. Apri il sito una volta con internet: poi funziona anche offline.

## File
- index.html: pagina e stile
- data.js: atleti in pixel
- core.js: grafica, bandiere, suoni
- salto.js: salto con gli sci
- piste.js: discesa, gigante, slittino, bob
- ritmo.js: fondo, biathlon, pattinaggio
- main.js: menu, torneo, salvataggi (VER = versione)
- sw.js: uso offline (a ogni modifica cambiare il nome della cache C)

Salvataggi nel browser, chiave `csz`. Il codice di ripristino li sposta tra dispositivi.

## Siti permessi
`index.html` ha una Content-Security-Policy: girano solo i suoi script (riconosciuti dall'impronta) e si contattano solo i siti elencati. Dopo ogni modifica agli script dentro `index.html` lanciare `python3 csp.py`, altrimenti l'app resta bianca. I siti permessi sono in `csp.py`.
