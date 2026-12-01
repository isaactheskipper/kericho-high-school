import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SCHOOL } from '../data/site';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

export default function EnquiryForm() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  const update = (key: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!fields.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = 'Please enter a valid email address.';
    if (!fields.subject.trim()) next.subject = 'Please add a subject.';
    if (fields.message.trim().length < 12) next.message = 'Please write at least 12 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setReady(true);
  };

  const mailto = `mailto:${SCHOOL.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(
    `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
  )}`;

  if (ready) {
    return (
      <div className="form-success" role="status">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Check aria-hidden="true" /> Your message is ready.
        </h3>
        <p style={{ marginTop: '1rem' }}>
          This website does not send messages to the school directly. Open the button below to send
          your drafted message using your own email app.
        </p>
        <a className="btn" href={mailto} style={{ marginTop: '1.5rem' }}>
          Send via email <ArrowUpRight aria-hidden="true" />
        </a>
        <button
          type="button"
          className="text-link"
          style={{ display: 'block', marginTop: '1.5rem', background: 'none', border: 0 }}
          onClick={() => setReady(false)}
        >
          Edit message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="enq-name">Your name</label>
        <input id="enq-name" value={fields.name} onChange={update('name')} autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <span className="field__error">{errors.name}</span>}
      </div>
      <div className="field">
        <label htmlFor="enq-email">Email address</label>
        <input id="enq-email" type="email" value={fields.email} onChange={update('email')} autoComplete="email" aria-invalid={!!errors.email} />
        {errors.email && <span className="field__error">{errors.email}</span>}
      </div>
      <div className="field">
        <label htmlFor="enq-subject">Subject</label>
        <input id="enq-subject" value={fields.subject} onChange={update('subject')} aria-invalid={!!errors.subject} />
        {errors.subject && <span className="field__error">{errors.subject}</span>}
      </div>
      <div className="field">
        <label htmlFor="enq-message">Message</label>
        <textarea id="enq-message" value={fields.message} onChange={update('message')} aria-invalid={!!errors.message} />
        {errors.message && <span className="field__error">{errors.message}</span>}
      </div>
      <button type="submit" className="btn">
        Prepare message <ArrowUpRight aria-hidden="true" />
      </button>
      <p className="form-note" style={{ marginTop: '1rem' }}>
        No data is sent to a server. You will be asked to open your email app to contact the school
        directly at {SCHOOL.email}.
      </p>
    </form>
  );
}
