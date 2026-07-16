import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StandorteService {
  constructor(private readonly prisma: PrismaService) {}

  /** Alle Standorte, alphabetisch nach Name (CLVN-002). */
  findAll() {
    return this.prisma.standort.findMany({ orderBy: { name: 'asc' } });
  }
}
