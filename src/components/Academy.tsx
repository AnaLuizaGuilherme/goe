import {useEffect,useMemo,useState} from 'react';
import {NavLink,Link,useParams,useNavigate} from 'react-router-dom';
import chapters from '../content/chapters.json';
import EventDiagram from './EventDiagram';

const storageKey='goe-academy-progress-v1';
function getInitial():string[]{try{const value=JSON.parse(localStorage.getItem(storageKey)||'[]');return Array.isArray(value)?value.filter((x):x is string=>typeof x==='string'):[]}catch{return []}}
const countAll=chapters.reduce((a,c)=>a+c.sections.length,0);

export default function Academy(){
 const {id}=useParams();
 const navigate=useNavigate();
 const currentId=id||'1';
 const chapter=chapters.find(c=>c.id===currentId);
 const [read,setRead]=useState<string[]>(getInitial);
 const [query,setQuery]=useState('');
 const [active,setActive]=useState(0);
 useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify(read))}catch{}},[read]);
 useEffect(()=>{setActive(0);setQuery('');window.scrollTo({top:0,behavior:'auto'})},[currentId]);
 const filtered=useMemo(()=>chapters.filter(c=>(c.title+' '+c.sections.map(x=>x.title).join(' ')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''))),[query]);
 const section=chapter?.sections[active];
 const isRead=(key:string)=>read.includes(key);
 const mark=(key:string)=>setRead(old=>old.includes(key)?old.filter(s=>s!==key):[...old,key]);
 const total=read.filter(k=>chapters.some(c=>c.sections.some((_,i)=>k===c.id+'-'+i))).length;
 const idx=chapters.findIndex(c=>c.id===currentId);
 const chapterDone=chapter?.sections.filter((_,i)=>isRead(currentId+'-'+i)).length||0;
 const advance=()=>{if(chapter&&active<chapter.sections.length-1){setActive(x=>x+1)}else if(idx+1<chapters.length){navigate('/manual/'+chapters[idx+1].id)}};
 return <div className="academy-shell">
  <aside className="academy-sidebar" aria-label="Índice da academia">
   <Link to="/" className="sidebar-back">← VOLTAR À CENTRAL</Link>
   <p className="sidebar-eyebrow">FORMAÇÃO GOE / ESTADO 166</p><h2>Biblioteca<br/><em>operacional.</em></h2>
   <label className="sidebar-search"><span>BUSCAR CAPÍTULO</span><input type="search" placeholder="Pesquisar..." value={query} onChange={e=>setQuery(e.target.value)}/></label>
   <nav className="manual-index">{filtered.map(c=><NavLink to={'/manual/'+c.id} key={c.id} className={({isActive})=>'manual-link'+(isActive?' current':'')}><span>{c.id.padStart(2,'0')}</span><strong>{c.title}</strong><span aria-hidden="true">↗</span></NavLink>)}</nav>
   <div className="sidebar-overall"><div><span>SEU PROGRESSO DE LEITURA</span><strong>{total}/{countAll}</strong></div><progress max={countAll} value={total}/><small>Salvo neste dispositivo, sem necessidade de conta.</small></div>
  </aside>
  <div className="academy-workspace">
   {chapter?<><div className="breadcrumbs"><Link to="/">CENTRAL</Link><span>/</span><span>ACADEMIA</span><span>/</span><strong>CAP. {currentId.padStart(2,'0')}</strong></div>
    <div className="manual-head reveal"><span className="section-index">MANUAL DE INTEGRAÇÃO, CRESCIMENTO E EVENTOS</span><h1>{chapter.title}<span className="manual-heading-period">.</span></h1><p>Capítulo {currentId.padStart(2,'0')} de {chapters.length.toString().padStart(2,'0')} · {chapter.sections.length} tópicos</p><div className="chapter-progress"><div><span>CAPÍTULO CONCLUÍDO</span><strong>{chapterDone}/{chapter.sections.length}</strong></div><progress max={chapter.sections.length} value={chapterDone}/></div></div>
    <div className="topic-layout"><nav className="topic-list" aria-label="Tópicos do capítulo"><span className="section-index">NESTE CAPÍTULO</span>{chapter.sections.map((s,i)=><button className={'topic-button'+(active===i?' selected':'')} key={i} onClick={()=>setActive(i)} aria-current={active===i?'step':undefined}><span className="topic-no">{String(i+1).padStart(2,'0')}</span><span className="topic-name">{s.title}</span>{isRead(currentId+'-'+i)&&<span className="done-symbol" title="Lido">✓</span>}</button>)}</nav>
     <article className="lesson-card" key={currentId+'-'+active}><div className="lesson-topline"><span className="section-index">MÓDULO {String(active+1).padStart(2,'0')} / {String(chapter.sections.length).padStart(2,'0')}</span><span className="lesson-stamp">GOE / ACADEMIA</span></div><div className="lesson-visual" aria-hidden="true"><span>{currentId.padStart(2,'0')}</span><span className="lesson-diagonal"/></div><h2>{section?.title}</h2><p className="lesson-body">{section?.body}</p>{section&&<EventDiagram chapter={currentId} section={section.title}/> }{currentId==='3'&&section?.title==='Aceleradores'&&<div className="lesson-note"><strong>EXEMPLO PRÁTICO</strong><p>7.200 minutos = 120 horas = 5 dias. Antes de assumir a missão, confira quanto você já possui.</p><Link to="/ferramentas">ABRIR CALCULADORA ↗</Link></div>}{currentId==='5'&&<div className="lesson-note"><strong>ATENÇÃO AO JOGO</strong><p>As regras detalhadas de algumas estruturas foram cortadas nas capturas. Confira-as na interface antes de orientar outra equipe.</p></div>}<div className="lesson-actions"><button className={'read-button'+(isRead(currentId+'-'+active)?' completed':'')} aria-pressed={isRead(currentId+'-'+active)} onClick={()=>mark(currentId+'-'+active)}>{isRead(currentId+'-'+active)?'✓ Marcado como lido':'✓ Marcar como lido'}</button>{(active<chapter.sections.length-1||idx<chapters.length-1)&&<button className="next-button" onClick={advance}>Próxima orientação →</button>}</div></article>
    </div><div className="chapter-footer-nav">{idx>0&&<Link to={'/manual/'+chapters[idx-1].id}>← {chapters[idx-1].title}</Link>}{idx<chapters.length-1&&<Link to={'/manual/'+chapters[idx+1].id}>{chapters[idx+1].title} →</Link>}</div>
   </>:<div className="empty-state"><h1>Capítulo não encontrado.</h1><Link to="/manual/1">Voltar ao início do manual →</Link></div>}
  </div>
 </div>
}
