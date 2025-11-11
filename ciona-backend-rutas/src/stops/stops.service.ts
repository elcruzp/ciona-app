import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { loadJson, saveJson } from '../common/storage';
import { Stop } from './stop.entity';
import { CreateStopDto } from './create-stop.dto';
const FILE='stops.json';
@Injectable()
export class StopsService{
  private stops: Stop[] = loadJson<Stop[]>(FILE,[
    { id: uuidv4(), code: 'ST-001', name: 'Parque Santander', lat: 2.934, lng: -75.281, neighborhood:'Centro' },
    { id: uuidv4(), code: 'ST-002', name: 'UIC CORHUILA', lat: 2.938, lng: -75.290, neighborhood:'Las Granjas' },
  ]);
  findAll(){ return this.stops; }
  findOne(id:string){ return this.stops.find(s=>s.id===id); }
  create(dto: CreateStopDto){ const st: Stop={ id: uuidv4(), ...dto }; this.stops.push(st); saveJson(FILE,this.stops); return st; }
  update(id:string, patch: Partial<Stop>){ const i=this.stops.findIndex(s=>s.id===id); if(i<0) return undefined; this.stops[i]={...this.stops[i],...patch}; saveJson(FILE,this.stops); return this.stops[i]; }
  remove(id:string){ const before=this.stops.length; this.stops=this.stops.filter(s=>s.id!==id); saveJson(FILE,this.stops); return this.stops.length<before; }
}
