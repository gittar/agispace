---
paths:
  - backend/**/*
---

# Backend Micro-Architektur

Gilt für den **Booking Service** (`backend/`). Ausführliche Begründung und
Alternativen siehe [ADR-003](../../../docs/arc42/adrs/ADR-003-backend-microarchitektur.md).

Leitprinzip: **Angemessenheit** — so viel Struktur wie nötig, um die Fachlogik
klar und testbar zu halten, nicht mehr.

## Pattern: Pragmatische Schichtung mit gezielten DDD-Bausteinen

- **Schichtung:** `Controller → Service → PrismaService`. Prisma wird **direkt**
  in Services injiziert.
- **Kein Repository-Layer**, **kein Hexagonal/Ports & Adapters**, **keine
  Aggregate**. Struktur entsteht nur dort, wo echte Fachlogik steckt.
- **Modulschnitt fachlich**, nicht technisch (`standorte`, `raeume`,
  `buchungen`). Neue Fähigkeiten werden neue fachliche Module.

## Wohin welche Logik gehört

- **Format-Validierung** (Datum/Zeit-Regex, Pflichtfelder) → in DTOs via
  `class-validator`.
- **Fachliche Invarianten** rund um Zeit (Gültigkeit `von < bis`,
  Überschneidung) → in das Value Object `Zeitfenster`. Zeitlogik **nicht** in
  Controllern oder Services verstreuen.
- **Konfliktregel** (Raum darf sich im Zeitfenster nicht überschneiden) → in die
  `BelegungsPolicy` (Domain-Service). Dies ist die einzige fachliche Quelle
  dieser Regel.
- **Harte Doppelbuchungs-Garantie (QS-2)** → bleibt der PostgreSQL
  Exclusion-Constraint. Die Policy liefert die verständliche 409-Meldung im
  Normalfall; der Constraint fängt den nebenläufigen Grenzfall ab. Diese doppelte
  Absicherung ist gewollt — **den Constraint nicht entfernen**.

## Tests: Pyramide

- **Unit-Tests** für Fachlogik ohne I/O: `Zeitfenster`, `BelegungsPolicy`.
- **E2E-Tests** (supertest) für kritische Flüsse gegen eine Postgres-Test-DB —
  insbesondere den Doppelbuchungsschutz, da dieser im DB-Constraint liegt und
  nur end-to-end real prüfbar ist.

## Wann dieses Pattern neu zu bewerten ist

Bei deutlichem Wachstum, mehreren Persistenz-Backends oder stark steigender
Fachkomplexität: Repository-Pattern bzw. reicheres Domänenmodell erneut prüfen
und per neuer ADR entscheiden.
