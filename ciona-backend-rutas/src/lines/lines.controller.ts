import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { LinesService } from './lines.service';
import { CreateLineDto } from './create-line.dto';
import { AuthGuard } from '../common/auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@ApiTags('lines')
@Controller('lines')
export class LinesController{
  constructor(private readonly service: LinesService){}
  @Get() findAll(){ return this.service.findAll(); }
  @Get(':id') findOne(@Param('id') id:string){ return this.service.findOne(id); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Post() create(@Body() dto: CreateLineDto){ return this.service.create(dto); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Patch(':id') update(@Param('id') id:string, @Body() body:any){ return this.service.update(id, body); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Delete(':id') remove(@Param('id') id:string){ return { ok: this.service.remove(id) }; }
}
