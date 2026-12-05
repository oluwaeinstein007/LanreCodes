'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useUI } from '@/lib/useUI';

type State = 'idle' | 'loading' | 'success';
type Field = 'name' | 'email' | 'subject' | 'message';
type FieldErrors = Partial<Record<Field, string>>;

const EMPTY_FORM: Record<Field, string> = { name: '', email: '', subject: '', message: '' };
const MESSAGE_MAX = 5000;

const SUBJECT_IDEAS = ['Engineering leadership role', 'AI agent / RAG project', 'CTO advisory', 'Speaking invite'];

function validate(form: typeof EMPTY_FORM): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.subject.trim()) errors.subject = 'Subject is required.';
  if (!form.message.trim()) errors.message = 'Message is required.';
  else if (form.message.trim().length < 10) errors.message = 'Message is too short (min 10 characters).';
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-1.5 text-xs mt-1.5 font-mono"
          style={{ color: '#ef4444' }}
        >
          <AlertCircle size={11} />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

const inputClass =
  'peer w-full px-4 pt-6 pb-2 rounded-xl text-[0.95rem] font-medium outline-none transition-all duration-200 disabled:opacity-60 focus:shadow-[0_0_0_3px_var(--accent-muted)]';
const labelClass =
  'absolute left-4 top-[1.05rem] font-mono pointer-events-none transition-all duration-200 text-[0.8rem] peer-focus:top-2 peer-focus:text-[0.68rem] peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[0.68rem]';

export default function ContactForm() {
  const toast = useUI((s) => s.toast);
  const [state, setState] = useState<State>('idle');
  const [form, setForm] = useState(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});

  const update = (name: Field, value: string) => {
    const updated = { ...form, [name]: value };
    setForm(updated);
    // Re-validate a field live once the user has left it at least once.
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(updated)[name] }));
  };

  const handleBlur = (name: Field) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(form)[name] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === 'loading') return;

    setTouched({ name: true, email: true, subject: true, message: true });
    const fieldErrors = validate(form);
    setErrors(fieldErrors);
    const firstInvalid = (Object.keys(fieldErrors) as Field[])[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setState('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, company: honeypot }),
      });
      if (res.ok) {
        setState('success');
        setForm(EMPTY_FORM);
        setErrors({});
        setTouched({});
        toast({ kind: 'success', title: 'Message sent!', body: "I'll get back to you within 24–48 hours." });
      } else {
        const data = await res.json().catch(() => ({}));
        setState('idle');
        toast({ kind: 'error', title: 'Failed to send', body: data.error ?? 'Something went wrong. Please try again.' });
      }
    } catch {
      setState('idle');
      toast({ kind: 'error', title: 'Failed to send', body: 'Check your connection and try again.' });
    }
  };

  const borderFor = (field: Field) => {
    if (errors[field]) return '#ef4444';
    if (touched[field] && form[field]) return 'var(--accent)';
    return 'var(--border)';
  };

  const fieldStyle = (field: Field): React.CSSProperties => ({
    background: 'var(--surface)',
    border: `1px solid ${borderFor(field)}`,
    color: 'var(--text-primary)',
  });

  const fields: { name: 'name' | 'email'; label: string; type: string; autoComplete: string }[] = [
    { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  ];

  return (
    <AnimatePresence mode="wait">
      {state === 'success' ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="card flex flex-col items-center gap-4 py-16 px-6 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 15 }}
          >
            <CheckCircle size={56} className="accent-text" />
          </motion.div>
          <h3 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Message sent!
          </h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Thanks for reaching out. I&apos;ll get back to you within 24–48 hours.
          </p>
          <button onClick={() => setState('idle')} className="font-mono text-sm underline mt-2" style={{ color: 'var(--accent)' }}>
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-4"
          noValidate
        >
          {/* Honeypot — hidden from people and assistive tech */}
          <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((field) => (
              <div key={field.name}>
                <div className="relative">
                  <input
                    type={field.type}
                    name={field.name}
                    id={field.name}
                    autoComplete={field.autoComplete}
                    value={form[field.name]}
                    onChange={(e) => update(field.name, e.target.value)}
                    onBlur={() => handleBlur(field.name)}
                    placeholder=" "
                    disabled={state === 'loading'}
                    aria-invalid={!!errors[field.name]}
                    aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                    className={inputClass}
                    style={fieldStyle(field.name)}
                  />
                  <label htmlFor={field.name} className={labelClass} style={{ color: errors[field.name] ? '#ef4444' : 'var(--text-tertiary)' }}>
                    {field.label}
                  </label>
                </div>
                <FieldError id={`${field.name}-error`} message={errors[field.name]} />
              </div>
            ))}
          </div>

          <div>
            <div className="relative">
              <input
                type="text"
                name="subject"
                id="subject"
                value={form.subject}
                onChange={(e) => update('subject', e.target.value)}
                onBlur={() => handleBlur('subject')}
                placeholder=" "
                disabled={state === 'loading'}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className={inputClass}
                style={fieldStyle('subject')}
              />
              <label htmlFor="subject" className={labelClass} style={{ color: errors.subject ? '#ef4444' : 'var(--text-tertiary)' }}>
                Subject
              </label>
            </div>
            <FieldError id="subject-error" message={errors.subject} />
            {!form.subject && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {SUBJECT_IDEAS.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => update('subject', idea)}
                    className="chip transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    + {idea}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="relative">
              <textarea
                name="message"
                id="message"
                rows={6}
                maxLength={MESSAGE_MAX}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                placeholder=" "
                disabled={state === 'loading'}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${inputClass} resize-y min-h-[9rem]`}
                style={fieldStyle('message')}
              />
              <label htmlFor="message" className={labelClass} style={{ color: errors.message ? '#ef4444' : 'var(--text-tertiary)' }}>
                Your message
              </label>
              <span className="absolute right-3 bottom-3 font-mono text-[0.65rem]" style={{ color: 'var(--text-tertiary)' }}>
                {form.message.length}/{MESSAGE_MAX}
              </span>
            </div>
            <FieldError id="message-error" message={errors.message} />
          </div>

          <Button type="submit" variant="primary" size="lg" loading={state === 'loading'} className="w-full">
            <Send size={16} />
            Send message
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
