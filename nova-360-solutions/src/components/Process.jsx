import { Container } from 'react-bootstrap';
import { PROCESS } from '../data';
export default function Process() {
  return (
    <section id="process" className="section alt">
      <Container>
        <div className="head reveal"><h2>How we deliver your workforce</h2></div>
        <ol className="timeline">
          {PROCESS.map(([t, d], i) => (
            <li key={t} className="reveal"><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
