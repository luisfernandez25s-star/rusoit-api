import { Module } from '@nestjs/common';
import { CorporationService } from '../services/corporation.service';
import { CorporationController } from '../controllers/corporation.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [CorporationController],
  providers: [CorporationService, PrismaService],
})
export class CorporationModule {}
