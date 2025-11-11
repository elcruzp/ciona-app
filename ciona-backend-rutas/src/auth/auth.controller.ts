import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './login.dto';

@ApiTags('auth')
@Controller()
export class AuthController{
  constructor(private readonly auth: AuthService){}
  @Post('empresa/inicio') empresaLogin(@Body() dto: LoginDto){ return this.auth.login(dto); }
  @Post('auth/login') login(@Body() dto: LoginDto){ return this.auth.login(dto); }
}
