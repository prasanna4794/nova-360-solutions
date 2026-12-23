import { useCallback, useEffect, useState } from 'react';
import { Container, Form } from 'react-bootstrap';
import { configured, db, deleteResume, getSession, resumeLink, signIn, signOut, signUp, uploadJobImage } from '../lib/supabase';

function AuthBox({ onChange, admin = false }) {
  const [mode,setMode]=useState('in'),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[showPassword,setShowPassword]=useState(false),[name,setName]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
  const submit=async e=>{e.preventDefault();setBusy(true);setMessage('');try{if(mode==='in'){await signIn(email,password);onChange();}else{const session=await signUp(email,password,name);if(session)onChange();else setMessage('Check your email for a confirmation link, then sign in.');}}catch(error){setMessage(error.message);}finally{setBusy(false);}};
  return <div className={`portal-card auth-card ${admin?'admin-auth-card':''}`}>
    {admin&&<span className="eyebrow auth-eyebrow"><i className="fa-solid fa-shield-halved" /> ADMINISTRATOR ACCESS</span>}
    <h2>{admin?'Admin sign in':mode==='in'?'Employee sign in':'Create employee account'}</h2>
    <p className="muted">{admin?'Sign in with an authorized administrator account to manage openings, industries, and employee enquiries.':'Use your account to send enquiries and track their status.'}</p><Form onSubmit={submit}>
    {!admin&&mode==='up'&&<Form.Group className="mb-3"><Form.Label>Full name</Form.Label><Form.Control required value={name} onChange={e=>setName(e.target.value)} /></Form.Group>}
    <Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} /></Form.Group>
    <Form.Group className="mb-3"><Form.Label>Password</Form.Label><div className="password-field"><Form.Control type={showPassword?'text':'password'} required minLength={8} autoComplete={mode==='in'?'current-password':'new-password'} value={password} onChange={e=>setPassword(e.target.value)} /><button type="button" className="password-toggle" aria-label={showPassword?'Hide password':'Show password'} aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)}><i className={`fa-solid ${showPassword?'fa-eye-slash':'fa-eye'}`} aria-hidden="true" /></button></div></Form.Group>
    <button className="btn btn-nova" disabled={busy||!configured}>{busy?'Please wait…':mode==='in'?'Sign in':'Create account'}</button></Form>
    {message&&<p className="note" role="status">{message}</p>}{!admin&&<button type="button" className="portal-link mt-3" onClick={()=>{setMode(mode==='in'?'up':'in');setMessage('');}}>{mode==='in'?'New employee? Create an account':'Already registered? Sign in'}</button>}</div>;
}

function EnquiryList({ rows, admin, reload }) {
  const [error,setError]=useState('');
  const update=async(id,status)=>{setError('');try{await db('employee_enquiries',{method:'PATCH',query:`id=eq.${id}`,body:{status},prefer:'return=minimal'});await reload();}catch(e){setError(e.message);}};
  const remove=async row=>{if(!window.confirm(`Delete enquiry ${row.reference}? This cannot be undone.`))return;setError('');try{await db('employee_enquiries',{method:'DELETE',query:`id=eq.${row.id}`,prefer:'return=minimal'});if(row.resume_path)await deleteResume(row.resume_path);await reload();}catch(e){setError(e.message);}};
  const openResume=async path=>{try{const url=await resumeLink(path);window.open(url,'_blank','noopener,noreferrer');}catch(e){setError(e.message);}};
  return <><div className="table-responsive"><table className="portal-table"><thead><tr><th>Reference / date</th><th>Employee</th><th>Opportunity</th><th>Enquiry</th><th>Status</th>{admin&&<th>Actions</th>}</tr></thead><tbody>
    {rows.map(r=><tr key={r.id}><td>{r.reference}<br/><small>{new Date(r.created_at).toLocaleDateString()}</small></td><td>{r.name}<br/><small>{r.email} · {r.mobile}</small><br/><small>{[r.experience,r.education,r.preferred_location].filter(Boolean).join(' · ')}</small>{r.resume_path&&<><br/><button type="button" className="portal-link" onClick={()=>openResume(r.resume_path)}>View resume</button></>}</td><td>{r.job_posts?.title||'General enquiry'}<br/><small>{r.industry}{r.job_posts?.industry&&r.job_posts.industry!==r.industry?` · ${r.job_posts.industry}`:''}</small></td><td>{r.message}<br/><small>{[r.skills&&`Skills: ${r.skills}`].filter(Boolean).join('')}</small></td><td>{admin?<select className="portal-select" value={r.status} onChange={e=>update(r.id,e.target.value)}>{['New','In Review','Contacted','Shortlisted','Closed'].map(s=><option key={s}>{s}</option>)}</select>:<span className="status-pill">{r.status}</span>}</td>{admin&&<td><button type="button" className="portal-link danger-link" onClick={()=>remove(r)}>Delete</button></td>}</tr>)}
    {!rows.length&&<tr><td colSpan={admin?6:5} className="muted">No enquiries yet.</td></tr>}</tbody></table></div>{error&&<p className="ferr">{error}</p>}</>;
}

