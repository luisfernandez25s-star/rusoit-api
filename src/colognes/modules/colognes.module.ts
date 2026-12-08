import { Module } from '@nestjs/common';
import { ColognesService } from '../services/colognes.service';
import { ColognesController } from '../controllers/colognes.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [ColognesController],
  providers: [ColognesService, PrismaService],
})
export class ColognesModule {}
