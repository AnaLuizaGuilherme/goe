import {Link} from 'react-router-dom';
import type chaptersData from '../content/chapters.json';
import {chapterPath} from '../lib/catalog';
const summaries:Record<string,string>={
 '4':'Missões, tentativas e contribuição coletiva.',
 '5':'Participação, instalações e pontuação no jogo.',
 '6':'Inscrição, rodadas, ligas e recompensas.',
 '7':'Cofres, recarga, doações e recompensas.',
 '9':'Inscrição, controle, temporada e recompensas.',
};
const symbols:Record<string,string>={'4':'mission','5':'training','6':'district','7':'vault','9':'prison'};
export default function EventCards({chapters}:{chapters:typeof chaptersData}){
 return <div className="event-grid">{chapters.map(chapter=><Link className="event-card" to={chapterPath(chapter.id)} key={chapter.id}><div className={'event-card-visual '+symbols[chapter.id]} aria-hidden="true"><div className="event-art"><i/><i/><i/></div></div><div className="event-card-content"><h3>{chapter.title}</h3><p>{summaries[chapter.id]}</p><div className="event-card-footer"><span>{chapter.sections.length} módulos</span><strong>Ver manual ↗</strong></div></div></Link>)}</div>
}
