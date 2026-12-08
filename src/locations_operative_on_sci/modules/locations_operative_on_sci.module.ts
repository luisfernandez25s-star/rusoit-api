import { Module } from '@nestjs/common';
import { LocationsOperativeOnSciService } from '../services/locations_operative_on_sci.service';
import { LocationsOperativeOnSciController } from '..//controllers/locations_operative_on_sci.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [LocationsOperativeOnSciController],
  providers: [LocationsOperativeOnSciService, PrismaService],
})
export class LocationsOperativeOnSciModule {}
