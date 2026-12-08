import { Module } from '@nestjs/common';
import { UsersOnSciService } from '../services/users_on_sci.service';
import { UsersOnSciController } from '../controllers/users_on_sci.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [UsersOnSciController],
  providers: [UsersOnSciService, PrismaService],
})
export class UsersOnSciModule {}
