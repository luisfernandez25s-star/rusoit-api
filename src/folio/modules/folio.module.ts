import { Module } from '@nestjs/common';
import { FolioService } from '../services/folio.service';
import { FolioController } from '../controllers/folio.controller';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [FolioController],
  providers: [FolioService, PrismaService],
})
export class FolioModule {}
