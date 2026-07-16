# ADR-003: Micro-Architektur des Booking Service

**Status**: Akzeptiert

## Kontext

Der Booking Service ist gemäß [ADR-002](./ADR-002-backend-technologie.md) mit
NestJS + Prisma + PostgreSQL umgesetzt und lauffähig (aktuell ~560 Zeilen,
fachlich in die Module `standorte`, `raeume`, `buchungen` geschnitten). Bevor der
Service wächst (geplante Erweiterungen: Arbeitsplatzbuchung, Reports, Auth), legen
wir seinen inneren Aufbau bewusst fest — als Leitplanke für künftige Änderungen
(QS-4 Erweiterbarkeit).

Leitprinzip ist **Angemessenheit**: So viel Struktur wie nötig, um die
Fachlogik klar und testbar zu halten — nicht mehr. Für einen Service dieser Größe
wäre eine schwergewichtige Architektur (Hexagonal, reiche Aggregate,
Repository-Abstraktion überall) Zeremonie ohne Gegenwert.

## Entscheidung

### 1. Pragmatische Schichtung, Prisma direkt in Services

`Controller → Service → PrismaService`. Es wird **keine** Repository-Schicht
eingezogen; der Prisma-Client wird direkt in die Services injiziert. Die Services
bleiben schlank und framework-nah.

### 2. Fachlicher Modulschnitt

Module folgen der Fachlichkeit (`standorte`, `raeume`, `buchungen`), nicht
technischen Schichten. Neue Fähigkeiten (z.B. Arbeitsplatzbuchung) entstehen als
neue fachliche Module.

### 3. Zeitfenster als Value Object

Ein Value Object `Zeitfenster` kapselt an einer Stelle:
- Konstruktion aus `datum` + `vonZeit`/`bisZeit`,
- die Gültigkeitsregel (`vonZeit` muss vor `bisZeit` liegen),
- die Überschneidungslogik (`ueberschneidet`).

Es ersetzt die heute über `common/zeit.ts` und den `BuchungenService`
verstreuten Helfer und Inline-Prüfungen.

### 4. Konfliktregel in einer Policy

Eine `BelegungsPolicy` (Domain-Service) bündelt die Regel „ein Raum darf sich in
einem Zeitfenster nicht überschneiden". Sie ist isoliert testbar und die einzige
fachliche Quelle dieser Regel.

Der PostgreSQL **Exclusion-Constraint** bleibt die **harte Garantie** (QS-2, siehe
ADR-002) — auch unter Nebenläufigkeit. Die Policy liefert im Normalfall die
verständliche, vorgelagerte Fehlermeldung (HTTP 409); der Constraint fängt den
nebenläufigen Grenzfall ab. Die doppelte Absicherung ist bewusst gewählt.

### 5. Teststrategie: Pyramide

- **Unit-Tests** für die Fachlogik ohne I/O: `Zeitfenster` und `BelegungsPolicy`.
- **E2E-Tests** (supertest) für die kritischen Flüsse gegen eine echte
  Postgres-Test-DB — insbesondere den Doppelbuchungsschutz (QS-2), da dieser im
  DB-Constraint sitzt und nur end-to-end real prüfbar ist.

### 6. Validierung: DTOs + Domäne getrennt

**Format-Validierung** (Regex für Datum/Zeit, Pflichtfelder) bleibt in den DTOs
via `class-validator`. **Fachliche Invarianten** (Gültigkeit, Überschneidung)
leben in Value Object bzw. Policy.

## Begründung

- **Struktur nur dort, wo Fachlichkeit steckt.** Die einzigen nicht-trivialen
  Regeln des Service betreffen Zeitfenster und Belegung — genau dafür entstehen
  ein Value Object und eine Policy. Alles andere bleibt einfacher CRUD-Fluss.
- **Prisma direkt** spart einen Layer, der bei diesem Umfang keinen Mehrwert
  brächte; die Testbarkeit wird stattdessen über E2E-Tests gegen eine Test-DB
  erreicht, die auch den DB-Constraint mit abdecken.
- **DB-Constraint als Wahrheit + Policy für UX** kombiniert verlässliche
  Zuverlässigkeit (QS-2) mit verständlichen Fehlermeldungen (QS-5).

## Betrachtete und verworfene Alternativen

- **Repository-Pattern / Ports & Adapters / Hexagonal**: Verworfen wegen
  Unverhältnismäßigkeit für die aktuelle Größe. Bei starkem Wachstum oder
  mehreren Persistenz-Backends erneut zu bewerten.
- **Reiches Domänenmodell (Aggregate)**: Verworfen; die Fachlogik ist auf ein
  Value Object und eine Policy fokussierbar, ohne vollständige Aggregate.
- **Nur DB-Constraint ohne Vorprüfung**: Verworfen, da ein Konflikt sonst nur als
  übersetzter DB-Fehler sichtbar würde — schlechtere Fehlerdiagnose und UX.
- **Nur Unit-Tests mit Prisma-Mock**: Verworfen, weil der Doppelbuchungsschutz
  (QS-2) im DB-Constraint liegt und von Mocks nicht erfasst wird.

## Konsequenzen

- Neue fachliche Regeln zu Zeit/Belegung gehören in `Zeitfenster` bzw.
  `BelegungsPolicy`, nicht verstreut in Controller/Service.
- Für E2E-Tests wird eine Postgres-Test-DB benötigt (lokal via Docker Compose).
- Diese ADR beschreibt das **Zielbild**. Die Umsetzung (Einführung von
  `Zeitfenster` und `BelegungsPolicy`, Aufbau der Testpyramide) erfolgt als
  separater Schritt; der bestehende Code ist damit noch nicht angepasst.
