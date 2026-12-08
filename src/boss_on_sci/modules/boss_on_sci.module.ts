import { Module } from '@nestjs/common';
import { BossOnSciService } from '../services/boss_on_sci.service';
import { BossOnSciController } from '../controllesr/boss_on_sci.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [BossOnSciController],
  providers: [BossOnSciService, PrismaService],
})
export class BossOnSciModule {}
