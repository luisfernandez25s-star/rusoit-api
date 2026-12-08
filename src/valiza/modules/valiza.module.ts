import { Module } from '@nestjs/common';
import { ValizaService } from '../services/valiza.service';
import { ValizaController } from '../controllers/valiza.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [ValizaController],
  providers: [ValizaService, PrismaService],
})
export class ValizaModule {}
