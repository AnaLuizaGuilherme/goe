import {useState} from 'react';
import {Link} from 'react-router-dom';
import {eventChapters,matches} from '../lib/catalog';
import EventCards from './EventCards';
export default function Events(){
 const [query,setQuery]=useState('');
 const visible=eventChapters.filter(chapter=>matches(chapter,query));
 return <div className="events-directory"><header className="events-page-hero"><div className="breadcrumbs"><Link to="/">CENTRAL</Link><span>/</span><strong>EVENTOS</strong></div><span className="section-index">POLICE CHIEF / ESTADO 166</span><h1>Manuais de <em>eventos.</em></h1><p>Escolha um evento para consultar seus requisitos, orientações e recompensas no jogo.</p></header><section className="event-directory-content"><div className="section-heading"><h2>Encontre um evento</h2><label className="catalog-search"><span>PESQUISAR</span><input type="search" placeholder="Nome ou assunto..." value={query} onChange={e=>setQuery(e.target.value)}/></label></div><EventCards chapters={visible}/>{!visible.length&&<p className="empty-state" role="status">Nenhum evento encontrado.</p>}<Link className="btn btn-outline" to="/manual/1">Voltar à formação GOE ↗</Link></section></div>
}
