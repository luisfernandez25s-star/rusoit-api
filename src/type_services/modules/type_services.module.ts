import { Module } from '@nestjs/common';
import { TypeServicesService } from '../services/type_services.service';
import { TypeServicesController } from '../controllers/type_services.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [TypeServicesController],
  providers: [TypeServicesService, PrismaService],
})
export class TypeServicesModule {}
