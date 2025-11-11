import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { loadJson, saveJson } from '../common/storage';
import { Route } from './route.entity';
const FILE='routes.json';
@Injectable()
export class RoutesService{
  private routes: Route[] = loadJson<Route[]>(FILE, []);
  findAll(){ return this.routes; }
  findOne(id:string){ return this.routes.find(r=>r.id===id); }
  forLine(lineId:string){ return this.routes.filter(r=>r.lineId===lineId); }
  create(dto: Omit<Route,'id'>){ const route: Route={ id: uuidv4(), ...dto }; this.routes.push(route); saveJson(FILE,this.routes); return route; }
  update(id:string, patch: Partial<Route>){ const i=this.routes.findIndex(r=>r.id===id); if(i<0) return undefined; this.routes[i]={...this.routes[i],...patch}; saveJson(FILE,this.routes); return this.routes[i]; }
  remove(id:string){ const before=this.routes.length; this.routes=this.routes.filter(r=>r.id!==id); saveJson(FILE,this.routes); return this.routes.length<before; }
}
