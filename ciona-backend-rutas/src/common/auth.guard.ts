import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { decodeToken } from './token.util';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const auth = req.headers['authorization'] as string | undefined;
    if (!auth || !auth.startsWith('Bearer ')) throw new UnauthorizedException('Falta Authorization: Bearer <token>');
    const token = auth.replace('Bearer ', '').trim();
    const payload = decodeToken(token);
    if (!payload) throw new UnauthorizedException('Token inválido');
    req.user = payload;
    return true;
  }
}
