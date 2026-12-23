import { Container, Row, Col } from 'react-bootstrap';
import { CO, NAV, waLink } from '../data';
import Logo from './Logo';
export default function Footer() {
  const go = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <footer className="footer">
      <Container>
        <Row className="g-4">
          <Col lg={4}><Logo /><p className="muted mt-3">Manpower supply, staffing, recruitment, and Technology &amp; IT Services from Adyar, Chennai.</p></Col>
          <Col xs={6} lg={2}><h4>Quick Links</h4><ul>{NAV.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={e => go(e, id)}>{l}</a></li>)}</ul></Col>
          <Col xs={6} lg={3}><h4>Services</h4><ul>{['Skilled Manpower','Factory & Industrial','Contract Staffing','Permanent Recruitment'].map(s => <li key={s}><a href="#services" onClick={e => go(e, 'services')}>{s}</a></li>)}</ul></Col>
          <Col lg={3}><h4>Get in Touch</h4><ul>
            <li><a href={`tel:${CO.phone}`}>{CO.phone}</a></li><li><a href={`mailto:${CO.email}`}>{CO.email}</a></li>
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li></ul></Col>
        </Row>
        <p className="copy">© 2026 Nova 360 Solutions. All Rights Reserved.</p>
      </Container>
    </footer>
  );
}
