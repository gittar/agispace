import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { RaeumeService } from './raeume.service';
import { VerfuegbarkeitQueryDto } from './dto/verfuegbarkeit-query.dto';
import { BelegungQueryDto } from './dto/belegung-query.dto';

@ApiTags('raeume')
@Controller('raeume')
export class RaeumeController {
  constructor(private readonly raeume: RaeumeService) {}

  @Get()
  @ApiOperation({ summary: 'Räume auflisten, optional nach Standort gefiltert' })
  @ApiQuery({ name: 'standortId', required: false, example: 'koeln' })
  findAll(@Query('standortId') standortId?: string) {
    return this.raeume.findAll(standortId);
  }

  @Get('verfuegbar')
  @ApiOperation({ summary: 'Verfügbare Räume für ein Zeitfenster ermitteln' })
  findVerfuegbar(@Query() query: VerfuegbarkeitQueryDto) {
    return this.raeume.findVerfuegbar(
      query.standortId,
      query.datum,
      query.vonZeit,
      query.bisZeit,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Raumdetails inkl. Standort' })
  findOne(@Param('id') id: string) {
    return this.raeume.findOne(id);
  }

  @Get(':id/belegung')
  @ApiOperation({ summary: 'Belegte Zeitfenster eines Raums an einem Datum' })
  findBelegung(@Param('id') id: string, @Query() query: BelegungQueryDto) {
    return this.raeume.findBelegung(id, query.datum);
  }
}
