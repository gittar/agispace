import { Module } from '@nestjs/common';
import { BuchungenController } from './buchungen.controller';
import { BuchungenService } from './buchungen.service';

@Module({
  controllers: [BuchungenController],
  providers: [BuchungenService],
})
export class BuchungenModule {}
