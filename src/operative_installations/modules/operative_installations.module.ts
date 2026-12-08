import { Module } from '@nestjs/common';
import { OperativeInstallationsService } from '../services/operative_installations.service';
import { OperativeInstallationsController } from '../controllers/operative_installations.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [OperativeInstallationsController],
  providers: [OperativeInstallationsService, PrismaService],
})
export class OperativeInstallationsModule {}
