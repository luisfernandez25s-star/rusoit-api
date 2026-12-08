import { Module } from '@nestjs/common';
import { WorkForceService } from '../services/work_force.service';
import { WorkForceController } from '../controllers/work_force.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [WorkForceController],
  providers: [WorkForceService, PrismaService],
})
export class WorkForceModule {}
