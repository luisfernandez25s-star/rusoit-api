import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/auth/jwt-auth.guard';
import { AuthService } from '../service/auth.service';
import { Response, Request } from 'express';
import { getAuthCookieOptions } from '../utils/jwt-keys.util';
import { extractAccessToken } from '../utils/extract-access-token.util';
import { Public } from '../decorators/public.decorator';

@UseGuards(JwtAuthGuard)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /** Paso 1: solicita OTP por correo (no entrega JWT). */
  @Public()
  @Post()
  async login(
    @Body()
    body: {
      employee_number?: string;
      email?: string;
      identifier?: string;
    },
  ) {
    const identifier =
      body.identifier?.trim() ||
      body.email?.trim() ||
      body.employee_number?.trim() ||
      '';

    if (!identifier) {
      throw new UnauthorizedException(
        'Debes ingresar correo o número de empleado',
      );
    }

    return this.authService.requestLoginOtp(identifier);
  }

  /** Paso 2: valida código de 6 dígitos y entrega tokens. */
  @Public()
  @Post('verify-otp')
  async verifyOtp(
    @Body() body: { challenge_id?: string; code?: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const { access_token, refresh_token, message } =
      await this.authService.verifyLoginOtp(
        body.challenge_id || '',
        body.code || '',
      );

    res.cookie(
      'access_token',
      access_token,
      getAuthCookieOptions(20 * 60 * 1000),
    );

    res.cookie(
      'refresh_token',
      refresh_token,
      getAuthCookieOptions(24 * 60 * 60 * 1000),
    );

    return { message, access_token, refresh_token };
  }

  @Public()
  @Post('refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const refresh_token =
      req.cookies?.['refresh_token'] ||
      (req.body && req.body.refresh_token) ||
      null;

    if (!refresh_token)
      throw new UnauthorizedException('Refresh token no encontrado');

    const { access_token } =
      await this.authService.refreshAccessToken(refresh_token);

    res.cookie(
      'access_token',
      access_token,
      getAuthCookieOptions(20 * 60 * 1000),
    );

    return { message: 'Access token renovado', access_token };
  }

  @Get('user-by-token')
  async getUserByToken(@Req() req: Request) {
    const token = extractAccessToken(req);

    if (!token) {
      throw new UnauthorizedException('Token no encontrado');
    }

    return await this.authService.getUserByToken(token);
  }

  @Public()
  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token', getAuthCookieOptions(0));
    res.clearCookie('refresh_token', getAuthCookieOptions(0));

    return { message: 'Sesión cerrada' };
  }
}
