import { useEffect, useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { configured, db, getSession } from '../lib/supabase';
const empty = { name:'', email:'', mobile:'', job_post_id:'', experience:'', education:'', preferred_location:'', skills:'', message:'' };
function Field({ name, label, children, md = 6 }) { return <Col md={md}><Form.Group controlId={`employee-${name}`}><Form.Label>{label}</Form.Label>{children}</Form.Group></Col>; }
export default function EmployerEnquiry() {
  const [form, setForm] = useState(empty), [jobs, setJobs] = useState([]), [industries, setIndustries] = useState([]), [message, setMessage] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const session = getSession();
  useEffect(() => {
    if (!configured) return;
    db('industries', { query:'select=name&active=eq.true&order=name', public:true }).then(rows=>setIndustries(rows.map(r=>r.name))).catch(e=>setError(e.message));
    db('job_posts', { query:'select=id,title,industry&published=eq.true&order=title', public:true }).then(list => {
      setJobs(list); const selected = new URLSearchParams(window.location.search).get('job');
      setForm(current => ({ ...current, job_post_id:list.some(j => j.id === selected) ? selected : '' }));
    }).catch(e => setError(e.message));
    if (session?.user) setForm(current => ({ ...current, email:session.user.email || '' }));
  }, []);
  const set = key => e => setForm(old => ({ ...old, [key]:e.target.value }));
  const submit = async e => {
    e.preventDefault(); setMessage(''); setError('');
    if (!session) { setMessage('Sign in to your employee portal before sending an enquiry so it can be tracked.'); return; }
    if (!form.name.trim() || !form.email.trim() || !form.mobile.trim() || !form.industry || !form.message.trim()) { setError('Please complete your name, email, mobile number, industry and enquiry.'); return; }
    setBusy(true);
    try {
      const result = await db('employee_enquiries', { method:'POST', body:{ name:form.name, email:form.email, mobile:form.mobile, industry:form.industry, job_post_id:form.job_post_id || null, experience:form.experience || null, education:form.education || null, preferred_location:form.preferred_location || null, skills:form.skills || null, message:form.message } });
      setMessage(`Enquiry submitted. Your tracking reference is ${result[0]?.reference}. Open the employee portal to follow its status.`);
      setForm(old => ({ ...empty, email:old.email }));
    } catch(e2) { setError(e2.message); }
    finally { setBusy(false); }
  };
  return <section id="enquiry" className="section"><Container><div className="enquiry reveal">
    <div className="head"><h2>Enquire About an Opportunity</h2><p className="muted">Tell us what role you are interested in. Sign in to submit and track your enquiry.</p></div>
    {!session && <p className="note"><a href="/employee">Sign in or create an employee account</a> before sending an enquiry.</p>}
    {!configured && <p className="ferr" role="alert">The enquiry portal becomes available after the Supabase setup is complete.</p>}
    <Form onSubmit={submit}><Row className="g-3">
      <Field name="name" label="Full name *"><Form.Control required value={form.name} onChange={set('name')} autoComplete="name" /></Field>
      <Field name="email" label="Email address *"><Form.Control required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></Field>
      <Field name="mobile" label="Mobile number *"><Form.Control required type="tel" value={form.mobile} onChange={set('mobile')} autoComplete="tel" /></Field>
      <Field name="industry" label="Industry *"><Form.Select required value={form.industry} onChange={set('industry')}><option value="">Select industry</option>{industries.map(i=><option key={i}>{i}</option>)}</Form.Select></Field>
      <Field name="job" label="Opportunity of interest"><Form.Select value={form.job_post_id} onChange={set('job_post_id')}><option value="">General enquiry / not sure yet</option>{jobs.map(j=><option key={j.id} value={j.id}>{j.title} — {j.industry}</option>)}</Form.Select></Field>
      <Field name="experience" label="Experience"><Form.Control value={form.experience} onChange={set('experience')} placeholder="e.g. Fresher or 3 years" /></Field>
      <Field name="education" label="Education"><Form.Control value={form.education} onChange={set('education')} /></Field>
      <Field name="preferred_location" label="Preferred work location"><Form.Control value={form.preferred_location} onChange={set('preferred_location')} /></Field>
      <Field name="skills" label="Skills / role preference"><Form.Control value={form.skills} onChange={set('skills')} /></Field>
      <Field name="message" label="Your enquiry *" md={12}><Form.Control as="textarea" rows={4} required value={form.message} onChange={set('message')} /></Field>
    </Row><p className="note"><i className="fa-solid fa-circle-info" /> Your enquiry is linked to your employee account. Its status and reference are visible in your portal.</p>
      <div className="text-center"><button className="btn btn-nova" type="submit" disabled={busy || !configured}>{busy ? 'Sending…' : 'Submit Enquiry'}</button></div>
      {error && <p className="ferr text-center mt-3" role="alert">{error}</p>}{message && <p className="ok text-center mt-3" role="status">{message} <a href="/employee">Open employee portal</a></p>}
    </Form>
  </div></Container></section>;
}
