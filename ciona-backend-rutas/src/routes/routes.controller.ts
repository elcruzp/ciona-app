import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { RoutesService } from './routes.service';
import { AuthGuard } from '../common/auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@ApiTags('routes')
@Controller('routes')
export class RoutesController{
  constructor(private readonly service: RoutesService){}
  @Get() @ApiQuery({name:'lineId', required:false}) findAll(@Query('lineId') lineId?:string){ return lineId? this.service.forLine(lineId) : this.service.findAll(); }
  @Get(':id') findOne(@Param('id') id:string){ return this.service.findOne(id); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Post() create(@Body() dto:any){ return this.service.create(dto); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Patch(':id') update(@Param('id') id:string, @Body() body:any){ return this.service.update(id, body); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Delete(':id') remove(@Param('id') id:string){ return { ok: this.service.remove(id) }; }
}
