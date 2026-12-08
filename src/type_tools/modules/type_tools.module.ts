import { Module } from '@nestjs/common';
import { TypeToolsService } from '../services/type_tools.service';
import { TypeToolsController } from '../controllers/type_tools.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [TypeToolsController],
  providers: [TypeToolsService, PrismaService],
})
export class TypeToolsModule {}
