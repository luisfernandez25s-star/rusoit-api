import { Module } from '@nestjs/common';
import { DisturbedPhenomsService } from '../services/disturbed_phenoms.service';
import { DisturbedPhenomsController } from '../controllers/disturbed_phenoms.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [DisturbedPhenomsController],
  providers: [DisturbedPhenomsService, PrismaService],
})
export class DisturbedPhenomsModule {}
