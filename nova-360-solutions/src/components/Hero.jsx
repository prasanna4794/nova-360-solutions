import { Container, Row, Col } from 'react-bootstrap';
import { waLink } from '../data';
const go = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
const ORBIT = [['fa-helmet-safety','Skilled'],['fa-laptop-code','IT'],['fa-warehouse','Logistics'],['fa-gears','Operators'],['fa-bolt','Electrical'],['fa-briefcase','Office']];
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="grid-bg" aria-hidden="true" />
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={7} className="hero-copy">
            <p className="pill"><span className="dot" /> Manpower · Staffing · Recruitment · Technology &amp; IT Services · Chennai</p>
            <h1>Building Stronger Businesses Through <span className="grad">Smarter Workforce Solutions</span></h1>
            <p className="lead">Nova 360 Solutions supports business growth with dependable manpower and recruitment, plus end-to-end hardware solutions, software implementation, and IT infrastructure support.</p>
            <div className="d-flex flex-wrap gap-3">
              <a href="#services" onClick={e => go(e, 'services')} className="btn btn-nova">Explore Our Services</a>
              <a href="#enquiry" onClick={e => go(e, 'enquiry')} className="btn btn-nova-orange">Hire Manpower</a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-nova-ghost"><i className="fa-brands fa-whatsapp" /> WhatsApp</a>
            </div>
            <ul className="trust">
              <li><i className="fa-solid fa-check" /> Skilled to unskilled hiring</li>
              <li><i className="fa-solid fa-check" /> Contract &amp; permanent</li>
              <li><i className="fa-solid fa-check" /> 10 industries served</li>
            </ul>
          </Col>
          <Col lg={5}>
            <div className="orbit" role="img" aria-label="Illustration of workforce categories orbiting Nova 360">
              <div className="ring r1" /><div className="ring r2" />
              <div className="core"><strong>360°</strong><span>workforce</span></div>
              {ORBIT.map(([ic, l], i) => (
                <div className="sat" style={{ '--i': i }} key={l}><span><i className={`fa-solid ${ic}`} /><em>{l}</em></span></div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
