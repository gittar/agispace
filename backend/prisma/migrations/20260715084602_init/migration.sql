-- CreateEnum
CREATE TYPE "Land" AS ENUM ('DE', 'CH');

-- CreateTable
CREATE TABLE "standort" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "land" "Land" NOT NULL,

    CONSTRAINT "standort_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "konferenzraum" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "kapazitaet" INTEGER NOT NULL,
    "ausstattung" TEXT[],
    "standortId" TEXT NOT NULL,

    CONSTRAINT "konferenzraum_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "raumbuchung" (
    "id" TEXT NOT NULL,
    "raumId" TEXT NOT NULL,
    "datum" TEXT NOT NULL,
    "vonZeit" TEXT NOT NULL,
    "bisZeit" TEXT NOT NULL,
    "titel" TEXT NOT NULL,
    "gebuchtVon" TEXT NOT NULL,
    "notiz" TEXT,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "raumbuchung_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "konferenzraum_standortId_idx" ON "konferenzraum"("standortId");

-- CreateIndex
CREATE INDEX "raumbuchung_raumId_datum_idx" ON "raumbuchung"("raumId", "datum");

-- AddForeignKey
ALTER TABLE "konferenzraum" ADD CONSTRAINT "konferenzraum_standortId_fkey" FOREIGN KEY ("standortId") REFERENCES "standort"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "raumbuchung" ADD CONSTRAINT "raumbuchung_raumId_fkey" FOREIGN KEY ("raumId") REFERENCES "konferenzraum"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
