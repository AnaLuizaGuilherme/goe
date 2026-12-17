export const durations = [1, 5, 60, 480] as const;
export const MAX_QUANTITY = 999999999;
export const integer = (value: string | number) => Math.min(MAX_QUANTITY, Math.max(0, Math.floor(Number(value) || 0)));
export const totalMinutes = (counts: readonly number[]) => durations.reduce((sum, factor, index) => sum + integer(counts[index] ?? 0) * factor, 0);
export const format = (value: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(value);
export const timeParts = (minutes: number) => {
  const n = Math.max(0, Math.round(minutes));
  return { days: Math.floor(n / 1440), hours: Math.floor(n % 1440 / 60), minutes: n % 60 };
};
export const durationText = (minutes: number) => {
  const p = timeParts(minutes);
  return [p.days ? format(p.days) + 'd' : '', p.hours ? p.hours + 'h' : '', p.minutes ? p.minutes + 'min' : ''].filter(Boolean).join(' ') || '0 min';
};

export const zones = [
  {id:'UTC', label:'UTC · horário universal'},
  {id:'America/Sao_Paulo', label:'Brasília / São Paulo · Brasil'},
  {id:'America/Manaus', label:'Manaus · Brasil'},
  {id:'America/Rio_Branco', label:'Rio Branco · Brasil'},
  {id:'America/New_York', label:'Nova York · EUA'},
  {id:'America/Chicago', label:'Chicago · EUA'},
  {id:'America/Los_Angeles', label:'Los Angeles · EUA'},
  {id:'America/Mexico_City', label:'Cidade do México · México'},
  {id:'America/Bogota', label:'Bogotá · Colômbia'},
  {id:'America/Argentina/Buenos_Aires', label:'Buenos Aires · Argentina'},
  {id:'Europe/Lisbon', label:'Lisboa · Portugal'},
  {id:'Europe/London', label:'Londres · Reino Unido'},
  {id:'Europe/Paris', label:'Paris · França'},
  {id:'Europe/Rome', label:'Roma · Itália'},
  {id:'Europe/Madrid', label:'Madri · Espanha'},
  {id:'Europe/Berlin', label:'Berlim · Alemanha'},
  {id:'Europe/Istanbul', label:'Istambul · Turquia'},
  {id:'Asia/Dubai', label:'Dubai · Emirados Árabes'},
  {id:'Asia/Kolkata', label:'Nova Délhi · Índia'},
  {id:'Asia/Bangkok', label:'Bangkok · Tailândia'},
  {id:'Asia/Singapore', label:'Singapura'},
  {id:'Asia/Shanghai', label:'Pequim · China'},
  {id:'Asia/Seoul', label:'Seul · Coreia do Sul'},
  {id:'Asia/Tokyo', label:'Tóquio · Japão'},
  {id:'Australia/Sydney', label:'Sydney · Austrália'},
  {id:'Pacific/Auckland', label:'Auckland · Nova Zelândia'},
];
const formatter = (zone: string) => new Intl.DateTimeFormat('en-GB', {timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
export function localParts(instant: number, zone: string) {
  const parts = Object.fromEntries(formatter(zone).formatToParts(new Date(instant)).map(p => [p.type, p.value]));
  return {year:parts.year, month:parts.month, day:parts.day, hour:parts.hour, minute:parts.minute, second:parts.second};
}
export function zoneDateTime(instant: number, zone: string) {
  const p = localParts(instant, zone);
  return {date: p.year+'-'+p.month+'-'+p.day, time:p.hour+':'+p.minute};
}
function asUtc(instant: number, zone: string) {
  const p = localParts(instant, zone);
  return Date.parse(p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute+':'+p.second+'Z');
}
export const offsetMinutes = (instant: number, zone: string) => Math.round((asUtc(instant,zone)-Math.floor(instant/1000)*1000)/60000);
export function formatOffset(minutes: number) {
  const sign = minutes < 0 ? '−' : '+';
  const n = Math.abs(minutes);
  return sign+String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
// Check candidate offsets on both sides of a local date so DST gaps and repeated hours
// can be detected instead of silently assuming a fixed offset.
export function possibleInstants(date: string, time: string, zone: string): number[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return [];
  const naive = Date.parse(date+'T'+time+':00Z');
  if (!Number.isFinite(naive) || new Date(naive).toISOString().slice(0,16)!==date+'T'+time) return [];
  const offsets = new Set<number>();
  for (const hours of [-48,-24,-12,0,12,24,48]) offsets.add(offsetMinutes(naive+hours*3600000, zone));
  return [...offsets].map(offset => naive-offset*60000).filter(candidate => {
    const p=zoneDateTime(candidate,zone);
    return p.date===date && p.time===time;
  }).sort((a,b)=>a-b);
}
export function dateDifference(originDate:string,destinationDate:string) {
  return Math.round((Date.parse(destinationDate+'T00:00:00Z')-Date.parse(originDate+'T00:00:00Z'))/86400000);
}
export const displayDate = (date: string) => date.split('-').reverse().join('/');
