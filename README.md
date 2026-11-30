# TES-Helfer

Helfer-App für *The Elder Scrolls: Betrayal of the Second Era* (Tagesablauf, Kampfablauf,
Schlacht-Simulator, Abenteurer, Charaktere, Provinzkarte). Läuft komplett im Browser,
alle Daten bleiben auf dem jeweiligen Gerät (localStorage). Handy und PC tauschen Tag/EP
über einen Übergabecode aus.

## Aufbau

```
src/
  index.src.html      Seitengerüst mit Platzhaltern
  css/                Stile
  js/                 Programmteile (Reihenfolge steht in index.src.html)
  data/               große Datenblöcke (Karten, Symbole, Porträts, Fertigkeiten)
build.js              setzt alles zu docs/index.html zusammen
docs/index.html       fertige App (das liefert GitHub Pages aus)
tests/                Browser-Test für den Übergabecode
```

Neue Daten (Provinzen, Karten, Regionsregeln, Gegner) kommen in `src/js` bzw. `src/data`.
Nach jeder Änderung: `node build.js` und `docs/index.html` mit committen.

## Veröffentlichen mit GitHub Pages

1. Neues Repository anlegen (z. B. `tes-helfer`), nicht das Vereinsplaner-Repo.
2. Diesen Ordnerinhalt hochladen/pushen (Branch `main`).
3. Im Repository: Settings → Pages → „Deploy from a branch“ → Branch `main`, Ordner `/docs`.
4. Nach einer Minute ist die App unter `https://<benutzername>.github.io/tes-helfer/` erreichbar.
5. Auf dem Handy den Link öffnen und „Zum Startbildschirm hinzufügen“ wählen.

Die Daten liegen pro Gerät und pro Adresse im Browser. Wer die Adresse wechselt,
verliert dort den Stand; vorher über „Exportieren“ sichern.

## Test

```
npm i playwright
APP=$PWD/docs/index.html node tests/uebergabe.test.js
```
