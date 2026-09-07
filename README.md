# 🍳 MeineRezepte – Frontend

Ein einfaches Angular-Frontend zur Verwaltung eigener Kochrezepte. Rezepte werden als
Pfannen-Karten dargestellt, können angelegt, geöffnet, bearbeitet (Zutaten) und
gelöscht werden. Die Daten werden über eine REST-API von einem separaten Backend
geladen und gespeichert.

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Inhaltsverzeichnis

- [Über das Projekt](#über-das-projekt)
- [Screenshots](#screenshots)
- [Tech-Stack](#tech-stack)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Projekt starten](#projekt-starten)
- [Seiten & Komponenten im Detail](#seiten--komponenten-im-detail)
  - [1. Rezeptübersicht](#1-rezeptübersicht-recipe-list)
  - [2. Rezept-Detail-Popup (Zutaten bearbeiten)](#2-rezept-detail-popup-zutaten-bearbeiten)
  - [3. Neues-Rezept-Popup](#3-neues-rezept-popup)
- [Backend-Anbindung / API](#backend-anbindung--api)
- [Projektstruktur](#projektstruktur)
- [Build](#build)
- [Tests](#tests)
- [Bekannte Einschränkungen](#bekannte-einschränkungen)
- [Roadmap](#roadmap)
- [Autor](#autor)
- [Lizenz](#lizenz)

---

## Über das Projekt

**MeineRezepte** ist eine kleine, aber liebevoll gestaltete Single-Page-Application
zum Verwalten von Kochrezepten. Statt klassischer Listen werden Rezepte als
gusseiserne Pfannen mit farbigem Glow-Effekt dargestellt. Jede Pfanne lässt sich
anklicken, um die Zutatenliste einzusehen und zu bearbeiten.

**Funktionsumfang:**
- 📋 Rezepte in einer Kartenansicht anzeigen
- ➕ Neues Rezept per Popup anlegen
- ✏️ Zutaten eines Rezepts hinzufügen, bearbeiten und entfernen
- 🗑️ Rezepte löschen
- 🔌 Vollständige Anbindung an ein REST-Backend (`GET`, `POST`, `PUT`, `DELETE`)

---

## Screenshots

> 📸 **Hinweis:** Bitte eigene Screenshots der laufenden App im Ordner
> `docs/screenshots/` ablegen (Dateinamen wie unten verwenden) – dann werden sie
> hier auf GitLab automatisch angezeigt.

| Rezeptübersicht | Rezept bearbeiten | Neues Rezept |
|---|---|---|
| ![Rezeptübersicht](docs/screenshots/uebersicht.png) | ![Rezept bearbeiten](docs/screenshots/rezept-bearbeiten.png) | ![Neues Rezept](docs/screenshots/neues-rezept.png) |

<details>
<summary>So fügst du eigene Screenshots hinzu</summary>

1. App lokal starten (`npm start`, siehe unten) und Backend auf Port `3000` laufen lassen.
2. Screenshots der drei Ansichten machen (z. B. mit dem Browser-Screenshot-Tool oder `Cmd/Win + Shift + S`).
3. Bilder im Ordner `docs/screenshots/` unter genau diesen Namen speichern:
   - `uebersicht.png`
   - `rezept-bearbeiten.png`
   - `neues-rezept.png`
4. Commit & Push – die Tabelle oben rendert die Bilder dann automatisch in GitLab.

</details>

---

## Tech-Stack

| Bereich | Technologie |
|---|---|
| Framework | [Angular](https://angular.dev) 21 (Standalone Components) |
| Sprache | TypeScript 5.9 |
| Styling | CSS3, [Bootstrap](https://getbootstrap.com/) |
| HTTP | `@angular/common/http` (`HttpClient`) |
| Forms | `FormsModule` (Template-driven / `ngModel`) |
| Tests | Vitest |
| Formatierung | Prettier |

---

## Voraussetzungen

- [Node.js](https://nodejs.org/) (empfohlen: aktuelle LTS-Version)
- npm (wird mit Node.js installiert)
- [Angular CLI](https://angular.dev/tools/cli) (optional global, sonst über `npx ng`)
- Ein laufendes **MeineRezepte-Backend** unter `http://localhost:3000` (separates Repository)

---

## Installation

```bash
# Repository klonen
git clone https://gitlab.rz.htw-berlin.de/s0598364/meinerezepte.git
cd meinerezepte/meinerezepte

# Abhängigkeiten installieren
npm install
```

---

## Projekt starten

```bash
npm start
# äquivalent zu: ng serve
```

Die App ist danach unter **http://localhost:4200** erreichbar.

> ⚠️ Wichtig: Das Backend muss parallel unter `http://localhost:3000` laufen,
> da die API-URL aktuell fest im Code hinterlegt ist (siehe
> [Bekannte Einschränkungen](#bekannte-einschränkungen)).

---

## Seiten & Komponenten im Detail

Die App besteht aus **einer Hauptseite** (`RecipeListComponent`), die zwei
Popup-Ansichten (Modals) ein- und ausblendet. Es gibt kein klassisches Routing
zwischen mehreren URLs – alles spielt sich auf einer Seite ab.

### 1. Rezeptübersicht (`recipe-list`)

Die Startseite der App. Zeigt alle gespeicherten Rezepte als kreisrunde
"Pfannen"-Karten in einem responsiven Grid an.

**Was passiert hier:**
- Beim Laden (`ngOnInit`) wird `GET /api/recipes` aufgerufen und alle Rezepte
  vom Backend geholt.
- Jede Karte zeigt den Rezeptnamen und besitzt einen individuellen Glow-Farbton.
- Klick auf eine Karte öffnet das **Rezept-Detail-Popup** mit den Zutaten dieses Rezepts.
- Ein „✕“-Button auf jeder Karte löscht das jeweilige Rezept sofort
  (`DELETE /api/recipes/:id`), ohne die Detailansicht zu öffnen.
- Ein großer „+“-Button unterhalb des Grids öffnet das **Neues-Rezept-Popup**.

**Relevante Dateien:**
`src/app/pages/recipe-list/recipe-list.ts`, `.html`, `.css`

### 2. Rezept-Detail-Popup (Zutaten bearbeiten)

Öffnet sich als Overlay, sobald eine Rezeptkarte angeklickt wird.

**Was passiert hier:**
- Zeigt den Namen des Rezepts sowie eine editierbare Liste aller Zutaten
  (jede Zutat ist ein Textfeld).
- Zutaten können direkt im Textfeld geändert, per „❌“ entfernt oder über das
  Eingabefeld „Neue Zutat“ + „Hinzufügen“ ergänzt werden.
- Der „Speichern“-Button sendet die aktualisierte Zutatenliste per
  `PUT /api/recipes/:id` an das Backend und lädt danach die Rezeptliste neu.
- „← Zurück“ schließt das Popup ohne zu speichern.

**Relevante Datei:** dieselbe `recipe-list`-Komponente (gesteuert über
`selectedRecipe` / `editedRecipe`)

### 3. Neues-Rezept-Popup

Öffnet sich über den „+“-Button auf der Übersichtsseite.

**Was passiert hier:**
- Eingabefeld für den Rezeptnamen.
- „Speichern“ legt ein neues Rezept mit leerer Zutatenliste an
  (`POST /api/recipes`) und schließt anschließend das Popup.
- „← Zurück“ bricht den Vorgang ab, ohne etwas zu speichern.
- Nach dem Speichern erscheint das neue Rezept sofort als Karte in der Übersicht.

---

## Backend-Anbindung / API

Das Frontend kommuniziert mit folgenden Endpunkten (Basis-URL aktuell:
`http://localhost:3000/api/recipes`):

| Methode | Endpunkt | Zweck |
|---|---|---|
| `GET` | `/api/recipes` | Alle Rezepte laden |
| `POST` | `/api/recipes` | Neues Rezept anlegen (`{ name, ingredients: [] }`) |
| `PUT` | `/api/recipes/:id` | Zutatenliste eines Rezepts aktualisieren |
| `DELETE` | `/api/recipes/:id` | Rezept löschen |

---

## Projektstruktur

```
meinerezepte/
├── public/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   └── recipe-list/        # Haupt-/einzige Seite der App
│   │   │       ├── recipe-list.ts
│   │   │       ├── recipe-list.html
│   │   │       └── recipe-list.css
│   │   ├── app.ts                  # Root-Komponente
│   │   ├── app.html
│   │   ├── app.config.ts           # Provider (Router, HttpClient, ...)
│   │   └── app.routes.ts           # Routing (aktuell leer)
│   ├── assets/
│   │   └── images/kueche.jpg       # Hintergrundbild
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── tsconfig*.json
```

---

## Build

```bash
npm run build
```

Die kompilierten Dateien landen im `dist/`-Ordner und können auf einem
beliebigen statischen Webserver bereitgestellt werden.

---

## Tests

```bash
npm test
```

Führt die Unit-Tests mit Vitest aus.

---

## Bekannte Einschränkungen

- Die Backend-URL (`http://localhost:3000/api/recipes`) ist **hart codiert** in
  `recipe-list.ts` statt über `environment.ts` konfigurierbar zu sein.
- Es gibt keine Fehleranzeige in der UI – Fehler werden aktuell nur in der
  Browser-Konsole geloggt.
- Kein Routing / keine eigenen URLs für die Popups (rein zustandsbasiert über
  Component-Variablen gesteuert).
- Keine Nutzer-Authentifizierung.

---

## Roadmap

- [ ] Backend-URL über `environment.ts` konfigurierbar machen
- [ ] Fehler- und Ladezustände visuell im UI anzeigen
- [ ] Rezeptbilder / Mengenangaben pro Zutat ergänzen
- [ ] Suche und Filter für Rezepte

---

## Autor

Projekt im Rahmen eines Studiums an der HTW Berlin.

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz (sofern nicht anders angegeben).
