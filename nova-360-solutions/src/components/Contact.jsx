import { Container, Row, Col } from 'react-bootstrap';
import { CO, waLink, mapLink, mapEmbed } from '../data';
export default function Contact() {
  return (
    <section id="contact" className="section">
      <Container>
        <Row className="g-4">
          <Col lg={6} className="reveal">
            <h2>{CO.name}</h2>
            <ul className="contact-list">
              <li><i className="fa-solid fa-location-dot" /><span>{CO.address}</span></li>
              <li><i className="fa-solid fa-phone" /><a href={`tel:${CO.phone}`}>{CO.phone}</a></li>
              <li><i className="fa-solid fa-envelope" /><a href={`mailto:${CO.email}`}>{CO.email}</a></li>
            </ul>
            <div className="d-flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><i className="fa-brands fa-whatsapp" /> WhatsApp</a>
              <a href={`mailto:${CO.email}`} className="btn btn-nova"><i className="fa-solid fa-envelope" /> Email Us</a>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-nova-ghost"><i className="fa-solid fa-map-location-dot" /> Google Maps</a>
            </div>
            <p className="muted mt-4 mb-0">Want to hire? Use the <a href="#enquiry" onClick={e => { e.preventDefault(); document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' }); }}>Employer Enquiry form</a>.</p>
          </Col>
          <Col lg={6} className="reveal">
            <div className="map-frame">
              <iframe title="Nova 360 Solutions location on Google Maps" src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
