import { Module } from '@nestjs/common';
import { SciService } from '../services/sci.service';
import { SciController } from '../controllers/sci.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [SciController],
  providers: [SciService, PrismaService],
})
export class SciModule {}
