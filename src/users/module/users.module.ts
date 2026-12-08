import { Module } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { UsersController } from '../controllers/users.controller';
import { PrismaService } from '../../prisma.service';
import { AuthModule } from '../../auth/modules/auth.module';
import { EmployeeNumberAuthGuard } from '../../auth/guards/auth/employee-number-auth.guard';

@Module({
  imports: [AuthModule],
  controllers: [UsersController],
  providers: [UsersService, PrismaService, EmployeeNumberAuthGuard],
})
export class UsersModule {}
