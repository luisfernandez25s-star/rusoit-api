import { Module } from '@nestjs/common';
import { ToolsService } from '../services/tools.service';
import { ToolsController } from '../controllers/tools.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [ToolsController],
  providers: [ToolsService, PrismaService],
})
export class ToolsModule {}
