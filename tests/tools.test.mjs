import test from 'node:test';
import assert from 'node:assert/strict';
import {totalMinutes, timeParts, durationText, possibleInstants, zoneDateTime, offsetMinutes, dateDifference, integer} from '../src/lib/tools.ts';

test('aceleradores: 1 min, 5 min, 1h, 8h', () => {
 assert.equal(totalMinutes([15,9,7,14]),7200);
 assert.equal(durationText(7200),'5d');
 assert.deepEqual(timeParts(1505),{days:1,hours:1,minutes:5});
 assert.equal(totalMinutes([-3,2.8,0,0]),10);
 assert.equal(integer(''),0);
});
test('UTC para Brasília, mudança de data e retorno', () => {
 const [instant]=possibleInstants('2026-12-17','01:30','UTC');
 assert.deepEqual(zoneDateTime(instant,'America/Sao_Paulo'),{date:'2026-12-16',time:'22:30'});
 assert.equal(dateDifference('2026-12-17','2026-12-16'),-1);
 assert.equal(possibleInstants('2026-12-16','22:30','America/Sao_Paulo')[0],instant);
});
test('conversão de fusos fracionários e data seguinte', () => {
 const [instant]=possibleInstants('2026-12-17','23:00','UTC');
 assert.deepEqual(zoneDateTime(instant,'Asia/Kolkata'),{date:'2026-12-18',time:'04:30'});
 assert.equal(offsetMinutes(instant,'Asia/Kolkata'),330);
 assert.equal(dateDifference('2026-12-17','2026-12-18'),1);
});
test('horário de verão: lacuna, duplicidade e datas inválidas', () => {
 assert.equal(possibleInstants('2026-03-08','02:30','America/New_York').length,0);
 const options=possibleInstants('2026-11-01','01:30','America/New_York');
 assert.equal(options.length,2);
 assert.equal(options[1]-options[0],3600000);
 assert.equal(possibleInstants('2026-02-30','12:00','UTC').length,0);
});
