import * as fs from 'fs';
import * as path from 'path';
const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
export function loadJson<T>(file: string, fallback: T): T {
  const full = path.join(DATA_DIR, file);
  if (!fs.existsSync(full)) { fs.writeFileSync(full, JSON.stringify(fallback, null, 2), 'utf-8'); return fallback; }
  try { return JSON.parse(fs.readFileSync(full, 'utf-8')) as T; } catch { return fallback; }
}
export function saveJson<T>(file: string, data: T): void {
  const full = path.join(DATA_DIR, file);
  fs.writeFileSync(full, JSON.stringify(data, null, 2), 'utf-8');
}
