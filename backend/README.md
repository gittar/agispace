# Calvin Booking Service

Backend (Booking Service) für das Raumbuchungssystem **Calvin**.
Setzt die serverseitige Buchungslogik um und stellt eine REST API (JSON) für die SPA bereit.

Technologiewahl siehe [ADR-002](../docs/arc42/adrs/ADR-002-backend-technologie.md).

## Stack

- **NestJS** (TypeScript)
- **PostgreSQL** + **Prisma** (ORM & Migrations)
- **OpenAPI** via `@nestjs/swagger` (Doku unter `/api`)

## Voraussetzungen

- Node.js 22+
- Docker (für PostgreSQL)

## Erststart

```bash
cd backend
npm install
cp .env.example .env          # bereits vorhanden

npm run db:up                 # PostgreSQL via Docker starten
npx prisma migrate deploy     # Schema + Constraints anwenden
npm run seed                  # realistische Beispieldaten laden

npm run start:dev             # Service unter http://localhost:3000
```

OpenAPI-Doku: <http://localhost:3000/api>

## Wichtige Befehle

| Aktion | Befehl |
|---|---|
| DB starten / stoppen | `npm run db:up` / `npm run db:down` |
| Migration erstellen & anwenden | `npm run prisma:migrate` |
| Prisma-Client generieren | `npm run prisma:generate` |
| Seed-Daten laden | `npm run seed` |
| Dev-Server (Watch) | `npm run start:dev` |
| Build | `npm run build` |

## API-Überblick

| Methode | Pfad | Zweck | Story |
|---|---|---|---|
| GET | `/standorte` | Standorte auflisten | CLVN-002 |
| GET | `/raeume?standortId=` | Räume (optional nach Standort) | CLVN-003 |
| GET | `/raeume/verfuegbar?standortId=&datum=&vonZeit=&bisZeit=` | Verfügbare Räume | CLVN-010 |
| GET | `/raeume/:id` | Raumdetails | CLVN-006 |
| GET | `/raeume/:id/belegung?datum=` | Belegte Zeitfenster | CLVN-011 |
| POST | `/buchungen` | Buchung anlegen (409 bei Konflikt) | CLVN-019 |
| GET | `/buchungen?gebuchtVon=` | Buchungen / „Meine Buchungen" | CLVN-022 |
| GET | `/buchungen/:id` | Buchungsdetails | CLVN-024 |
| PATCH | `/buchungen/:id` | Buchung ändern | CLVN-027 |
| DELETE | `/buchungen/:id` | Buchung stornieren | CLVN-026 |

## Doppelbuchungsschutz (QS-2)

Der Schutz vor Doppelbuchungen liegt **auf DB-Ebene**: ein PostgreSQL
Exclusion-Constraint (`raumbuchung_kein_overlap`, `EXCLUDE USING gist`)
macht überlappende Buchungen desselben Raums technisch unmöglich — auch bei
gleichzeitigen Anfragen innerhalb derselben Sekunde. Die Anwendung prüft
zusätzlich vorab, um eine verständliche `409 Conflict`-Meldung zu liefern.
