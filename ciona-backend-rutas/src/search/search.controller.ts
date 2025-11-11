import { Controller, Get, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { LinesService } from '../lines/lines.service';
import { StopsService } from '../stops/stops.service';

@ApiTags('search')
@Controller('search')
export class SearchController{
  constructor(private lines: LinesService, private stops: StopsService){}
  @Get()
  @ApiQuery({ name:'q', required:true, description:'Texto libre: línea, paradero, barrio...' })
  q(@Query('q') q:string){
    const s=(q||'').toLowerCase();
    const lines=this.lines.findAll().filter(l=>(l.code+l.name+(l.operator||'')).toLowerCase().includes(s));
    const stops=this.stops.findAll().filter(st=>(st.code+st.name+(st.neighborhood||'')).toLowerCase().includes(s));
    return { lines, stops };
  }
}
