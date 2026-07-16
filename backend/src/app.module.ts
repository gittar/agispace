import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { StandorteModule } from './standorte/standorte.module';
import { RaeumeModule } from './raeume/raeume.module';
import { BuchungenModule } from './buchungen/buchungen.module';

@Module({
  imports: [PrismaModule, StandorteModule, RaeumeModule, BuchungenModule],
})
export class AppModule {}
