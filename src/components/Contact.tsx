import { type FormEvent, useState } from 'react';

export default function Contact({ email }: { email: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(fields), _subject: 'New portfolio message' }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== 'true')) throw new Error('Submission rejected');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-label="Contact form">
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Message<textarea name="message" rows={4} maxLength={4000} required /></label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />
      <button className="button button-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send email'}</button>
      <div role="status">
        {status === 'sent' && 'Your message was accepted for email delivery.'}
        {status === 'error' && <>Email delivery couldn’t be confirmed. Please try again or <a href={`mailto:${email}`}>email me directly</a>.</>}
      </div>
    </form>
  );
}
