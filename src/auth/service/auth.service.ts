import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma.service';
import { buildJwtPayload } from '../utils/jwt-payload.util';
import { MailService } from './mail.service';
import {
  createOtpChallenge,
  consumeOtpChallenge,
  generateOtpCode,
  maskEmail,
} from '../utils/otp.store';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  private async findUserByIdentifier(identifier: string) {
    const raw = String(identifier ?? '').trim();

    if (!raw) {
      throw new UnauthorizedException(
        'Debes ingresar correo o número de empleado',
      );
    }

    const isEmail = raw.includes('@');

    const user = await this.prisma.users.findFirst({
      where: isEmail
        ? {
            email: {
              equals: raw,
              mode: 'insensitive',
            },
          }
        : {
            OR: [
              {
                employees: {
                  employee_number: raw,
                },
              },
              {
                email: {
                  equals: raw,
                  mode: 'insensitive',
                },
              },
            ],
          },
      include: {
        employees: true,
      },
    });

    if (!user) throw new UnauthorizedException('Usuario no encontrado');
    if (!user.email) {
      throw new UnauthorizedException(
        'El usuario no tiene correo registrado para verificar el acceso',
      );
    }

    return user;
  }

  /** Paso 1: valida identidad y envía OTP por correo (aún no emite JWT). */
  async requestLoginOtp(identifier: string) {
    const user = await this.findUserByIdentifier(identifier);
    const code = generateOtpCode();
    const { challengeId, expiresInSeconds } = createOtpChallenge(
      user.id,
      user.email,
      code,
    );

    await this.mailService.sendLoginOtp(user.email, code);

    return {
      message: 'Código de verificación enviado',
      requires_otp: true,
      challenge_id: challengeId,
      email_hint: maskEmail(user.email),
      expires_in: expiresInSeconds,
    };
  }

  /** Paso 2: valida OTP y emite tokens. */
  async verifyLoginOtp(challengeId: string, code: string) {
    if (!challengeId?.trim() || !code?.trim()) {
      throw new BadRequestException('challenge_id y code son requeridos');
    }

    const result = consumeOtpChallenge(challengeId, code);

    if (!result.ok) {
      const messages: Record<string, string> = {
        not_found: 'Reto de verificación no encontrado o ya usado',
        expired: 'El código expiró. Solicita uno nuevo',
        max_attempts: 'Demasiados intentos. Solicita un nuevo código',
        invalid: 'Código incorrecto',
      };
      throw new UnauthorizedException(messages[result.reason] || 'Código inválido');
    }

    const user = await this.prisma.users.findUnique({
      where: { id: result.userId },
      include: { employees: true },
    });

    if (!user) throw new UnauthorizedException('Usuario no encontrado');

    const payload = buildJwtPayload(user);

    const access_token = this.jwtService.sign(payload, {
      expiresIn: '20m',
    });

    const refresh_token = this.jwtService.sign(payload, {
      expiresIn: '24h',
    });

    return {
      message: 'Sesión iniciada',
      access_token,
      refresh_token,
    };
  }

  async getUserByToken(token: string) {
    try {
      const decoded = this.jwtService.verify(token);

      let user: any = null;

      if (decoded?.sub) {
        user = await this.prisma.users.findUnique({
          where: { id: Number(decoded.sub) },
          include: { employees: true },
        });
      }

      if (!user && decoded?.email) {
        user = await this.prisma.users.findFirst({
          where: {
            email: {
              equals: String(decoded.email),
              mode: 'insensitive',
            },
          },
          include: { employees: true },
        });
      }

      if (!user) throw new UnauthorizedException('Usuario no encontrado');

      return user;
    } catch (error) {
      throw new UnauthorizedException(
        'Token inválido o expirado: ' + error.message,
      );
    }
  }

  async refreshAccessToken(refresh_token: string) {
    try {
      const decoded = this.jwtService.verify(refresh_token);

      const payload = {
        sub: decoded.sub,
        email: decoded.email,
        type_user: decoded.type_user,
        position: decoded.position,
        type_position: decoded.type_position,
        employee_number: decoded.employee_number ?? null,
      };

      const access_token = this.jwtService.sign(payload, {
        expiresIn: '20m',
      });

      return { access_token };
    } catch (error) {
      throw new UnauthorizedException(
        'Refresh token inválido o expirado: ' + error.message,
      );
    }
  }
}
