import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
export default function Reveal(){
 const location=useLocation();
 useEffect(()=>{
   if(!('IntersectionObserver'in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const nodes=Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target)}}),{threshold:0.08});
   nodes.forEach(el=>observer.observe(el));return()=>observer.disconnect();
 },[location.pathname]);
 return null;
}
