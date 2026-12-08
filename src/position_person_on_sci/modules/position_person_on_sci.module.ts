import { Module } from '@nestjs/common';
import { PositionPersonOnSciService } from '../services/position_person_on_sci.service';
import { PositionPersonOnSciController } from '../controllers/position_person_on_sci.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [PositionPersonOnSciController],
  providers: [PositionPersonOnSciService, PrismaService],
})
export class PositionPersonOnSciModule {}
