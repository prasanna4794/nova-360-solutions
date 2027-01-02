import { Container } from 'react-bootstrap';
import { waLink } from '../data';
export default function CTA() {
  return (
    <section id="workforce-cta" className="section cta-section">
      <Container>
        <div className="cta reveal">
          <h2>Let's Build Your Workforce Together</h2>
          <p>Partner with Nova 360 Solutions for dependable manpower and recruitment solutions.</p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <a href="#contact" className="btn btn-light-n" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact Our Team</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-nova-orange"><i className="fa-brands fa-whatsapp" /> WhatsApp Us</a>
          </div>
        </div>
      </Container>
    </section>
  );
}
