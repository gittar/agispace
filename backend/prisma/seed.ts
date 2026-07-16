/**
 * Seed-Daten für den Calvin Booking Service.
 * Übernimmt die realistischen Mock-Daten des Frontend-Prototyps
 * (Standorte, Konferenzräume, bestehende Buchungen).
 */
import { PrismaClient, Land, CateringStufe } from '@prisma/client';

const prisma = new PrismaClient();

const standorte: { id: string; name: string; land: Land }[] = [
  { id: 'monheim', name: 'Monheim', land: Land.DE },
  { id: 'berlin', name: 'Berlin', land: Land.DE },
  { id: 'hamburg', name: 'Hamburg', land: Land.DE },
  { id: 'koeln', name: 'Köln', land: Land.DE },
  { id: 'muenchen', name: 'München', land: Land.DE },
  { id: 'offenbach', name: 'Offenbach', land: Land.DE },
  { id: 'zuerich', name: 'Zürich', land: Land.CH },
  { id: 'baar', name: 'Baar', land: Land.CH },
];

const raeume: {
  id: string;
  name: string;
  standortId: string;
  kapazitaet: number;
  ausstattung: string[];
}[] = [
  {
    id: 'koeln-rheinblick',
    name: 'Rheinblick',
    standortId: 'koeln',
    kapazitaet: 8,
    ausstattung: ['Beamer', 'Whiteboard', 'Videokonferenz'],
  },
  {
    id: 'koeln-domblick',
    name: 'Domblick',
    standortId: 'koeln',
    kapazitaet: 4,
    ausstattung: ['TV-Bildschirm', 'Videokonferenz'],
  },
  {
    id: 'koeln-suedstadt',
    name: 'Südstadt',
    standortId: 'koeln',
    kapazitaet: 12,
    ausstattung: [
      'Beamer',
      'Whiteboard',
      'Flipchart',
      'Videokonferenz',
      'Telefonkonferenz',
    ],
  },
  {
    id: 'koeln-veedel',
    name: 'Veedel',
    standortId: 'koeln',
    kapazitaet: 2,
    ausstattung: ['TV-Bildschirm'],
  },
  {
    id: 'berlin-spree',
    name: 'Spree',
    standortId: 'berlin',
    kapazitaet: 10,
    ausstattung: ['Beamer', 'Whiteboard', 'Videokonferenz'],
  },
  {
    id: 'berlin-fernsehturm',
    name: 'Fernsehturm',
    standortId: 'berlin',
    kapazitaet: 6,
    ausstattung: ['TV-Bildschirm', 'Whiteboard'],
  },
  {
    id: 'berlin-brandenburg',
    name: 'Brandenburg',
    standortId: 'berlin',
    kapazitaet: 20,
    ausstattung: ['Beamer', 'Flipchart', 'Videokonferenz', 'Telefonkonferenz'],
  },
  {
    id: 'hamburg-elbe',
    name: 'Elbe',
    standortId: 'hamburg',
    kapazitaet: 8,
    ausstattung: ['Beamer', 'Whiteboard', 'Videokonferenz'],
  },
  {
    id: 'hamburg-alster',
    name: 'Alster',
    standortId: 'hamburg',
    kapazitaet: 4,
    ausstattung: ['TV-Bildschirm'],
  },
  {
    id: 'hamburg-speicherstadt',
    name: 'Speicherstadt',
    standortId: 'hamburg',
    kapazitaet: 14,
    ausstattung: ['Beamer', 'Whiteboard', 'Flipchart', 'Videokonferenz'],
  },
  {
    id: 'muenchen-isar',
    name: 'Isar',
    standortId: 'muenchen',
    kapazitaet: 6,
    ausstattung: ['Beamer', 'Videokonferenz'],
  },
  {
    id: 'muenchen-eisbach',
    name: 'Eisbach',
    standortId: 'muenchen',
    kapazitaet: 10,
    ausstattung: ['Beamer', 'Whiteboard', 'Videokonferenz', 'Telefonkonferenz'],
  },
  {
    id: 'monheim-rheinaue',
    name: 'Rheinaue',
    standortId: 'monheim',
    kapazitaet: 12,
    ausstattung: ['Beamer', 'Whiteboard', 'Flipchart', 'Videokonferenz'],
  },
  {
    id: 'monheim-gaensebluemchen',
    name: 'Gänseblümchen',
    standortId: 'monheim',
    kapazitaet: 4,
    ausstattung: ['TV-Bildschirm', 'Whiteboard'],
  },
  {
    id: 'offenbach-main',
    name: 'Main',
    standortId: 'offenbach',
    kapazitaet: 8,
    ausstattung: ['Beamer', 'Whiteboard', 'Videokonferenz'],
  },
  {
    id: 'offenbach-buesing',
    name: 'Büsing',
    standortId: 'offenbach',
    kapazitaet: 6,
    ausstattung: ['TV-Bildschirm', 'Videokonferenz'],
  },
  {
    id: 'zuerich-limmat',
    name: 'Limmat',
    standortId: 'zuerich',
    kapazitaet: 10,
    ausstattung: ['Beamer', 'Whiteboard', 'Videokonferenz'],
  },
  {
    id: 'zuerich-uetliberg',
    name: 'Uetliberg',
    standortId: 'zuerich',
    kapazitaet: 4,
    ausstattung: ['TV-Bildschirm'],
  },
  {
    id: 'baar-zugersee',
    name: 'Zugersee',
    standortId: 'baar',
    kapazitaet: 8,
    ausstattung: ['Beamer', 'Whiteboard', 'Videokonferenz'],
  },
  {
    id: 'baar-hoellgrotten',
    name: 'Höllgrotten',
    standortId: 'baar',
    kapazitaet: 12,
    ausstattung: ['Beamer', 'Flipchart', 'Videokonferenz', 'Telefonkonferenz'],
  },
];

