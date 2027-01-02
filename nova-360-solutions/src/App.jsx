import useReveal from './useReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ManpowerCategories from './components/ManpowerCategories';
import Industries from './components/Industries';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import EmployerEnquiry from './components/EmployerEnquiry';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import Portal from './components/Portal';
import Openings from './components/Openings';
import ProjectsContacts from './components/ProjectsContacts';
export default function App() {
  useReveal();
  if (['/account','/admin','/employee'].includes(window.location.pathname)) return <Portal admin={window.location.pathname === '/admin'} />;
  return (<>
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <main id="main">
      <Hero /><About /><Services /><ProjectsContacts /><Openings /><ManpowerCategories /><Industries />
      <WhyChooseUs /><Process /><EmployerEnquiry /><FAQ /><CTA /><Contact />
    </main>
    <Footer /><WhatsAppButton /><BackToTop />
  </>);
}
