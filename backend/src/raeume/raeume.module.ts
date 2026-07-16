import { Module } from '@nestjs/common';
import { RaeumeController } from './raeume.controller';
import { RaeumeService } from './raeume.service';

@Module({
  controllers: [RaeumeController],
  providers: [RaeumeService],
})
export class RaeumeModule {}
