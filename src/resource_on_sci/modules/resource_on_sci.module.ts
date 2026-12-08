import { Module } from '@nestjs/common';
import { ResourceOnSciService } from '../services/resource_on_sci.service';
import { ResourceOnSciController } from '../controllers/resource_on_sci.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [ResourceOnSciController],
  providers: [ResourceOnSciService, PrismaService],
})
export class ResourceOnSciModule {}
