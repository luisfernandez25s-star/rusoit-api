import { Module } from '@nestjs/common';
import { CorporationHeadquartersService } from '../services/corporation_headquarters.service';
import { CorporationHeadquartersController } from '../controllers/corporation_headquarters.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [CorporationHeadquartersController],
  providers: [CorporationHeadquartersService, PrismaService],
})
export class CorporationHeadquartersModule {}
