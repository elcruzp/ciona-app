import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { loadJson, saveJson } from '../common/storage';
import { Schedule } from './schedule.entity';
const FILE='schedules.json';
@Injectable()
export class SchedulesService{
  private items: Schedule[] = loadJson<Schedule[]>(FILE,[
    { id: uuidv4(), lineId: 'A1', weekday: 'L-V', firstTime: '05:30', lastTime: '21:30', frequencyMin: 12 },
    { id: uuidv4(), lineId: 'B3', weekday: 'L-V', firstTime: '05:20', lastTime: '21:10', frequencyMin: 15 },
  ]);
  findAll(){ return this.items; }
  byLine(lineId:string){ return this.items.filter(x=>x.lineId===lineId); }
  create(dto: Omit<Schedule,'id'>){ const it={ id: uuidv4(), ...dto }; this.items.push(it); saveJson(FILE,this.items); return it; }
}
