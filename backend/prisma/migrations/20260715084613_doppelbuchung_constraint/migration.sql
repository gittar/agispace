-- QS-2: Doppelbuchungen serverseitig verhindern.
-- Ein Exclusion-Constraint garantiert auf DB-Ebene, dass es für denselben
-- Raum keine zwei sich überschneidenden Zeitfenster geben kann — auch bei
-- konkurrierenden Buchungsversuchen innerhalb derselben Sekunde.

-- Erlaubt Gleichheitsvergleiche (raumId) innerhalb eines GiST-Index.
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE "raumbuchung"
  ADD CONSTRAINT "raumbuchung_kein_overlap"
  EXCLUDE USING gist (
    "raumId" WITH =,
    tsrange("startsAt", "endsAt") WITH &&
  );