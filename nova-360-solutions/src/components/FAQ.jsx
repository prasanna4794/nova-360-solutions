import { Container, Accordion } from 'react-bootstrap';
import { FAQ as Q } from '../data';
export default function FAQ() {
  return (
    <section id="faq" className="section alt">
      <Container className="narrow">
        <div className="head reveal"><h2>Common questions</h2></div>
        <Accordion defaultActiveKey="0" className="faq reveal">
          {Q.map(([q, a], i) => (<Accordion.Item eventKey={String(i)} key={q}><Accordion.Header>{q}</Accordion.Header><Accordion.Body>{a}</Accordion.Body></Accordion.Item>))}
        </Accordion>
      </Container>
    </section>
  );
}
