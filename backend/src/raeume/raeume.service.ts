import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { toZeitpunkt, zeitInMinuten } from '../common/zeit';

@Injectable()
export class RaeumeService {
  constructor(private readonly prisma: PrismaService) {}

  /** Alle Räume, optional gefiltert nach Standort (CLVN-003). */
  findAll(standortId?: string) {
    return this.prisma.konferenzraum.findMany({
      where: standortId ? { standortId } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  /** Raumdetails inkl. Standort (CLVN-006). */
  async findOne(id: string) {
    const raum = await this.prisma.konferenzraum.findUnique({
      where: { id },
      include: { standort: true },
    });
    if (!raum) {
      throw new NotFoundException(`Konferenzraum '${id}' nicht gefunden`);
    }
    return raum;
  }

  /**
   * Verfügbare Räume an einem Standort für ein Zeitfenster (CLVN-010).
   * Ein Raum gilt als frei, wenn keine bestehende Buchung das Zeitfenster
   * überschneidet.
   */
  findVerfuegbar(standortId: string, datum: string, vonZeit: string, bisZeit: string) {
    const startsAt = toZeitpunkt(datum, vonZeit);
    const endsAt = toZeitpunkt(datum, bisZeit);

    return this.prisma.konferenzraum.findMany({
      where: {
        standortId,
        buchungen: {
          none: {
            startsAt: { lt: endsAt },
            endsAt: { gt: startsAt },
          },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  /** Belegte Zeitfenster eines Raums an einem Datum, chronologisch (CLVN-011). */
  async findBelegung(raumId: string, datum: string) {
    await this.findOne(raumId); // 404, falls Raum nicht existiert
    const buchungen = await this.prisma.raumbuchung.findMany({
      where: { raumId, datum },
      select: {
        id: true,
        vonZeit: true,
        bisZeit: true,
        titel: true,
        gebuchtVon: true,
      },
    });
    return buchungen.sort((a, b) => zeitInMinuten(a.vonZeit) - zeitInMinuten(b.vonZeit));
  }
}
