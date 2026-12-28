import { useEffect, useRef, useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { configured, db, deleteResume, getSession, uploadResume } from '../lib/supabase';
const empty = { name:'', email:'', mobile:'', job_post_id:'', experience:'', education:'', preferred_location:'', skills:'', message:'' };
const COMMON_INDUSTRIES = ['Automotive','Banking and Finance','Construction','Corporate Offices','Education','Engineering','Food and Beverage','Healthcare','Hospitality','Information Technology','Logistics and Warehousing','Manufacturing','Media and Entertainment','Oil and Gas','Pharmaceuticals','Real Estate','Retail','Telecommunications','Textiles and Apparel','Travel and Tourism','Utilities and Energy','Other'];
function Field({ name, label, children, md = 6 }) { return <Col md={md}><Form.Group controlId={`employee-${name}`}><Form.Label>{label}</Form.Label>{children}</Form.Group></Col>; }
export default function EmployerEnquiry() {
  const [form, setForm] = useState(empty), [jobs, setJobs] = useState([]), [industries, setIndustries] = useState([]), [resume, setResume] = useState(null), [message, setMessage] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const [industryOpen, setIndustryOpen] = useState(false), [industryActive, setIndustryActive] = useState(0);
  const industryMenuRef = useRef(null);
  const session = getSession();
  useEffect(() => {
    if (!configured) return;
    db('industries', { query:'select=name&active=eq.true&order=name', public:true }).then(rows=>setIndustries([...new Set([...COMMON_INDUSTRIES, ...rows.map(r=>r.name)])].sort((a,b)=>a.localeCompare(b)))).catch(e=>setIndustries([...COMMON_INDUSTRIES].sort((a,b)=>a.localeCompare(b))));
    db('job_posts', { query:'select=id,title,industry&published=eq.true&order=title', public:true }).then(list => {
      setJobs(list); const selected = new URLSearchParams(window.location.search).get('job');
      setForm(current => ({ ...current, job_post_id:list.some(j => j.id === selected) ? selected : '' }));
    }).catch(e => setError(e.message));
    if (session?.user) setForm(current => ({ ...current, email:session.user.email || '' }));
  }, []);
  const set = key => e => setForm(old => ({ ...old, [key]:e.target.value }));
  const chooseIndustry = value => { setForm(old => ({ ...old, industry:value })); setIndustryOpen(false); };
  const onIndustryKeyDown = e => {
    if (e.key === 'Escape') { setIndustryOpen(false); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!industryOpen) { setIndustryOpen(true); return; }
      const next = (industryActive + (e.key === 'ArrowDown' ? 1 : industries.length - 1)) % industries.length;
      setIndustryActive(next);
      industryMenuRef.current?.children[next]?.scrollIntoView({ block:'nearest' });
    }
    if (e.key === 'Enter' && industryOpen) { e.preventDefault(); chooseIndustry(industries[industryActive]); }
  };
  const chooseResume = e => { const file=e.target.files?.[0]; setError(''); if (!file) { setResume(null); return; } const allowed=['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document']; if (!allowed.includes(file.type) && !/\.(pdf|doc|docx)$/i.test(file.name)) { setResume(null); e.target.value=''; setError('Resume must be a PDF, DOC, or DOCX file.'); return; } if (file.size > 5*1024*1024) { setResume(null); e.target.value=''; setError('Resume must be 5 MB or smaller.'); return; } setResume(file); };
  const submit = async e => {
    e.preventDefault(); setMessage(''); setError('');
    if (!session) { setMessage('Sign in to your employee portal before sending an enquiry so it can be tracked.'); return; }
    if (!form.name.trim() || !form.email.trim() || !form.mobile.trim() || !form.industry || !form.message.trim()) { setError('Please complete your name, email, mobile number, industry and enquiry.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) { setError('Enter a valid email address.'); return; }
    if (!/^[+()\d\s-]{7,20}$/.test(form.mobile.trim())) { setError('Enter a valid phone number (7–20 digits, spaces, +, or parentheses).'); return; }
    if (form.name.trim().length > 120 || form.message.trim().length > 3000) { setError('Name must be 120 characters or less and enquiry must be 3,000 characters or less.'); return; }
    setBusy(true);
    try {
      const resume_path=resume ? await uploadResume(resume) : null;
      let result;
      try { result = await db('employee_enquiries', { method:'POST', body:{ name:form.name.trim(), email:form.email.trim(), mobile:form.mobile.trim(), industry:form.industry, job_post_id:form.job_post_id || null, experience:form.experience.trim() || null, education:form.education.trim() || null, preferred_location:form.preferred_location.trim() || null, skills:form.skills.trim() || null, message:form.message.trim(), resume_path } }); }
      catch (insertError) { if(resume_path) await deleteResume(resume_path).catch(()=>{}); throw insertError; }
      setMessage(`Enquiry submitted. Your tracking reference is ${result[0]?.reference}. Open the employee portal to follow its status.`);
      setForm(old => ({ ...empty, email:old.email }));
      setResume(null); const input=document.getElementById('employee-resume'); if(input) input.value='';
    } catch(e2) { setError(e2.message); }
    finally { setBusy(false); }
  };
  return <section id="enquiry" className="section"><Container><div className="enquiry reveal">
    <div className="head"><h2>Enquire About an Opportunity</h2><p className="muted">Tell us what role you are interested in. Sign in to submit and track your enquiry.</p></div>
    {!session && <p className="note"><a href="/employee">Sign in or create an employee account</a> before sending an enquiry.</p>}
    {!configured && <p className="ferr" role="alert">The enquiry portal becomes available after the Supabase setup is complete.</p>}
    <Form onSubmit={submit}><Row className="g-3">
      <Field name="name" label="Full name *"><Form.Control required maxLength={120} value={form.name} onChange={set('name')} autoComplete="name" /></Field>
      <Field name="email" label="Email address *"><Form.Control required type="email" maxLength={254} value={form.email} onChange={set('email')} autoComplete="email" /></Field>
      <Field name="mobile" label="Mobile number *"><Form.Control required type="tel" minLength={7} maxLength={20} pattern="[+()0-9\s-]{7,20}" value={form.mobile} onChange={set('mobile')} autoComplete="tel" inputMode="tel" /></Field>
      <Field name="industry" label="Industry *"><div className="industry-picker"><button id="employee-industry" type="button" className="form-select industry-picker-trigger" role="combobox" aria-label="Industry" aria-expanded={industryOpen} aria-controls="employee-industry-list" aria-required="true" aria-haspopup="listbox" onClick={()=>setIndustryOpen(open=>!open)} onKeyDown={onIndustryKeyDown}>{form.industry || 'Select industry'}</button>{industryOpen&&<div className="industry-picker-menu" id="employee-industry-list" role="listbox" aria-label="Industries" ref={industryMenuRef}>{industries.map((i,index)=><button type="button" role="option" aria-selected={form.industry===i} key={i} className={`industry-picker-option${form.industry===i?' selected':''}${industryActive===index?' active':''}`} onMouseEnter={()=>setIndustryActive(index)} onClick={()=>chooseIndustry(i)}>{i}</button>)}</div>}</div></Field>
      <Field name="job" label="Opportunity of interest"><Form.Select value={form.job_post_id} onChange={set('job_post_id')}><option value="">General enquiry / not sure yet</option>{jobs.map(j=><option key={j.id} value={j.id}>{j.title} — {j.industry}</option>)}</Form.Select></Field>
      <Field name="experience" label="Experience"><Form.Control value={form.experience} onChange={set('experience')} placeholder="e.g. Fresher or 3 years" /></Field>
      <Field name="education" label="Education"><Form.Control value={form.education} onChange={set('education')} /></Field>
      <Field name="preferred_location" label="Preferred work location"><Form.Control value={form.preferred_location} onChange={set('preferred_location')} /></Field>
      <Field name="skills" label="Skills / role preference"><Form.Control value={form.skills} onChange={set('skills')} /></Field>
      <Field name="resume" label="Resume (optional — PDF, DOC, DOCX; max 5 MB)" md={12}><Form.Control id="employee-resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={chooseResume} /><Form.Text className="resume-help">{resume ? `Selected: ${resume.name}` : 'You can submit without attaching a resume.'}</Form.Text></Field>
      <Field name="message" label="Your enquiry *" md={12}><Form.Control as="textarea" rows={4} required maxLength={3000} value={form.message} onChange={set('message')} /></Field>
    </Row><p className="note"><i className="fa-solid fa-circle-info" /> Your enquiry is linked to your employee account. Its status and reference are visible in your portal.</p>
      <div className="text-center"><button className="btn btn-nova" type="submit" disabled={busy || !configured}>{busy ? 'Sending…' : 'Submit Enquiry'}</button></div>
      {error && <p className="ferr text-center mt-3" role="alert">{error}</p>}{message && <p className="ok text-center mt-3" role="status">{message} <a href="/employee">Open employee portal</a></p>}
    </Form>
  </div></Container></section>;
}