const blankJob={title:'',industry:'',hiring_partner:'',salary_text:'',salary_note:'Negotiable based on potential and experience',benefits:'',eligibility:'',locations:'Chennai',image_url:'',published:false};
function JobManager() {
  const [jobs,setJobs]=useState([]),[industries,setIndustries]=useState([]),[industryName,setIndustryName]=useState(''),[form,setForm]=useState(blankJob),[imageFile,setImageFile]=useState(null),[previewUrl,setPreviewUrl]=useState(''),[editing,setEditing]=useState(''),[message,setMessage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const load=useCallback(async()=>setJobs(await db('job_posts',{query:'select=*&order=created_at.desc'})),[]);
  const loadIndustries=useCallback(async()=>setIndustries(await db('industries',{query:'select=id,name,active&order=name'})),[]);
  useEffect(()=>{load().catch(e=>setError(e.message));loadIndustries().catch(e=>setError(e.message));},[load,loadIndustries]);
  useEffect(()=>{if(!imageFile){setPreviewUrl('');return;}const url=URL.createObjectURL(imageFile);setPreviewUrl(url);return()=>URL.revokeObjectURL(url);},[imageFile]);
  const set=k=>e=>setForm(old=>({...old,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value}));
  const save=async e=>{e.preventDefault();setBusy(true);setError('');setMessage('');try{const image_url=imageFile?await uploadJobImage(imageFile):form.image_url;const body={...form,image_url,benefits:form.benefits.split('\n').map(x=>x.trim()).filter(Boolean),locations:form.locations.split(',').map(x=>x.trim()).filter(Boolean)};if(editing)await db('job_posts',{method:'PATCH',query:`id=eq.${editing}`,body,prefer:'return=minimal'});else await db('job_posts',{method:'POST',body,prefer:'return=minimal'});setMessage(editing?'Post updated.':'Opening created.');setForm(blankJob);setImageFile(null);const picker=document.getElementById('job-image-file');if(picker)picker.value='';setEditing('');await load();}catch(e2){setError(e2.message);}finally{setBusy(false);}};
  const edit=j=>{setEditing(j.id);setImageFile(null);setForm({...j,benefits:(j.benefits||[]).join('\n'),locations:(j.locations||[]).join(', ')});document.getElementById('job-editor')?.scrollIntoView({behavior:'smooth'});};
  const toggle=async j=>{try{await db('job_posts',{method:'PATCH',query:`id=eq.${j.id}`,body:{published:!j.published},prefer:'return=minimal'});await load();}catch(e){setError(e.message);}};
  const remove=async j=>{if(!window.confirm(`Delete “${j.title}” for ${j.hiring_partner}? This cannot be undone.`))return;setError('');setMessage('');try{await db('job_posts',{method:'DELETE',query:`id=eq.${j.id}`,prefer:'return=minimal'});if(editing===j.id){setEditing('');setForm(blankJob);}setMessage('Opening deleted.');await load();}catch(e){setError(e.message);}};
  const addIndustry=async e=>{e.preventDefault();try{await db('industries',{method:'POST',body:{name:industryName.trim()},prefer:'return=minimal'});setIndustryName('');await loadIndustries();}catch(e2){setError(e2.message);}};
  const archiveIndustry=async item=>{try{await db('industries',{method:'PATCH',query:`id=eq.${item.id}`,body:{active:!item.active},prefer:'return=minimal'});await loadIndustries();}catch(e){setError(e.message);}};
  return <>
    <section className="portal-card"><h2>{editing?'Edit opening':'Create an opening'}</h2><p className="muted">Published openings appear on the public website. Example: Hiring partner “Barbeque Nation”, job title “Hardware Field Service Engineers”. Add benefits and locations below.</p>
      <Form id="job-editor" onSubmit={save}><div className="job-editor-grid">
        <Form.Group><Form.Label>Job title *</Form.Label><Form.Control required value={form.title} onChange={set('title')} placeholder="IT Hardware Engineer" /></Form.Group>
        <Form.Group><Form.Label>Industry *</Form.Label><Form.Select required value={form.industry} onChange={set('industry')}><option value="">Select industry</option>{industries.filter(i=>i.active).map(i=><option key={i.id}>{i.name}</option>)}</Form.Select></Form.Group>
        <Form.Group><Form.Label>Hiring partner *</Form.Label><Form.Control required value={form.hiring_partner} onChange={set('hiring_partner')} /></Form.Group>
        <Form.Group><Form.Label>Salary range / text</Form.Label><Form.Control value={form.salary_text} onChange={set('salary_text')} placeholder="₹15,000 – ₹40,000" /></Form.Group>
        <Form.Group><Form.Label>Salary note</Form.Label><Form.Control value={form.salary_note} onChange={set('salary_note')} /></Form.Group>
        <Form.Group><Form.Label>Locations (comma separated)</Form.Label><Form.Control value={form.locations} onChange={set('locations')} /></Form.Group>
        <Form.Group><Form.Label>Benefits (one per line)</Form.Label><Form.Control as="textarea" rows={3} value={form.benefits} onChange={set('benefits')} /></Form.Group>
        <Form.Group><Form.Label>Eligibility &amp; experience</Form.Label><Form.Control as="textarea" rows={3} value={form.eligibility} onChange={set('eligibility')} /></Form.Group>
        <Form.Group className="job-editor-wide"><Form.Label>Flyer / image upload (optional)</Form.Label><Form.Control id="job-image-file" type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const file=e.target.files?.[0];setError('');if(!file){setImageFile(null);return;}if(!['image/jpeg','image/png','image/webp'].includes(file.type)){e.target.value='';setImageFile(null);setError('Choose a JPG, PNG, or WebP image.');return;}if(file.size>5*1024*1024){e.target.value='';setImageFile(null);setError('Image must be 5 MB or smaller.');return;}setImageFile(file);}} /><Form.Text>Upload from this device (JPG, PNG, or WebP; up to 5 MB).{imageFile?` Selected: ${imageFile.name}`:''}</Form.Text>{previewUrl&&<img className="job-image-preview" src={previewUrl} alt="Selected job flyer preview" />}{!imageFile&&form.image_url&&<img className="job-image-preview" src={form.image_url} alt="Current job flyer" onError={event=>{event.currentTarget.hidden=true;}} />}</Form.Group>
        <Form.Check type="checkbox" label="Publish on website" checked={!!form.published} onChange={set('published')} />
      </div><div className="d-flex gap-2 mt-3"><button className="btn btn-nova" disabled={busy}>{busy?'Saving…':editing?'Save changes':'Create opening'}</button>{editing&&<button type="button" className="btn btn-nova-ghost" onClick={()=>{setForm(blankJob);setEditing('');}}>Cancel edit</button>}</div></Form>
      {error&&<p className="ferr mt-3">{error}</p>}{message&&<p className="ok mt-3">{message}</p>}
    </section>
    <section className="portal-card"><h2>Manage industries</h2><p className="muted">Active industries are available for job posts and employee enquiries.</p><Form className="industry-add" onSubmit={addIndustry}><Form.Control required maxLength={80} value={industryName} onChange={e=>setIndustryName(e.target.value)} placeholder="Industry name"/><button className="btn btn-nova">Add industry</button></Form><ul className="industry-list">{industries.map(i=><li key={i.id}><span>{i.name}{!i.active&&<small> (archived)</small>}</span><button className="portal-link" onClick={()=>archiveIndustry(i)}>{i.active?'Archive':'Restore'}</button></li>)}</ul></section>
    <section className="portal-card"><h2>Manage openings</h2><div className="table-responsive"><table className="portal-table"><thead><tr><th>Role</th><th>Industry / partner</th><th>Published</th><th>Actions</th></tr></thead><tbody>{jobs.map(j=><tr key={j.id}><td>{j.title}<br/><small>{j.salary_text}</small></td><td>{j.industry}<br/><small>{j.hiring_partner}</small></td><td>{j.published?'Yes':'Draft'}</td><td><div className="opening-actions"><button type="button" className="portal-link" onClick={()=>edit(j)}>Edit</button><button type="button" className="portal-link" onClick={()=>toggle(j)}>{j.published?'Unpublish':'Publish'}</button><button type="button" className="portal-link danger-link" onClick={()=>remove(j)}>Delete</button></div></td></tr>)}{!jobs.length&&<tr><td colSpan="4" className="muted">No openings created yet.</td></tr>}</tbody></table></div></section>
  </>;
}

