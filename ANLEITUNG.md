# Vorratskammer als App aufs Handy

Die App funktioniert sofort, auch ohne Firebase. Dann speichert sie aber nur auf dem einen Gerät.
Mit Firebase hast du dasselbe auf Handy und PC, und die App läuft trotzdem offline.

## 1. Firebase einrichten (einmalig, ca. 10 Minuten)

1. Öffne https://console.firebase.google.com und lege ein **neues Projekt** an, z. B. „vorratskammer“. Google Analytics brauchst du nicht.
2. **Authentication** → „Jetzt starten“ → Anmeldemethode **E-Mail/Passwort** aktivieren.
3. **Firestore Database** → „Datenbank erstellen“ → Standort `europe-west3 (Frankfurt)` → im **Produktionsmodus** starten.
4. In Firestore auf den Reiter **Regeln** gehen, den Inhalt der Datei `firestore.rules` hineinkopieren und **Veröffentlichen**.
   Damit sieht jeder nur seine eigenen Daten.
5. **Projekteinstellungen** (Zahnrad) → „Deine Apps“ → Web-Symbol `</>` → App registrieren (Hosting-Haken nicht nötig).
   Den angezeigten Block `const firebaseConfig = { … }` kopieren.
6. In der Datei `firebase-config.js` die Zeile `window.FIREBASE_CONFIG = null;` ersetzen durch
   `window.FIREBASE_CONFIG = { …dein kopierter Inhalt… };`

## 2. Online stellen (https ist nötig, damit es eine echte App wird)

**Variante A – ohne Installation (Netlify Drop):**
1. Kostenloses Konto auf https://app.netlify.com anlegen.
2. Auf https://app.netlify.com/drop den ganzen Ordner `vorratskammer` ins Fenster ziehen.
3. Du bekommst eine Adresse wie `https://….netlify.app`. Unter „Site configuration“ kannst du den Namen ändern.
4. Für Updates später den Ordner unter „Deploys“ erneut hineinziehen.

**Variante B – Firebase Hosting (braucht Node.js):**
```
npm install -g firebase-tools
firebase login
firebase init hosting     (Ordner: .  ·  Single-Page-App: Nein)
firebase deploy
```

Danach in Firebase unter **Authentication → Einstellungen → Autorisierte Domains** deine Adresse (z. B. `….netlify.app`) hinzufügen.

## 3. Aufs iPhone holen

1. Die Adresse in **Safari** öffnen (nicht in Chrome).
2. Teilen-Symbol → **„Zum Home-Bildschirm“** → Hinzufügen.
3. App öffnen → **Konto erstellen** mit E-Mail und Passwort. Auf weiteren Geräten meldest du dich mit denselben Daten an.

## 4. Deinen bisherigen Bestand übernehmen

1. In der Claude-Version unten **„Sichern & Wiederherstellen“** → **„Daten kopieren (für die Handy-App)“**.
2. In der neuen App ebenfalls **„Sichern & Wiederherstellen“** öffnen, den Text einfügen → **„Text importieren“**.
   Wenn du das doppelt machst, wird nichts doppelt angelegt.

## Was anders ist als in der Claude-Version

- **Kassenbon einlesen fehlt.** Dafür braucht es Claude, und das geht nur in der Claude-Version. Du kannst Bons dort weiter einlesen und den Bestand dann neu übertragen.
- Sicherungen kannst du jetzt auch als Datei herunterladen und wieder einlesen.
