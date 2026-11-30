import { useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { CO, INDUSTRY_OPTS, CATEGORY_OPTS } from '../data';
const init = { name:'', company:'', email:'', mobile:'', industry:'', category:'', count:'', skills:'', location:'', date:'', notes:'' };
const REQ = ['name','company','email','mobile','industry','category','count','skills','location'];
function Field({ k, label, req, error, children, md = 6 }) {
  return (
    <Col md={md}><Form.Group controlId={`f-${k}`}>
      <Form.Label>{label}{req && <span aria-hidden="true"> *</span>}</Form.Label>
      {children}
      {error && <div className="ferr" role="alert">{error}</div>}
    </Form.Group></Col>
  );
}
export default function EmployerEnquiry() {
  const [f, setF] = useState(init);
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const set = k => e => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: '' }); };
  const validate = () => {
    const e = {};
    REQ.forEach(k => { if (!String(f[k]).trim()) e[k] = 'This field is required'; });
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address';
    if (f.mobile && !/^[+()\d\s-]{10,15}$/.test(f.mobile)) e.mobile = 'Enter a valid mobile number';
    if (f.count && (!/^\d+$/.test(f.count) || +f.count < 1)) e.count = 'Enter a number of 1 or more';
    setErr(e); return !Object.keys(e).length;
  };
  const text = () => [
    'New Manpower Enquiry - Nova 360 Solutions','',
    `Full Name: ${f.name}`,`Company Name: ${f.company}`,`Email: ${f.email}`,`Mobile: ${f.mobile}`,
    `Industry: ${f.industry}`,`Manpower Category: ${f.category}`,`Employees Required: ${f.count}`,
    `Skills / Job Roles: ${f.skills}`,`Work Location: ${f.location}`,
    `Expected Joining Date: ${f.date || 'Not specified'}`,`Additional Requirements: ${f.notes || 'None'}`,
  ].join('\n');
  const send = type => {
    if (!validate()) { setMsg(''); return; }
    setBusy(type);
    setTimeout(() => {
      if (type === 'wa') window.open(`https://wa.me/${CO.wa}?text=${encodeURIComponent(text())}`, '_blank', 'noopener');
      else window.location.href = `mailto:${CO.email}?subject=${encodeURIComponent('New Manpower Enquiry - Nova 360 Solutions')}&body=${encodeURIComponent(text())}`;
      setBusy('');
      setMsg(type === 'wa' ? 'WhatsApp opened with your details. Please review and press Send there.' : 'Your email app opened with your details. Please review and press Send there.');
    }, 400);
  };
  const inp = (k, props = {}) => <Form.Control value={f[k]} onChange={set(k)} isInvalid={!!err[k]} {...props} />;
  const sel = (k, opts, ph) => (<Form.Select value={f[k]} onChange={set(k)} isInvalid={!!err[k]}><option value="">{ph}</option>{opts.map(o => <option key={o}>{o}</option>)}</Form.Select>);
  return (
    <section id="enquiry" className="section">
      <Container>
        <div className="enquiry reveal">
          <div className="head"><h2>Tell Us Your Manpower Requirements</h2>
            <p className="muted">Looking for reliable manpower for your business? Share your requirements with us. Our team can review your enquiry and get in touch.</p></div>
          <Form noValidate onSubmit={e => e.preventDefault()}>
            <Row className="g-3">
              <Field k="name" error={err.name} label="Full Name" req>{inp('name', { autoComplete: 'name' })}</Field>
              <Field k="company" error={err.company} label="Company Name" req>{inp('company', { autoComplete: 'organization' })}</Field>
              <Field k="email" error={err.email} label="Email Address" req>{inp('email', { type: 'email', autoComplete: 'email' })}</Field>
              <Field k="mobile" error={err.mobile} label="Mobile Number" req>{inp('mobile', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}</Field>
              <Field k="industry" error={err.industry} label="Industry" req>{sel('industry', INDUSTRY_OPTS, 'Select industry')}</Field>
              <Field k="category" error={err.category} label="Manpower Category" req>{sel('category', CATEGORY_OPTS, 'Select category')}</Field>
              <Field k="count" error={err.count} label="Number of Employees Required" req>{inp('count', { type: 'number', min: 1, inputMode: 'numeric' })}</Field>
              <Field k="location" error={err.location} label="Work Location" req>{inp('location')}</Field>
              <Field k="skills" error={err.skills} label="Required Skills / Job Roles" req md={8}>{inp('skills')}</Field>
              <Field k="date" error={err.date} label="Expected Joining Date" md={4}>{inp('date', { type: 'date' })}</Field>
              <Field k="notes" error={err.notes} label="Additional Requirements" md={12}>{inp('notes', { as: 'textarea', rows: 3 })}</Field>
            </Row>
            <p className="note"><i className="fa-solid fa-circle-info" /> Your enquiry is not submitted automatically. WhatsApp or your email app will open with the details filled in, so you can review and send it.</p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <button type="button" className="btn btn-wa" disabled={!!busy} onClick={() => send('wa')}><i className="fa-brands fa-whatsapp" /> {busy === 'wa' ? 'Opening WhatsApp…' : 'Send Enquiry via WhatsApp'}</button>
              <button type="button" className="btn btn-nova" disabled={!!busy} onClick={() => send('mail')}><i className="fa-solid fa-envelope" /> {busy === 'mail' ? 'Opening email…' : 'Send Enquiry via Email'}</button>
            </div>
            {Object.keys(err).some(k => err[k]) && <p className="ferr text-center mt-3" role="alert">Please fix the highlighted fields.</p>}
            {msg && <p className="ok text-center mt-3" role="status">{msg}</p>}
          </Form>
        </div>
      </Container>
    </section>
  );
}
