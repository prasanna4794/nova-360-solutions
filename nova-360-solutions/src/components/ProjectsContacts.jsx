import { Col, Container, Row } from 'react-bootstrap';

const highlights = [
  { title:'Projects delivered', count:'90', label:'PROJECT EXPERIENCE', icon:'fa-rocket', copy:'Workforce and technology projects delivered with dependable teams and clear coordination.' },
  { title:'Candidates', count:'80', label:'CANDIDATES', icon:'fa-user-check', copy:'Candidates connected with opportunities that fit their skills, experience, and goals.' },
  { title:'Hiring partners', count:'60', label:'PARTNERS', icon:'fa-building', copy:'Employer partnerships that help us understand each role and deliver workforce support.' },
];

export default function ProjectsContacts() {
  return <section id="projects" className="section projects-section" aria-labelledby="projects-title">
    <Container>
      <div className="head"><span className="eyebrow">OUR NETWORK</span><h2 id="projects-title">Projects &amp; Contact Network</h2><p className="muted">A snapshot of the work we deliver and the people we work with.</p></div>
      <Row className="projects-grid g-4" aria-label="Projects and contact highlights">
        {highlights.map((item,index)=><Col xs={12} md={6} lg={4} key={item.title}>
          <article className="projects-card h-100">
            <span className="projects-card-icon"><i className={`fa-solid ${item.icon}`} aria-hidden="true" /></span>
            <div className="projects-card-copy"><span className="projects-card-label">0{index+1} · {item.label}</span>{item.count&&<span className="projects-count">{item.count}</span>}<h3>{item.title}</h3><p>{item.copy}</p></div>
            <span className="projects-card-orbit" aria-hidden="true" />
          </article>
        </Col>)}
      </Row>
    </Container>
  </section>;
}
