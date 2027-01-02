import { Container, Row, Col } from 'react-bootstrap';
import { CATEGORIES } from '../data';
export default function ManpowerCategories() {
  return (
    <section id="categories" className="section">
      <Container>
        <Row className="g-5">
          <Col lg={4}>
            <div className="sticky-side reveal">
              <h2>Find the Right Workforce for Every Requirement</h2>
              <p className="muted">Tell us the role — we'll source candidates who match the skills and experience you need.</p>
              <a href="#workforce-cta" className="btn btn-nova-orange" onClick={e => { e.preventDefault(); document.getElementById('workforce-cta')?.scrollIntoView({ behavior: 'smooth' }); }}>Request Manpower</a>
            </div>
          </Col>
          <Col lg={8}>
            <Row className="g-3">
              {CATEGORIES.map(([t, d]) => (
                <Col md={6} key={t} className="reveal"><div className="cat h-100"><h3>{t}</h3><p>{d}</p></div></Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
