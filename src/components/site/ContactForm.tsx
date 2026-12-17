'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Arrow } from '../../ui';
import { services } from '../../content';

type Brief = { name: string; company: string; email: string; project: string; needs: string[] };
const empty: Brief = { name: '', company: '', email: '', project: '', needs: [] };

function briefText(brief: Brief) {
  return `INDE DIGITAL — PROJECT BRIEF\n\nName: ${brief.name}\nCompany: ${brief.company || 'Not provided'}\nEmail: ${brief.email}\nServices: ${brief.needs.join(', ') || 'To be confirmed'}\n\nProject overview\n${brief.project}\n\nPrepared with INDE Digital.`;
}

export function ContactForm({ initialService }: { initialService?: string }) {
  const [brief, setBrief] = useState<Brief>({ ...empty, needs: initialService ? [initialService] : [] });
  const [review, setReview] = useState(false);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const focusOnStepChange = useRef(false);

  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (!focusOnStepChange.current) return;
    focusOnStepChange.current = false;
    heading.current?.focus();
  }, [review]);

  function update(key: keyof Omit<Brief, 'needs'>, value: string) {
    setBrief(previous => ({ ...previous, [key]: value }));
    setStatus('');
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement;
    const project = form.elements.namedItem('project') as HTMLTextAreaElement;
    name.setCustomValidity(brief.name.trim() ? '' : 'Please enter your name.');
    project.setCustomValidity(brief.project.trim().length >= 10 ? '' : 'Please describe your project in at least 10 characters.');
    if (!form.reportValidity()) return;
    setBrief(previous => ({ ...previous, name: previous.name.trim(), company: previous.company.trim(), email: previous.email.trim(), project: previous.project.trim() }));
    setStatus('');
    focusOnStepChange.current = true;
    setReview(true);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([briefText(brief)], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'INDE-project-brief.txt'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Your project brief is downloading.');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(briefText(brief)); setStatus('Project brief copied to clipboard.'); }
    catch { setStatus('Copy is unavailable in this browser. Download your brief instead.'); }
  }

  return <div className="brief-builder">
    <ol className="brief-progress" aria-label="Project brief progress"><li aria-current={!review ? 'step' : undefined}><span>1</span> Details</li><li aria-current={review ? 'step' : undefined}><span>2</span> Review</li></ol>
    <h2 ref={heading} tabIndex={-1} className="brief-title">{review ? 'Review your brief' : 'Project details'}</h2>
    <p className="brief-hint">
      {review
        ? 'Check your details, then download or copy the brief to share with INDE Digital.'
        : 'Fields marked with an asterisk (*) are required.'}
    </p>
    {!review ? <form onSubmit={submit} onInput={event => { const field = event.target; if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity(''); }}>
      <fieldset><legend>Services of interest <span className="field-hint">Select all that apply.</span></legend><div className="needs">{services.map(({ title: need }) => <label key={need}><input type="checkbox" name="needs" value={need} checked={brief.needs.includes(need)} onChange={event => { setBrief(previous => ({ ...previous, needs: event.target.checked ? [...previous.needs, need] : previous.needs.filter(item => item !== need) })); setStatus(''); }} /><span>{need}</span></label>)}</div></fieldset>
      <div className="field-row"><label>Full name <span aria-hidden="true">*</span><input autoComplete="name" name="name" required maxLength={100} value={brief.name} onChange={event => update('name', event.target.value)} placeholder="First and last name" /></label><label>Company <span className="field-hint">(optional)</span><input autoComplete="organization" name="company" maxLength={150} value={brief.company} onChange={event => update('company', event.target.value)} placeholder="Company or organisation" /></label></div>
      <label>Email address <span aria-hidden="true">*</span><input type="email" name="email" autoComplete="email" required maxLength={254} value={brief.email} onChange={event => update('email', event.target.value)} placeholder="you@company.com" /></label>
      <label>Project overview <span aria-hidden="true">*</span>
        <span className="field-hint" id="project-hint">Describe your main objective in at least 10 characters.</span>
        <textarea aria-describedby="project-hint" name="project" rows={4} required minLength={10} maxLength={5000} value={brief.project} onChange={event => update('project', event.target.value)} placeholder="We plan to launch a new product in September and need a campaign to reach retailers." /></label>
      <div className="form-end"><button className="button primary" type="submit" disabled={!ready}>Review brief <Arrow /></button></div>
    </form> : <div className="brief-review">
      <dl><div><dt>Full name</dt><dd>{brief.name}</dd></div><div><dt>Company</dt><dd>{brief.company || 'Not provided'}</dd></div><div><dt>Email address</dt><dd>{brief.email}</dd></div><div><dt>Services</dt><dd>{brief.needs.join(' · ') || 'To be confirmed'}</dd></div></dl>
      <h3>Project overview</h3><p className="brief-project">{brief.project}</p>
      <div className="form-end"><button className="button primary" type="button" onClick={download}>Download brief <Arrow /></button><button className="text-link" type="button" onClick={copy}>Copy brief <Arrow /></button></div>
      <button type="button" className="brief-edit" onClick={() => { focusOnStepChange.current = true; setReview(false); setStatus(''); }}>← Edit details</button>
    </div>}
    <p className="form-status" role="status" aria-live="polite">{status}</p>
    <noscript><p>Enable JavaScript to review and download a project brief.</p></noscript>
  </div>;
}