const buchungen: {
  id: string;
  raumId: string;
  datum: string;
  vonZeit: string;
  bisZeit: string;
  titel: string;
  gebuchtVon: string;
  catering?: CateringStufe;
}[] = [
  {
    id: 'b-1001',
    raumId: 'koeln-rheinblick',
    datum: '2026-07-17',
    vonZeit: '11:00',
    bisZeit: '12:00',
    titel: 'Architektur-Review',
    gebuchtVon: 'Maren Voss',
  },
  {
    id: 'b-1002',
    raumId: 'koeln-rheinblick',
    datum: '2026-07-17',
    vonZeit: '14:00',
    bisZeit: '15:30',
    titel: 'Kunden-Call ACME',
    gebuchtVon: 'Jonas Feld',
    catering: 'GETRAENKE',
  },
  {
    id: 'b-1003',
    raumId: 'koeln-suedstadt',
    datum: '2026-07-17',
    vonZeit: '09:00',
    bisZeit: '17:00',
    titel: 'Team-Offsite',
    gebuchtVon: 'Petra Kim',
    catering: 'VERPFLEGUNG',
  },
  {
    id: 'b-1004',
    raumId: 'koeln-domblick',
    datum: '2026-07-17',
    vonZeit: '11:00',
    bisZeit: '11:30',
    titel: 'Daily Sync',
    gebuchtVon: 'Tim Berg',
  },
  {
    id: 'b-2001',
    raumId: 'koeln-rheinblick',
    datum: '2026-07-17',
    vonZeit: '16:00',
    bisZeit: '17:00',
    titel: 'Team-Sync Beratung',
    gebuchtVon: 'Alex Berger',
    catering: 'GETRAENKE',
  },
  {
    id: 'b-2002',
    raumId: 'koeln-domblick',
    datum: '2026-07-22',
    vonZeit: '14:00',
    bisZeit: '15:00',
    titel: 'Kundenworkshop Vorbereitung',
    gebuchtVon: 'Alex Berger',
    catering: 'VERPFLEGUNG',
  },
  {
    id: 'b-2003',
    raumId: 'muenchen-isar',
    datum: '2026-07-29',
    vonZeit: '10:00',
    bisZeit: '11:30',
    titel: '1:1 mit Lead',
    gebuchtVon: 'Alex Berger',
  },
  {
    id: 'b-2004',
    raumId: 'berlin-spree',
    datum: '2026-08-05',
    vonZeit: '13:00',
    bisZeit: '14:00',
    titel: 'Retrospektive',
    gebuchtVon: 'Alex Berger',
    catering: 'SNACKS',
  },
];

function toZeitpunkt(datum: string, zeit: string): Date {
  return new Date(`${datum}T${zeit}:00.000Z`);
}

async function main() {
  // Idempotent: alte Daten entfernen und neu aufbauen.
  await prisma.raumbuchung.deleteMany();
  await prisma.konferenzraum.deleteMany();
  await prisma.standort.deleteMany();

  await prisma.standort.createMany({ data: standorte });
  await prisma.konferenzraum.createMany({ data: raeume });

  for (const b of buchungen) {
    await prisma.raumbuchung.create({
      data: {
        id: b.id,
        raumId: b.raumId,
        datum: b.datum,
        vonZeit: b.vonZeit,
        bisZeit: b.bisZeit,
        titel: b.titel,
        gebuchtVon: b.gebuchtVon,
        catering: b.catering ?? null,
        startsAt: toZeitpunkt(b.datum, b.vonZeit),
        endsAt: toZeitpunkt(b.datum, b.bisZeit),
      },
    });
  }

  console.log(
    `Seed abgeschlossen: ${standorte.length} Standorte, ${raeume.length} Räume, ${buchungen.length} Buchungen.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
