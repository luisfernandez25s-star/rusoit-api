import { Module } from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { MailService } from '../service/mail.service';
import { AuthController } from '../controller/auth.controller';
import { PrismaService } from '../../prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from '../estrategy/jwt.strategy';
import { JwtAuthGuard } from '../guards/auth/jwt-auth.guard';
import {
  loadJwtPrivateKey,
  loadJwtPublicKey,
} from '../utils/jwt-keys.util';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      privateKey: loadJwtPrivateKey(),
      publicKey: loadJwtPublicKey(),
      signOptions: { algorithm: 'RS256', expiresIn: '20m' },
    }),
  ],
  providers: [
    AuthService,
    MailService,
    PrismaService,
    JwtStrategy,
    JwtAuthGuard,
  ],
  controllers: [AuthController],
  exports: [JwtModule, AuthService, PassportModule, JwtStrategy, JwtAuthGuard],
})
export class AuthModule {}
