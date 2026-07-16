import { Module } from '@nestjs/common';
import { StandorteController } from './standorte.controller';
import { StandorteService } from './standorte.service';

@Module({
  controllers: [StandorteController],
  providers: [StandorteService],
})
export class StandorteModule {}
