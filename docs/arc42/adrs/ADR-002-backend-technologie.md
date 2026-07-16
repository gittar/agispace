# ADR-002: Technologiewahl für den Booking Service

**Status**: Akzeptiert

## Kontext

Gemäß [ADR-001](./ADR-001-frontend-prototyp-und-booking-service.md) wird der Frontend-Prototyp um einen eigenständigen **Booking Service** (`backend/`) ergänzt, der die gesamte Buchungslogik serverseitig umsetzt und über eine REST API (JSON) mit der SPA kommuniziert.

Für diesen Service muss ein Technologie-Stack gewählt werden. Maßgeblich sind die Qualitätsziele aus der Arc42:

- **QS-2 (Zuverlässigkeit, höchste Priorität)**: Doppelbuchungen werden in 99,9 % der Fälle serverseitig verhindert, auch bei gleichzeitigen Buchungsversuchen innerhalb derselben Sekunde.
- **QS-1 (Performance)**: Suchergebnisse < 500 ms bei 150 gleichzeitigen Nutzern.
- **QS-4 (Erweiterbarkeit)**: Neuer Standort innerhalb eines Release-Zyklus (2 Wochen).

Rahmenbedingungen:

- Das Frontend ist in **TypeScript** (React 19, Vite) umgesetzt.
- Kleines Team, Fokus auf leichte **Wartbarkeit** und niedrige Einstiegshürde.
- Der Devcontainer basiert auf einem Node.js-Image mit Docker-in-Docker.

## Entscheidung

Wir implementieren den Booking Service mit folgendem Stack:

| Baustein | Wahl |
|----------|------|
| Sprache | **TypeScript** |
| Framework | **NestJS** |
| Datenbank | **PostgreSQL** |
| ORM / DB-Zugriff | **Prisma** |
| API-Doku | **OpenAPI** (via `@nestjs/swagger`, aus dem Code generiert) |
| Betrieb (lokal) | **Docker Compose** (PostgreSQL) |

Der Schutz vor Doppelbuchungen (QS-2) wird **auf Datenbankebene** über einen
PostgreSQL **Exclusion-Constraint** (`EXCLUDE USING gist`) auf Raum + Zeitfenster
garantiert — nicht nur in der Anwendungslogik. Damit sind auch konkurrierende
Buchungsversuche innerhalb derselben Sekunde zuverlässig ausgeschlossen.

## Begründung

### Warum eine relationale DB (PostgreSQL)?

QS-2 verlangt transaktionale Integrität bei nebenläufigen Buchungen. PostgreSQL
bietet dafür ausgereifte Mechanismen (Transaktionen, Constraints,
`EXCLUDE`-Constraints mit `btree_gist`). Der Exclusion-Constraint macht
überlappende Buchungen desselben Raums technisch unmöglich — die stärkste
verfügbare Garantie gegen Doppelbuchungen. Diese Entscheidung ist unabhängig von
der Sprachwahl und der eigentliche Kern zur Erfüllung von QS-2.

### Warum NestJS + TypeScript?

- **Ein Stack über das gesamte System**: Frontend und Backend teilen sich Sprache,
  Werkzeuge und mentales Modell. Das ist der größte Hebel für Wartbarkeit im
  kleinen Team und senkt den Bus-Faktor.
- **Struktur out-of-the-box**: NestJS bringt Module, Dependency Injection und
  Validierung mit — konsistenter, gut navigierbarer Code.
- **OpenAPI eingebaut**: `@nestjs/swagger` erzeugt die in ADR-001 geforderte
  API-Spezifikation direkt aus dem Code.
- **Passt zur Umgebung**: Der Devcontainer ist bereits ein Node-Image.

### Warum Prisma?

Typsicherer DB-Zugriff, lesbares Schema und ein solides Migrations-Tooling
(unterstützt QS-4). Der Exclusion-Constraint wird als manuelle SQL-Migration
ergänzt, da Prisma ihn nicht nativ im Schema abbildet.

## Betrachtete Alternativen

- **Kotlin/Java + Spring Boot** (INNOQ-Hausstack): Sehr reif und langlebig,
  exzellente Transaktions-Story. Verworfen zugunsten der Wartbarkeit durch einen
  einheitlichen TypeScript-Stack; für einen langfristigen Enterprise-Horizont
  bleibt es die naheliegende Alternative.
- **Rust (Axum/SQLx)**: Technisch voll geeignet, adressiert aber keinen der
  dominanten Treiber (die liegen in DB und Frontend) und erhöht Lernkurve sowie
  Wartungsaufwand. Verworfen.

## Konsequenzen

- Doppelbuchungsschutz liegt verbindlich in der DB; die Anwendungslogik prüft
  zusätzlich für verständliche Fehlermeldungen (HTTP 409).
- PostgreSQL muss für Entwicklung und Betrieb bereitstehen (lokal via Docker
  Compose).
- Höherer Pflegeaufwand durch npm-Abhängigkeiten (regelmäßige Updates).
