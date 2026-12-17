import {useMemo,useState} from 'react';
import {integer,format,totalMinutes,durationText,timeParts,zones,zoneDateTime,possibleInstants,offsetMinutes,formatOffset,dateDifference,displayDate} from '../lib/tools';

const speeds = ['1 min','5 min','1 hora','8 horas'];
const unitOptions = [{value:1,label:'Minutos'},{value:60,label:'Horas'},{value:1440,label:'Dias'}];
const defaultQuantities = () => [0,0,0,0];
function SpeedCalculator(){
 const [goal,setGoal] = useState(7200);
 const [unit,setUnit] = useState(1);
 const [counts,setCounts] = useState(defaultQuantities);
 const target=goal*unit;
 const total=totalMinutes(counts);
 const missing=Math.max(0,target-total);
 const excess=Math.max(0,total-target);
 const percent=target>0?Math.min(100,total/target*100):0;
 const change=(index:number,value:string|number)=>setCounts(old=>old.map((n,i)=>i===index?integer(value):n));
 const split=timeParts(total);
 return <section className="tool-panel speed-panel" aria-labelledby="speed-title">
   <div className="tool-panel-heading"><span className="tool-symbol" aria-hidden="true">↗</span><div><h2 id="speed-title">Aceleradores</h2><p>Planeje missões sem desperdiçar seu estoque.</p></div></div>
   <div className="tool-fields">
     <label className="tool-label" htmlFor="speed-goal">Meta de aceleração</label>
     <div className="tool-input-pair"><input id="speed-goal" type="number" min="0" max="999999999" step="1" value={goal} onChange={e=>setGoal(integer(e.target.value))}/><select aria-label="Unidade da meta" value={unit} onChange={e=>setUnit(Number(e.target.value))}>{unitOptions.map(u=><option key={u.value} value={u.value}>{u.label}</option>)}</select></div>
     <p className="field-hint">Equivale a {durationText(target)}.</p>
     <div className="tool-label inventory-label">Quantidade de cada acelerador</div>
     <div className="inventory-grid">{speeds.map((name,i)=><div key={name} className="inventory-tile"><label htmlFor={'quantity-'+i}><span className="speed-mark" aria-hidden="true">»</span>{name}</label><div className="stepper"><button type="button" aria-label={'Retirar um acelerador de '+name} disabled={counts[i]===0} onClick={()=>change(i,counts[i]-1)}>−</button><input id={'quantity-'+i} type="number" min="0" max="999999999" step="1" value={counts[i]} onChange={e=>change(i,e.target.value)}/><button type="button" aria-label={'Adicionar um acelerador de '+name} onClick={()=>change(i,counts[i]+1)}>+</button></div></div>)}</div>
   </div>
   <div className="tool-result speed-result" aria-live="polite">
     <div className="result-caption">Tempo disponível</div><div className="result-number"><strong>{format(total)}</strong><span>min</span></div>
     <div className="duration-breakdown"><div><strong>{format(split.days)}</strong><span>dias</span></div><div><strong>{split.hours}</strong><span>horas</span></div><div><strong>{split.minutes}</strong><span>minutos</span></div></div>
     {target>0?<><div className="result-progress-label"><span>{missing===0?'Meta atingida':durationText(missing)+' restantes'}</span><strong>{format(percent)}%</strong></div><div className="tool-progress" role="progressbar" aria-label="Progresso da meta" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><div style={{width:percent+'%'}}/></div><p className="field-hint">{excess>0?'Excedente: '+durationText(excess):'Meta: '+format(target)+' minutos'}</p></>:<p className="field-hint">Informe uma meta para acompanhar o progresso.</p>}
   </div>
   <button className="tool-text-button" type="button" onClick={()=>{setCounts(defaultQuantities());setGoal(7200);setUnit(1)}}>↻ Limpar calculadora</button>
 </section>
}
function TimeConverter(){
 const [source,setSource]=useState('UTC');
 const [destination,setDestination]=useState('America/Sao_Paulo');
 const [initial]=useState(()=>zoneDateTime(Date.now(),'UTC'));
 const [date,setDate]=useState(initial.date);
 const [time,setTime]=useState(initial.time);
 const [choice,setChoice]=useState(0);
 const candidates=useMemo(()=>possibleInstants(date,time,source),[date,time,source]);
 const instant=candidates[Math.min(choice,Math.max(0,candidates.length-1))];
 const result=instant===undefined?null:zoneDateTime(instant,destination);
 const fromOffset=instant===undefined?0:offsetMinutes(instant,source);
 const toOffset=instant===undefined?0:offsetMinutes(instant,destination);
 const delta=result?dateDifference(date,result.date):0;
 const swap=()=>{setSource(destination);setDestination(source);if(result){setDate(result.date);setTime(result.time);setChoice(Math.max(0,possibleInstants(result.date,result.time,destination).indexOf(instant)))}else setChoice(0)};
 const now=()=>{const p=zoneDateTime(Date.now(),source);setDate(p.date);setTime(p.time);setChoice(0)};
 const zoneLabel=(zone:string)=>zones.find(z=>z.id===zone)?.label.split(' · ')[0]||zone;
 return <section className="tool-panel timezone-panel" aria-labelledby="timezone-title">
   <div className="tool-panel-heading"><span className="tool-symbol time-symbol" aria-hidden="true"><i/></span><div><h2 id="timezone-title">Conversor de fuso</h2><p>Encontre o horário equivalente em outro país.</p></div></div>
   <div className="tool-fields">
     <div className="zone-select">
      <label className="tool-label" htmlFor="zone-source">Fuso de origem</label><select id="zone-source" value={source} onChange={e=>{setSource(e.target.value);setChoice(0)}}>{zones.map(z=><option key={z.id} value={z.id}>{z.label}</option>)}</select>
      <div className="zone-swap-line"><button className="zone-swap-button" type="button" onClick={swap} aria-label="Inverter fusos">⇅</button></div>
      <label className="tool-label" htmlFor="zone-destination">Fuso de destino</label><select id="zone-destination" value={destination} onChange={e=>setDestination(e.target.value)}>{zones.map(z=><option key={z.id} value={z.id}>{z.label}</option>)}</select>
     </div>
     <div className="date-time-grid"><label className="tool-label">Data na origem<input type="date" value={date} onChange={e=>{setDate(e.target.value);setChoice(0)}}/></label><label className="tool-label">Hora na origem<input type="time" value={time} onChange={e=>{setTime(e.target.value);setChoice(0)}}/></label></div>
     <button type="button" className="tool-text-button now-button" onClick={now}>Usar horário atual</button>
     {candidates.length>1&&<label className="tool-label ambiguity-label">Este horário ocorre duas vezes devido à mudança de fuso. Escolha a ocorrência:<select value={choice} onChange={e=>setChoice(Number(e.target.value))}>{candidates.map((candidate,i)=><option key={candidate} value={i}>Ocorrência {i+1} (UTC{formatOffset(offsetMinutes(candidate,source))})</option>)}</select></label>}
   </div>
   <div className="tool-result timezone-result" aria-live="polite">
     <div className="result-caption">Horário em {zoneLabel(destination)}</div>
     {result?<><div className="result-number clock-number"><strong>{result.time}</strong><span>UTC{formatOffset(toOffset)}</span></div><div className="clock-date"><span>{displayDate(result.date)}</span><b>{delta===0?'Mesmo dia':delta>0?'Dia seguinte':'Dia anterior'}</b></div><div className="zone-comparison"><div><span>{zoneLabel(source)}</span><strong>{time}</strong><small>UTC{formatOffset(fromOffset)}</small></div><span className="zone-arrow" aria-hidden="true">→</span><div><span>{zoneLabel(destination)}</span><strong>{result.time}</strong><small>UTC{formatOffset(toOffset)}</small></div></div><p className="field-hint">Diferença de fuso: {formatOffset(toOffset-fromOffset)}</p></>:<p className="conversion-error">{date&&time?'Este horário não existe nesse fuso nesta data. Escolha outro horário.':'Preencha a data e o horário para converter.'}</p>}
   </div>
   <p className="tool-footnote">Considera o horário de verão conforme o fuso e a data escolhidos. Para o jogo, confirme o fuso do servidor antes de converter.</p>
 </section>
}
export default function Tools(){
 return <div className="tools-page"><header className="tools-hero"><div><span className="section-index">GOE / FERRAMENTAS</span><h1>Seu tempo.<br/><em>Seu próximo passo.</em></h1><p>Do estoque de aceleradores ao fuso dos aliados, planeje suas atividades com precisão.</p></div><div className="tools-hero-clock" aria-hidden="true"><div className="clock-face"><i/><i/><span/></div></div></header><div className="tool-deck"><SpeedCalculator/><TimeConverter/></div></div>
}
