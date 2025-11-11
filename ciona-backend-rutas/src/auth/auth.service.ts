import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { LoginDto } from './login.dto';

@Injectable()
export class AuthService {
  constructor(private readonly users: UsersService){}
  private generateToken(username:string, role:string){ return Buffer.from(JSON.stringify({sub:username, role, iat: Date.now()})).toString('base64'); }
  async login(dto: LoginDto){
    const user = this.users.findByUsername(dto.username);
    if(!user || user.password!==dto.password) throw new UnauthorizedException('Credenciales inválidas');
    return { token: this.generateToken(user.username, user.role), mensaje: user.role==='admin'?'Bienvenido administrador':'Bienvenido', role: user.role, username: user.username };
  }
}
