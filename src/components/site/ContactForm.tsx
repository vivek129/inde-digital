'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Arrow } from '../../ui';
import { services } from '../../content';

const needs = [...services.map(service => service.title), 'Let’s work it out'];
const draftKey = 'inde-project-draft';
type Brief = { name: string; company: string; email: string; project: string; needs: string[] };
const empty: Brief = { name: '', company: '', email: '', project: '', needs: [] };

function readDraft(): Brief | null {
  try {
    const value = JSON.parse(localStorage.getItem(draftKey) ?? 'null');
    if (!value || value.version !== 1) return null;
    const data = value.brief;
    if (!data || !['name', 'company', 'email', 'project'].every(key => typeof data[key] === 'string') || !Array.isArray(data.needs)) return null;
    return { name: data.name.slice(0,100), company: data.company.slice(0,150), email: data.email.slice(0,254), project: data.project.slice(0,5000), needs: data.needs.filter((need: unknown) => typeof need === 'string' && needs.includes(need)) };
  } catch { return null; }
}

function briefText(brief: Brief) {
  return `INDE DIGITAL — PROJECT BRIEF\n\nName: ${brief.name}\nCompany: ${brief.company || 'Not supplied'}\nEmail: ${brief.email}\nHelp needed: ${brief.needs.join(', ') || 'Let’s work it out'}\n\nWhat are you building?\n${brief.project}\n\nCreated in the website preview. This brief has not been sent to INDE DIGITAL.`;
}

export function ContactForm({ initialService }: { initialService?: string }) {
  const [brief, setBrief] = useState<Brief>({ ...empty, needs: initialService ? [initialService] : [] });
  const [review, setReview] = useState(false);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const [status, setStatus] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => { setReady(true); setSaved(!!readDraft()); }, []);
  useEffect(() => { if (moved.current) heading.current?.focus(); else moved.current = true; }, [review]);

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
    setReview(true);
  }
  function saveDraft() {
    try {
      localStorage.setItem(draftKey, JSON.stringify({ version: 1, brief }));
      setSaved(true);
      setStatus('Draft saved on this device. You can restore or delete it here.');
    } catch { setStatus('This browser could not save your draft. Review and download it instead.'); }
  }
  function restoreDraft() {
    const draft = readDraft();
    if (draft) { setBrief(draft); setReview(false); setStatus('Saved draft restored.'); }
    else { setSaved(false); setStatus('The saved draft is unavailable. You can start a new brief.'); }
  }
  function deleteDraft() {
    try { localStorage.removeItem(draftKey); setSaved(false); setStatus('Saved draft deleted. Your current details remain in this form.'); }
    catch { setStatus('This browser could not delete the saved draft.'); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([briefText(brief)], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'INDE-project-brief.txt'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Download started. Your brief has not been sent to INDE.');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(briefText(brief)); setStatus('Brief copied. Your details have not been sent to INDE.'); }
    catch { setStatus('Copy is unavailable in this browser. Download your brief instead.'); }
  }

  return <div className="brief-builder">
    <ol className="brief-progress" aria-label="Project brief progress"><li aria-current={!review ? 'step' : undefined}><span>01</span> Your project</li><li aria-current={review ? 'step' : undefined}><span>02</span> Review & keep</li></ol>
    <h2 ref={heading} tabIndex={-1} className="brief-title">{review ? 'Your project brief' : 'Tell us a little about it.'}</h2>
    <p className="preview-note">Website preview: you can prepare and keep a brief here. Enquiry delivery isn’t connected yet.</p>
    {saved && <div className="draft-notice"><p>A saved draft is available on this device.</p><div><button type="button" onClick={restoreDraft}>Restore draft</button><button type="button" onClick={deleteDraft}>Delete saved draft</button></div></div>}
    {!review ? <form onSubmit={submit} onInput={event => { const field = event.target; if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity(''); }}>
      <fieldset><legend>Where do you need a hand?</legend><div className="needs">{needs.map(need => <label key={need}><input type="checkbox" name="needs" value={need} checked={brief.needs.includes(need)} onChange={event => { setBrief(previous => ({ ...previous, needs: event.target.checked ? [...previous.needs, need] : previous.needs.filter(item => item !== need) })); setStatus(''); }} /><span>{need}</span></label>)}</div></fieldset>
      <div className="field-row"><label>Your name <span aria-hidden="true">*</span><input autoComplete="name" name="name" required maxLength={100} value={brief.name} onChange={event => update('name', event.target.value)} placeholder="Your name" /></label><label>Company<input autoComplete="organization" name="company" maxLength={150} value={brief.company} onChange={event => update('company', event.target.value)} placeholder="Company or brand" /></label></div>
      <label>Email <span aria-hidden="true">*</span><input type="email" name="email" autoComplete="email" required maxLength={254} value={brief.email} onChange={event => update('email', event.target.value)} placeholder="you@company.com" /></label>
      <label>What are you building? <span aria-hidden="true">*</span><textarea name="project" rows={4} required minLength={10} maxLength={5000} value={brief.project} onChange={event => update('project', event.target.value)} placeholder="Tell us about your goals, your challenge and any timings you have in mind." /></label>
      <div className="form-end"><button className="button primary" type="submit" disabled={!ready}>Review your brief <Arrow /></button><span>Required fields marked *</span></div>
    </form> : <div className="brief-review">
      <dl><div><dt>Name</dt><dd>{brief.name}</dd></div><div><dt>Company</dt><dd>{brief.company || 'Not supplied'}</dd></div><div><dt>Email</dt><dd>{brief.email}</dd></div><div><dt>Help needed</dt><dd>{brief.needs.join(' · ') || 'Let’s work it out'}</dd></div></dl>
      <h3>What you’re building</h3><p className="brief-project">{brief.project}</p>
      <div className="form-end"><button className="button primary" type="button" onClick={download}>Download brief <Arrow /></button><button className="text-link" type="button" onClick={copy}>Copy brief <Arrow /></button></div>
      <button type="button" className="brief-edit" onClick={() => { setReview(false); setStatus(''); }}>← Edit details</button>
    </div>}
    <div className="draft-save"><button type="button" disabled={!ready} onClick={saveDraft}>Save draft on this device</button><p>Saved only when you choose. Nothing is sent to INDE.</p></div>
    <p className="form-status" role="status" aria-live="polite">{status}</p>
    <noscript><p>Enable JavaScript to review and download a project brief. Enquiry delivery is not connected in this preview.</p></noscript>
  </div>;
}
