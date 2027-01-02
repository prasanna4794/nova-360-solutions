import { useRef, useState } from 'react';
import { Container } from 'react-bootstrap';

const highlights = [
  { title:'Projects delivered', count:'90', icon:'fa-diagram-project', copy:'A growing record of workforce and technology projects delivered for businesses across different industries.' },
  { title:'Trusted contacts', count:'80', icon:'fa-address-book', copy:'A connected network of employers and professionals helps us respond to workforce needs with care.' },
];

export default function ProjectsContacts() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const move = direction => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(highlights.length - 1, active + direction));
    track.scrollTo({ left:next * track.clientWidth, behavior:'smooth' });
    setActive(next);
  };
  return <section id="projects" className="section projects-section" aria-labelledby="projects-title">
    <Container>
      <div className="head"><span className="eyebrow">OUR NETWORK</span><h2 id="projects-title">Projects &amp; Contact Network</h2><p className="muted">Experience built through completed projects and trusted professional connections.</p></div>
      <div className="projects-carousel" role="region" aria-label="Projects and contact highlights">
        <div className="projects-track" ref={trackRef} onScroll={event=>setActive(event.currentTarget.scrollLeft >= event.currentTarget.clientWidth / 2 ? 1 : 0)}>
          {highlights.map(item=><article className="projects-card" key={item.title} aria-label={`${item.count} ${item.title}`}>
            <span className="projects-card-icon"><i className={`fa-solid ${item.icon}`} aria-hidden="true" /></span>
            <div className="projects-card-copy"><span className="projects-count">{item.count}</span><h3>{item.title}</h3><p>{item.copy}</p></div>
            <span className="projects-card-orbit" aria-hidden="true" />
          </article>)}
        </div>
        <div className="projects-controls" aria-label="Projects and contacts navigation">
          <button type="button" className="projects-nav" aria-label="Previous card" onClick={()=>move(-1)} disabled={active===0}><i className="fa-solid fa-arrow-left" /></button>
          <div className="projects-pagination" aria-label="Choose a highlight">{highlights.map((item,index)=><button key={item.title} type="button" className={`projects-dot${active===index?' active':''}`} aria-label={`Show ${item.title}`} aria-current={active===index?'true':undefined} onClick={()=>{const track=trackRef.current;if(!track)return;track.scrollTo({left:index*track.clientWidth,behavior:'smooth'});setActive(index);}} />)}</div>
          <span className="projects-count-label" aria-live="polite">0{active+1} / 0{highlights.length}</span>
          <button type="button" className="projects-nav" aria-label="Next card" onClick={()=>move(1)} disabled={active===highlights.length-1}><i className="fa-solid fa-arrow-right" /></button>
        </div>
      </div>
    </Container>
  </section>;
}
