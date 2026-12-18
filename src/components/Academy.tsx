import {useEffect,useMemo,useState} from 'react';
import {NavLink,Link,useParams,useNavigate,Navigate} from 'react-router-dom';
import {academyChapters,eventChapters,isEvent,chapterPath,pad,moduleNumber,matches} from '../lib/catalog';
import EventDiagram from './EventDiagram';

const storageKey='goe-academy-progress-v1';
function getInitial(events:boolean):string[]{try{const value=JSON.parse(localStorage.getItem(events?'goe-events-progress-v2':storageKey)||'[]');return Array.isArray(value)?[...new Set(value.filter((x):x is string=>typeof x==='string'))]:[]}catch{return []}}

export default function Academy({events=false}:{events?:boolean}){
 const {id}=useParams();
 const currentId=id||(events?'4':'1');
 if(isEvent(currentId)!==events)return <Navigate to={chapterPath(currentId)} replace/>;
 return <Manual key={currentId} currentId={currentId} events={events}/>;
}
function Manual({currentId,events}:{currentId:string;events:boolean}){
 const navigate=useNavigate();
 const chapters=events?eventChapters:academyChapters;
 const chapter=chapters.find(c=>c.id===currentId);
 const [read,setRead]=useState<string[]>(()=>getInitial(events));
 const [query,setQuery]=useState('');
 const [active,setActive]=useState(0);
 useEffect(()=>{try{localStorage.setItem(events?'goe-events-progress-v2':storageKey,JSON.stringify(read))}catch{}},[read,events]);
 const filtered=useMemo(()=>chapters.filter(c=>matches(c,query)),[chapters,query]);
 const section=chapter?.sections[active];
 const isRead=(key:string)=>read.includes(key);
 const mark=(key:string)=>setRead(old=>old.includes(key)?old.filter(s=>s!==key):[...old,key]);
 const countAll=chapters.reduce((a,c)=>a+c.sections.length,0);
 const total=chapters.reduce((a,c)=>a+c.sections.filter((_,i)=>isRead(c.id+'-'+i)).length,0);
 const idx=chapters.findIndex(c=>c.id===currentId);
 const chapterDone=chapter?.sections.filter((_,i)=>isRead(currentId+'-'+i)).length||0;
 const module=moduleNumber(active,chapter?.sections.length||0);
 const advance=()=>{if(chapter&&active<chapter.sections.length-1){setActive(x=>x+1)}else if(idx+1<chapters.length){navigate(chapterPath(chapters[idx+1].id))}};
 return <div className="academy-shell">
  <aside className="academy-sidebar" aria-label={events?'Índice de eventos':'Índice da academia'}>
   <Link to={events?'/eventos':'/'} className="sidebar-back">← {events?'TODOS OS EVENTOS':'VOLTAR À CENTRAL'}</Link>
   <p className="sidebar-eyebrow">{events?'EVENTOS / ESTADO 166':'FORMAÇÃO GOE / ESTADO 166'}</p><h2>{events?<>Manuais de<br/><em>eventos.</em></>:<>Biblioteca<br/><em>operacional.</em></>}</h2>
   <label className="sidebar-search"><span>{events?'BUSCAR EVENTO':'BUSCAR CAPÍTULO'}</span><input type="search" placeholder="Pesquisar..." value={query} onChange={e=>setQuery(e.target.value)}/></label>
   <nav className="manual-index">{filtered.map(c=><NavLink to={chapterPath(c.id)} key={c.id} className={({isActive})=>'manual-link'+(isActive?' current':'')}><span>{pad(chapters.indexOf(c)+1)}</span><strong>{c.title}</strong><span aria-hidden="true">↗</span></NavLink>)}</nav>
   <div className="sidebar-overall"><div><span>SEU PROGRESSO DE LEITURA</span><strong>{total}/{countAll}</strong></div><progress max={countAll} value={total}/><small>Salvo neste dispositivo, sem necessidade de conta.</small></div>
   <Link className="sidebar-switch" to={events?'/manual/1':'/eventos'}>{events?'Ir para a Academia':'Explorar eventos'} ↗</Link>
  </aside>
  <div className="academy-workspace">
   {chapter?<><div className="breadcrumbs"><Link to="/">CENTRAL</Link><span>/</span><Link to={events?'/eventos':'/manual/1'}>{events?'EVENTOS':'ACADEMIA'}</Link><span>/</span><strong>{events?chapter.title:'CAP. '+pad(idx+1)}</strong></div>
    <div className="manual-head"><span className="section-index">{events?'MANUAL DE EVENTO / POLICE CHIEF':'MANUAL DE INTEGRAÇÃO E CRESCIMENTO'}</span><h1>{chapter.title}<span className="manual-heading-period">.</span></h1><p>{events?'Guia de evento':'Capítulo '+pad(idx+1)+' de '+pad(chapters.length)} · {chapter.sections.length} módulos</p><div className="chapter-progress"><div><span>{events?'MANUAL CONCLUÍDO':'CAPÍTULO CONCLUÍDO'}</span><strong>{chapterDone}/{chapter.sections.length}</strong></div><progress max={chapter.sections.length} value={chapterDone}/></div></div>
    {currentId==='2'&&<section className="lesson-note" aria-labelledby="goe-alliance-heading" style={{marginBottom:24}}><strong>O DIFERENCIAL DA GOE</strong><h2 id="goe-alliance-heading">Aqui, todo mundo tem voz.</h2><p>Somos uma aliança 100% democrática. Todos os membros, do R1 ao R5, participam das decisões por votação. A liderança organiza e apoia, mas ninguém decide sozinho.</p><ul style={{paddingLeft:'1.3em',lineHeight:1.8}}><li><b>Território amplo:</b> bandeiras espalhadas pela metade superior do mapa do jogo e espaço para crescer.</li><li><b>Ajuda mútua:</b> um membro ajuda o outro, independentemente do poder ou cargo.</li><li><b>Atividade:</b> participação nos eventos, pesquisas, votações e desenvolvimento coletivo.</li><li><b>Nosso próprio site:</b> manuais de eventos, dicas e ferramentas para todos.</li><li><b>Família GOE:</b> conversas, risadas e nossos famosos churrascos diários! 😈</li></ul><p>Com carinho, Bella ♡</p></section>}
    <div className="topic-layout"><nav className="topic-list" aria-label="Módulos do manual"><span className="section-index">MÓDULOS</span>{chapter.sections.map((s,i)=><button className={'topic-button'+(active===i?' selected':'')} key={i} onClick={()=>setActive(i)} aria-current={active===i?'step':undefined}><span className="topic-no">{pad(i+1)}</span><span className="topic-name">{s.title}</span>{isRead(currentId+'-'+i)&&<span className="done-symbol" title="Lido">✓</span>}</button>)}</nav>
     <article className="lesson-card" key={currentId+'-'+active}><div className="lesson-topline"><span className="section-index">MÓDULO {module.current} / {module.total}</span><span className="lesson-stamp">GOE / {events?'EVENTOS':'ACADEMIA'}</span></div><div className="lesson-visual" aria-hidden="true"><span>{module.current}</span><span className="lesson-diagonal"/></div><h2>{section?.title}</h2><div className="lesson-body">{events&&section?<><div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:18}}><span className="section-index">{section.title.startsWith('GOE')?'PROTOCOLO INTERNO GOE':'GUIA DE PARTICIPAÇÃO'}</span></div>{(section.body.match(/.+?(?:[.!?]+(?=\s|$)|$)/g)||[section.body]).reduce<string[]>((groups,sentence,i)=>{if(i%2===0)groups.push(sentence.trim());else groups[groups.length-1]+=' '+sentence.trim();return groups},[]).map((p,i)=><p key={i} style={{margin:'0 0 1em',lineHeight:1.8}}>{p}</p>)}</>:<p>{section?.body}</p>}</div>{section&&<EventDiagram chapter={currentId} section={section.title}/>}
      {currentId==='3'&&section?.title==='Aceleradores'&&<div className="lesson-note"><strong>EXEMPLO PRÁTICO</strong><p>7.200 minutos = 120 horas = 5 dias. Antes de assumir a missão, confira quanto você já possui.</p><Link to="/ferramentas">ABRIR CALCULADORA ↗</Link></div>}
      {currentId==='5'&&<div className="lesson-note"><strong>ATENÇÃO AO JOGO</strong><p>As regras detalhadas de algumas estruturas foram cortadas nas capturas. Confira-as na interface antes de orientar outra equipe.</p></div>}
      <div className="lesson-actions">{active>0&&<button onClick={()=>setActive(x=>x-1)}>← Anterior</button>}<button className={'read-button'+(isRead(currentId+'-'+active)?' completed':'')} aria-pressed={isRead(currentId+'-'+active)} onClick={()=>mark(currentId+'-'+active)}>{isRead(currentId+'-'+active)?'✓ Marcado como lido':'✓ Marcar como lido'}</button>{(active<chapter.sections.length-1||idx<chapters.length-1)&&<button className="next-button" onClick={advance}>{active===chapter.sections.length-1?(events?'Próximo evento →':'Próximo capítulo →'):'Próximo módulo →'}</button>}</div></article>
    </div><div className="chapter-footer-nav">{idx>0&&<Link to={chapterPath(chapters[idx-1].id)}>← {chapters[idx-1].title}</Link>}{idx<chapters.length-1&&<Link to={chapterPath(chapters[idx+1].id)}>{chapters[idx+1].title} →</Link>}{idx===chapters.length-1&&<Link to={events?'/eventos':'/'}>{events?'Todos os eventos':'Voltar à central'} →</Link>}</div>
   </>:<div className="empty-state"><h1>Manual não encontrado.</h1><Link to={events?'/eventos':'/manual/1'}>Voltar ao índice →</Link></div>}
  </div>
 </div>
}
