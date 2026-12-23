import { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from 'react-bootstrap';
import { configured, db } from '../lib/supabase';

export default function Openings() {
  const [jobs, setJobs] = useState([]), [error, setError] = useState('');
  const trackRef = useRef(null);
  const [carousel, setCarousel] = useState({ overflow:false, start:true, end:true, first:1, last:0 });
  useEffect(() => { if (configured) db('job_posts', { query:'select=*&published=eq.true&order=created_at.desc', public:true }).then(setJobs).catch(e => setError(e.message)); }, []);
  const updateCarousel = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const firstCard = track.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 1;
    const first = Math.min(jobs.length || 1, Math.floor((track.scrollLeft + 2) / step) + 1);
    const visible = Math.max(1, Math.ceil(track.clientWidth / step - 0.05));
    setCarousel({ overflow:maxScroll > 2, start:track.scrollLeft <= 2, end:track.scrollLeft >= maxScroll - 2, first, last:Math.min(jobs.length, first + visible - 1) });
  }, [jobs.length]);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateCarousel();
    track.addEventListener('scroll', updateCarousel, { passive:true });
    const observer = new ResizeObserver(updateCarousel);
    observer.observe(track);
    if (track.firstElementChild) observer.observe(track.firstElementChild);
    return () => { track.removeEventListener('scroll', updateCarousel); observer.disconnect(); };
  }, [jobs.length, updateCarousel]);
  const move = direction => {
    const track = trackRef.current, firstCard = track?.firstElementChild;
    if (!track || !firstCard) return;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    track.scrollBy({ left:direction * (firstCard.getBoundingClientRect().width + gap), behavior:'smooth' });
  };
  return <section id="openings" className="section openings"><Container>
    <div className="head"><span className="eyebrow">CAREER OPPORTUNITIES</span><h2>Current <span className="grad">Openings</span></h2><p className="muted">Explore opportunities with our hiring partners. Apply through Nova 360 Solutions.</p></div>
    {error && <p className="ferr text-center">Could not load openings: {error}</p>}
    {!jobs.length && !error && <p className="muted text-center">{configured ? 'There are no current openings. Please check back soon.' : 'Current openings will appear here once the job portal is configured.'}</p>}
    {!!jobs.length && <>
    <div className="opening-track" ref={trackRef} role="region" aria-label="Current job openings" tabIndex="0">{jobs.map(job => <article className="opening-card" key={job.id}>
      {job.image_url && <img className="opening-image" src={job.image_url} alt={`${job.title} opportunity`} loading="lazy" onError={event=>{event.currentTarget.hidden=true;}} />}
      <span className="opening-industry">{job.industry}</span><p className="muted mt-2 mb-1">Hiring partner: {job.hiring_partner}</p><h3>{job.title}</h3>
      <div className="opening-salary">{job.salary_text || (job.salary_min || job.salary_max ? `₹${Number(job.salary_min || 0).toLocaleString('en-IN')} – ₹${Number(job.salary_max || 0).toLocaleString('en-IN')}` : 'Salary discussed with employer')}</div>
      {job.salary_note && <p className="muted small">{job.salary_note}</p>}
      {job.benefits?.length > 0 && <div className="opening-detail"><h4><i className="fa-solid fa-gift" /> Benefits</h4><ul>{job.benefits.map((b,i)=><li key={i}>{b}</li>)}</ul></div>}
      {job.eligibility && <div className="opening-detail"><h4><i className="fa-solid fa-graduation-cap" /> Eligibility &amp; Experience</h4><p>{job.eligibility}</p></div>}
      <p className="opening-meta"><i className="fa-solid fa-location-dot" /> {job.locations?.join(' · ')}</p>
      <a href={`/?job=${encodeURIComponent(job.id)}#enquiry`} className="btn btn-nova-orange mt-auto">Enquire about this role <i className="fa-solid fa-arrow-right" /></a>
    </article>)}</div>
    {carousel.overflow && <div className="opening-controls" aria-label="Opening navigation"><button type="button" className="opening-nav" aria-label="Previous openings" onClick={()=>move(-1)} disabled={carousel.start}><i className="fa-solid fa-arrow-left" /></button><span className="opening-count" aria-live="polite">{carousel.first}–{carousel.last} of {jobs.length}</span><button type="button" className="opening-nav" aria-label="Next openings" onClick={()=>move(1)} disabled={carousel.end}><i className="fa-solid fa-arrow-right" /></button></div>}
    </>}
    <p className="note mt-4"><a href="/employee">Employee portal: sign in to submit and track your enquiries.</a></p>
  </Container></section>;
}
