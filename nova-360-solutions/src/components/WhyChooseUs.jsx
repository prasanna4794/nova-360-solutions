import { Container, Row, Col } from 'react-bootstrap';
import { WHY } from '../data';
export default function WhyChooseUs() {
  return (
    <section id="why" className="section">
      <Container>
        <div className="head reveal"><h2>Your Workforce Partner for Sustainable Growth</h2></div>
        <Row className="g-3">
          {WHY.map(([ic, t, d]) => (
            <Col sm={6} lg={3} key={t} className="reveal"><article className="card-n h-100"><span className="ic teal"><i className={`fa-solid ${ic}`} /></span><h3>{t}</h3><p>{d}</p></article></Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
