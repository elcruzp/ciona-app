import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { loadJson, saveJson } from '../common/storage';
import { Fare } from './fare.entity';
const FILE='fares.json';
@Injectable()
export class FaresService{
  private fares: Fare[] = loadJson<Fare[]>(FILE,[
    { id: uuidv4(), type: 'general', price: 2800, currency: 'COP', lastUpdated: new Date().toISOString(), notes: 'Referencia 2025 (no oficial)' },
    { id: uuidv4(), type: 'estudiante', price: 2200, currency: 'COP', lastUpdated: new Date().toISOString() },
  ]);
  all(){ return this.fares; }
  upsert(f: any){ if(f.id){ const i=this.fares.findIndex(x=>x.id===f.id); if(i>=0){ this.fares[i]={...this.fares[i],...f, lastUpdated:new Date().toISOString()}; saveJson(FILE,this.fares); return this.fares[i]; } } const created={ id: uuidv4(), ...f, lastUpdated:new Date().toISOString() }; this.fares.push(created); saveJson(FILE,this.fares); return created; }
}
