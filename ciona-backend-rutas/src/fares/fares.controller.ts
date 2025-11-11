import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { FaresService } from './fares.service';
import { AuthGuard } from '../common/auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@ApiTags('fares')
@Controller('fares')
export class FaresController{
  constructor(private readonly service: FaresService){}
  @Get() all(){ return this.service.all(); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Post() upsert(@Body() body:any){ return this.service.upsert(body); }
}
