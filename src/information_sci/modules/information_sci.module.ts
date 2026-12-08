import { Module } from '@nestjs/common';
import { InformationSciService } from '../services/information_sci.service';
import { InformationSciController } from '../controllers/information_sci.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [InformationSciController],
  providers: [InformationSciService, PrismaService],
})
export class InformationSciModule {}
