import { Container, Row, Col } from 'react-bootstrap';
import { INDUSTRIES } from '../data';
export default function Industries() {
  return (
    <section id="industries" className="section alt">
      <Container>
        <div className="head reveal"><h2>Industries we serve</h2><p className="muted">Manpower support shaped around how each sector works.</p></div>
        <Row className="g-3">
          {INDUSTRIES.map(([ic, t]) => (
            <Col xs={6} md={4} lg={true} key={t} className="reveal"><div className="ind"><i className={`fa-solid ${ic}`} /><span>{t}</span></div></Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
