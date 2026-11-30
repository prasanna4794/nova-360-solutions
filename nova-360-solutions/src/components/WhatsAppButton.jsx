import { waLink } from '../data';
export default function WhatsAppButton() {
  return <a className="fab wa-fab" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><i className="fa-brands fa-whatsapp" /></a>;
}
