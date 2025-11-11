import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SchedulesService } from './schedules.service';

@ApiTags('schedules')
@Controller('schedules')
export class SchedulesController{
  constructor(private readonly service: SchedulesService){}
  @Get() findAll(){ return this.service.findAll(); }
  @Get('line/:lineId') byLine(@Param('lineId') lineId:string){ return this.service.byLine(lineId); }
  @Post() create(@Body() dto:any){ return this.service.create(dto); }
}
