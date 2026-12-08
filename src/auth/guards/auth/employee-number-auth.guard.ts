import {
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { canAccessEmployeeRecord } from '../../utils/jwt-payload.util';

@Injectable()
export class EmployeeNumberAuthGuard extends AuthGuard('jwt') {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers?.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Se requiere token en el header Authorization: Bearer <token>',
      );
    }

    const isAuthenticated = (await super.canActivate(context)) as boolean;

    if (!isAuthenticated) {
      return false;
    }

    const employeeNumber = request.params?.employeeNumber;
    const user = request.user;

    if (!canAccessEmployeeRecord(user, employeeNumber)) {
      throw new ForbiddenException('No tiene acceso para ver estos datos');
    }

    return true;
  }

  handleRequest<TUser = any>(err: any, user: TUser, info: any): TUser {
    if (err || !user) {
      throw (
        err ||
        new UnauthorizedException(
          info?.message || 'Token inválido, expirado o sin permisos',
        )
      );
    }

    return user;
  }
}
