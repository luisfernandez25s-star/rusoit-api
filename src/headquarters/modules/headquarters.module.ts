import { Module } from '@nestjs/common';
import { HeadquartersService } from '../services/headquarters.service';
import { HeadquartersController } from '../controllers/headquarters.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [HeadquartersController],
  providers: [HeadquartersService, PrismaService],
})
export class HeadquartersModule {}
