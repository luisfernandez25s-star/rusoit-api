import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { Request } from 'express';
import { loadJwtPublicKey } from '../utils/jwt-keys.util';
import { extractAccessToken } from '../utils/extract-access-token.util';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: (req: Request) => extractAccessToken(req),
      algorithms: ['RS256'],
      secretOrKey: loadJwtPublicKey(),
    });
  }

  validate(payload: any) {
    // Empleados: employee_number. Invitados / sistemas / voluntarios: email + sub.
    if (!payload?.sub || (!payload?.employee_number && !payload?.email)) {
      throw new UnauthorizedException('Token inválido o corrupto');
    }

    return payload;
  }
}
