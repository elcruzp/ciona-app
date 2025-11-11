import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { StopsService } from './stops.service';
import { CreateStopDto } from './create-stop.dto';
import { AuthGuard } from '../common/auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@ApiTags('stops')
@Controller('stops')
export class StopsController{
  constructor(private readonly service: StopsService){}
  @Get()
  @ApiQuery({ name:'q', required:false })
  findAll(@Query('q') q?:string){
    const all=this.service.findAll();
    if(!q) return all;
    const s=q.toLowerCase();
    return all.filter(x => (x.name + x.code + (x.neighborhood||'')).toLowerCase().includes(s));
  }
  @Get(':id') findOne(@Param('id') id:string){ return this.service.findOne(id); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Post() create(@Body() dto: CreateStopDto){ return this.service.create(dto); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Patch(':id') update(@Param('id') id:string, @Body() body:any){ return this.service.update(id, body); }

  @ApiBearerAuth() @UseGuards(AuthGuard, RolesGuard) @Roles('admin')
  @Delete(':id') remove(@Param('id') id:string){ return { ok: this.service.remove(id) }; }
}
