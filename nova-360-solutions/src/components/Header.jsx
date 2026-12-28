import { useEffect, useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { NAV } from '../data';
import Logo from './Logo';
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 20); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const go = (e, id) => { e.preventDefault(); setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <Navbar expand="lg" fixed="top" expanded={open} onToggle={setOpen} className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <Container>
        <Navbar.Brand href="#home" onClick={e => go(e, 'home')} aria-label="Nova 360 Solutions home"><Logo /></Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" aria-label="Toggle menu"><i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} /></Navbar.Toggle>
        <Navbar.Collapse id="nav">
          <Nav className="mx-auto">
            {NAV.map(([id, l]) => <Nav.Link key={id} href={`#${id}`} onClick={e => go(e, id)}>{l}</Nav.Link>)}
          </Nav>
          <a href="#enquiry" onClick={e => go(e, 'enquiry')} className="btn btn-nova-outline">Employee Enquiry</a>
          {/* <a href="/employee" className="btn btn-nova-ghost ms-lg-2">Employee Portal</a> */}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
