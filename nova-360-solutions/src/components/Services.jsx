import { Container, Row, Col } from 'react-bootstrap';

const IT_SERVICES = [
  ['fa-computer', 'End-to-end hardware solutions', 'Hardware sourcing, installation, maintenance, and dependable technical support for your business.'],
  ['fa-code', 'Software implementation', 'Practical software setup and implementation aligned with your team’s day-to-day operations.'],
  ['fa-network-wired', 'IT infrastructure support', 'Support for networks, systems, and IT infrastructure to keep your workplace connected.'],
  ['fa-people-group', 'Manpower Supply', 'Skilled, semi-skilled, and general workers matched to your roles, workforce needs, and business operations.'],
];

export default function Services() {
  return (
    <section id="services" className="section alt">
      <Container>
        <div className="head reveal"><h2>Technology &amp; IT Services</h2><p className="muted">End-to-end support for your hardware, software, and IT infrastructure needs.</p></div>
        <Row className="g-3">
          {IT_SERVICES.map(([ic, t, d]) => (
            <Col key={t} sm={6} lg={3} className="reveal">
              <article className="card-n h-100"><span className="ic"><i className={`fa-solid ${ic}`} /></span><h3>{t}</h3><p>{d}</p></article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
