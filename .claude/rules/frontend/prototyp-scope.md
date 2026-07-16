---
paths:
  - frontend/**/*
---
# Frontend-Prototyp Scope

## Backend-Anbindung

Das Backend (Booking Service) ist inzwischen gebaut und **angeschlossen** (siehe
[ADR-001](../../../docs/arc42/adrs/ADR-001-frontend-prototyp-und-booking-service.md)). Die
frühere Mock-Datenschicht (`frontend/src/lib/mock-data.ts`) ist entfallen.

- Datenbeschaffung über den fetch-Client in `frontend/src/lib/api.ts` gegen die REST-API
- Basis-URL des Backends über `VITE_API_URL` (siehe `frontend/.env.example`)
- Domänentypen, Konstanten und reine Helfer liegen in `frontend/src/lib/domain.ts`
- Seiten laden Daten per `useState`/`useEffect` und zeigen Lade-/Fehlerzustände

## SPA mit Routing

- `react-router-dom` für clientseitiges Routing nutzen
- URLs sollen sich beim Navigieren aktualisieren
- Routen in `frontend/src/App.tsx` definieren
