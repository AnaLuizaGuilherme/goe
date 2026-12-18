import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {academyChapters,eventChapters,matches,pad,chapterPath} from '../lib/catalog';
import EventCards from './EventCards';
const badges=['INTEGRAÇÃO','ALIANÇA','EVOLUÇÃO','MISSÕES','OPERAÇÕES','COMPETIÇÃO','EVENTO ESPECIAL','ORIENTAÇÕES'];


export default function Home(){
 const [search,setSearch]=useState('');
 const visible=useMemo(()=>academyChapters.filter(c=>matches(c,search)),[search]);
 return <div className="landing">
  <section className="hero cinematic" aria-labelledby="home-title">
   <div className="hero-grain" aria-hidden="true"/><div className="hero-ring ring-one" aria-hidden="true"/><div className="hero-ring ring-two" aria-hidden="true"/>
   <div className="hero-copy">
    <div className="eyebrow"><span className="eyebrow-line"/> POLICE CHIEF / ESTADO 166 <span className="eyebrow-dot"/></div>
    <h1 id="home-title">A força de uma aliança está em <em>cada um de nós.</em></h1>
    <p className="hero-subtitle">Seja muito bem-vindo à nossa família GOE! Aqui ninguém precisa evoluir sozinho. Vamos aprender, dar risada, participar e conquistar juntos.</p>
    <div className="hero-buttons"><Link className="btn btn-gold" to="/manual/1">Iniciar formação <span aria-hidden="true">↗</span></Link><Link className="btn btn-outline" to="/eventos">Explorar eventos <span aria-hidden="true">↗</span></Link></div>
    <div className="hero-footnote"><span className="pulse-dot"/> CENTRAL DE ORIENTAÇÃO DA ALIANÇA <span className="hero-separator"/> LEITURA LIVRE</div>
   </div>
   <div className="hero-insignia" aria-hidden="true"><div className="insignia-circle"><span>G.O.E</span><small>166 / COMMAND</small><img className="goe-hero-logo" src={`${import.meta.env.BASE_URL}goe-logo.webp`} alt="" onError={e=>{e.currentTarget.hidden=true}}/></div><p>UNIÃO · COMPROMISSO · EVOLUÇÃO</p></div>
  </section>
  <section className="quote-band reveal" aria-label="Compromisso da GOE">
   <span className="section-index">NOSSA ESSÊNCIA</span>
   <blockquote>Não queremos que você seja o jogador mais forte, gaste dinheiro ou viva dentro do jogo. Queremos que participe, ajude os colegas e tenha vontade de <strong>crescer junto.</strong></blockquote>
   <span className="quote-signature">COM CARINHO, BELLA ♡ · SOMOS GOE.</span>
  </section>
  <section className="home-catalog reveal" id="sobre-a-goe" aria-labelledby="alliance-heading">
   <div className="section-heading"><div><span className="section-index">CONHEÇA A GOE / ESTADO 166</span><h2 id="alliance-heading">Aqui, todo mundo <em>tem voz.</em></h2><p>Somos uma aliança de jogadores de Police Chief que acredita em democracia, participação e crescimento coletivo. Na GOE, você não é apenas mais um nome na lista de membros: faz parte das nossas decisões e conquistas.</p></div><Link className="btn btn-outline" to="/manual/1">Conheça nossa cultura ↗</Link></div>
   <div className="chapter-grid">
    <article className="chapter-card"><h3>100% democrática</h3><p>R4 e R5 organizam e ajudam, mas não decidem sozinhos. Todos os membros podem propor ideias, compartilhar opiniões e votar. As decisões coletivas são tomadas em conjunto.</p></article>
    <article className="chapter-card"><h3>Território e evolução</h3><p>Nosso território no jogo é amplo, com bandeiras espalhadas pela metade superior do mapa e espaço para continuar crescendo. Cada nova conquista é fruto do esforço de toda a aliança.</p></article>
    <article className="chapter-card"><h3>Ajuda de verdade</h3><p>Compartilhamos conhecimento, ajudamos os aliados, contribuímos com pesquisas e participamos dos eventos. Temos nosso próprio site com manuais de eventos e ferramentas para ninguém ficar perdido.</p></article>
    <article className="chapter-card"><h3>Atividade e diversão</h3><p>Queremos membros participativos, não apenas números. Respeitamos a vida real, mas adoramos jogar juntos, conversar, dar risada e, claro, voltar aos nossos famosos churrascos diários! 😈</p></article>
   </div>
  </section>
  <section className="home-catalog reveal" aria-labelledby="academy-heading">
   <div className="section-heading"><div><span className="section-index">ACADEMIA GOE / {pad(academyChapters.length)} CAPÍTULOS</span><h2 id="academy-heading">Do primeiro acesso à <em>próxima conquista.</em></h2><p>Um manual organizado por etapas, com orientações práticas e regras do próprio jogo.</p></div><label className="catalog-search"><span>ENCONTRE UM ASSUNTO</span><input type="search" placeholder="Pesquisar capítulo ou tema..." value={search} onChange={e=>setSearch(e.target.value)}/></label></div>
   <div className="chapter-grid">{visible.map(c=><Link to={chapterPath(c.id)} className="chapter-card" key={c.id}><span className="card-top"><span className="card-no">{pad(academyChapters.indexOf(c)+1)}</span><span className="card-tag">{badges[Number(c.id)-1]}</span></span><h3>{c.title}</h3><p>{c.sections.length} temas para aprender</p><span className="card-bottom"><span>ABRIR CAPÍTULO</span><span aria-hidden="true">↗</span></span></Link>)}</div>
   {!visible.length&&<p className="empty-state" role="status">Nenhum capítulo corresponde à pesquisa.</p>}
  </section>
  <section className="home-catalog event-home reveal" aria-labelledby="events-heading"><div className="section-heading"><div><span className="section-index">MANUAIS DE EVENTOS</span><h2 id="events-heading">Prontos para <em>jogar juntos.</em></h2><p>Consulte os guias de participação, regras e organização de cada evento.</p></div><Link className="btn btn-outline" to="/eventos">Todos os eventos ↗</Link></div><EventCards chapters={eventChapters}/></section>
  <section className="feature-strip reveal" aria-label="Acessos rápidos"><Link to="/ferramentas"><span>01 / UTILITÁRIOS</span><strong>Aceleradores e conversor de fuso</strong><span aria-hidden="true">↗</span></Link><Link to="/regras"><span>02 / ESTADO 166</span><strong>Regras e conduta</strong><span aria-hidden="true">↗</span></Link><Link to="/faq"><span>03 / ORIENTAÇÃO</span><strong>Dúvidas frequentes</strong><span aria-hidden="true">↗</span></Link></section>
  <section className="closing-banner reveal"><span className="section-index">UMA ALIANÇA, UMA EQUIPE</span><h2>Crescemos juntos.<br/><em>Evoluímos juntos.</em></h2><Link className="btn btn-gold" to="/manual/1">Começar a jornada ↗</Link></section>
 </div>
}

