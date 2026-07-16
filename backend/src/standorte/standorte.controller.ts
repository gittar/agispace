import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { StandorteService } from './standorte.service';

@ApiTags('standorte')
@Controller('standorte')
export class StandorteController {
  constructor(private readonly standorte: StandorteService) {}

  @Get()
  @ApiOperation({ summary: 'Alle INNOQ-Standorte auflisten' })
  findAll() {
    return this.standorte.findAll();
  }
}
