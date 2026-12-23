import { Container, Row, Col } from 'react-bootstrap';
import { SERVICES } from '../data';
export default function Services() {
  return (
    <section id="services" className="section alt">
      <Container>
        <div className="head reveal"><h2>Workforce solutions for every level</h2><p className="muted">Seventeen service lines covering general labour, operators, engineers, technology and office teams.</p></div>
        <Row className="g-3">
          {SERVICES.map(([ic, t, d]) => (
            <Col key={t} sm={6} lg={3} className="reveal">
              <article className="card-n h-100"><span className="ic"><i className={`fa-solid ${ic}`} /></span><h3>{t}</h3><p>{d}</p></article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
