import { Module } from '@nestjs/common';
import { BasesService } from '../services/bases.service';
import { BasesController } from '../controllers/bases.controller';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [BasesController],
  providers: [BasesService, PrismaService],
})
export class BasesModule {}
