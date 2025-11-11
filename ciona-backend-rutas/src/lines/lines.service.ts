import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { loadJson, saveJson } from '../common/storage';
import { Line } from './line.entity';
import { CreateLineDto } from './create-line.dto';
const FILE='lines.json';
@Injectable()
export class LinesService{
  private lines: Line[] = loadJson<Line[]>(FILE,[
    { id: uuidv4(), code: 'A1', name: 'Centro – Oriente', color:'#2d7', operator:'TrasNeiva' },
    { id: uuidv4(), code: 'B3', name: 'Centro – Sur', color:'#27d', operator:'TrasNeiva' },
  ]);
  findAll(){ return this.lines; }
  findOne(id:string){ return this.lines.find(l=>l.id===id); }
  create(dto: CreateLineDto){ const line: Line={ id: uuidv4(), ...dto }; this.lines.push(line); saveJson(FILE,this.lines); return line; }
  update(id:string, patch: Partial<Line>){ const i=this.lines.findIndex(l=>l.id===id); if(i<0) return undefined; this.lines[i]={...this.lines[i],...patch}; saveJson(FILE,this.lines); return this.lines[i]; }
  remove(id:string){ const before=this.lines.length; this.lines=this.lines.filter(l=>l.id!==id); saveJson(FILE,this.lines); return this.lines.length<before; }
}