export default function Portal({admin=false}) {
  const [session,setSession]=useState(getSession()),[rows,setRows]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{const f=()=>setSession(getSession());window.addEventListener('nova-auth-change',f);return()=>window.removeEventListener('nova-auth-change',f);},[]);
  const load=useCallback(async()=>{if(!session)return;setBusy(true);setError('');try{setRows(await db('employee_enquiries',{query:'select=*,job_posts(title,industry)&order=created_at.desc'}));}catch(e){setError(e.message);}finally{setBusy(false);}},[session]);
  useEffect(()=>{load();},[load]);
  const isAdmin=session?.user?.app_metadata?.role==='admin';
  return <main className={`portal-page ${admin?'admin-portal':''}`}><Container><a className="portal-back" href="/">← Nova 360 Solutions</a><div className="portal-heading"><span className="eyebrow">{admin?'ADMINISTRATOR LOGIN':'EMPLOYEE PORTAL'}</span><h1>{admin&&!session?'Admin sign in':admin?'Manage openings & enquiries':'Track your enquiries'}</h1></div>
    {!configured&&<p className="ferr" role="alert">Backend setup required. Follow the Supabase setup in README.md.</p>}
      {!session?<AuthBox admin={admin} onChange={()=>setSession(getSession())}/>:admin&&!isAdmin?<div className="portal-card"><h2>Admin access required</h2><p>This account is not an administrator. Assign the admin role in Supabase, then sign in again.</p><button className="btn btn-nova-ghost" onClick={()=>signOut().then(()=>setSession(null))}>Sign out</button></div>:<>
      <div className="portal-actions"><span className="muted">Signed in as {session.user.email}</span><div><button className="btn btn-nova-ghost" disabled={busy} onClick={load}>Refresh</button> <button className="btn btn-nova-ghost" onClick={()=>signOut().then(()=>{setSession(null);setRows([]);})}>Sign out</button></div></div>
      {error&&<p className="ferr" role="alert">{error}</p>}
      {admin?<><JobManager/><section className="portal-card"><h2>Employee enquiries</h2><EnquiryList rows={rows} admin reload={load}/></section></>:<><section className="portal-card"><h2>Your enquiry history</h2><EnquiryList rows={rows} admin={false} reload={load}/></section><p className="note"><a href="/#enquiry">Send a new enquiry</a> or <a href="/#openings">browse current openings</a>.</p></>}
    </>}
  </Container></main>;
}
