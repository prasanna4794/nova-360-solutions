import { Container, Row, Col } from 'react-bootstrap';
const items = [['fa-bullseye','Our Mission','To supply dependable, suitable manpower that helps clients operate and grow with confidence.'],['fa-eye','Our Vision','To be a trusted workforce partner for businesses across Tamil Nadu and beyond.'],['fa-shield-heart','Our Commitment','Quality and reliability through careful screening and responsive coordination.']];
export default function About() {
  return (
    <section id="about" className="section">
      <Container>
        <Row className="g-5 align-items-center">
          <Col lg={5} className="reveal">
            <div className="about-visual" role="img" aria-label="Nova 360 team connecting employers and candidates">
              <div className="node n1"><i className="fa-solid fa-building" /><span>Employer</span></div>
              <div className="link" />
              <div className="node n2"><i className="fa-solid fa-user-tie" /><span>Talent</span></div>
              <div className="badge-card"><b>Nova 360</b><small>connects both sides</small></div>
            </div>
          </Col>
          <Col lg={7} className="reveal">
            <h2>Connecting Businesses with the Right Talent</h2>
            <p className="muted">Nova 360 Solutions is a manpower and workforce solutions provider based in Adyar, Chennai. We help companies across industries find suitable candidates, from shop-floor workers to engineers and office staff. We work closely with employers to understand each role, then shortlist people who fit.</p>
            <div className="stack">
              {items.map(([ic, t, d]) => (<div className="row-card" key={t}><i className={`fa-solid ${ic}`} /><div><h3>{t}</h3><p>{d}</p></div></div>))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
