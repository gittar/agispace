-- CreateEnum
CREATE TYPE "CateringStufe" AS ENUM ('GETRAENKE', 'SNACKS', 'VERPFLEGUNG');

-- AlterTable
ALTER TABLE "raumbuchung" ADD COLUMN     "catering" "CateringStufe";
