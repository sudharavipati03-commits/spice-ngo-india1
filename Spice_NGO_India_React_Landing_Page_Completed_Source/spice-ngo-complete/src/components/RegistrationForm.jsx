import { useState } from 'react';
import styles from './RegistrationForm.module.css';

const initialValues = { full_name: '', email: '', phone: '', consent: false };

function validate(values) {
  const errors = {};
  const name = values.full_name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (name.length < 2 || name.length > 80) errors.full_name = 'Enter your name (2–80 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.email = 'Enter a valid email address.';
  if (phone && !/^\+?[0-9]{10,15}$/.test(phone)) errors.phone = 'Enter 10–15 digits, optionally starting with +.';
  if (!values.consent) errors.consent = 'Please agree before sending your registration.';
  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (status !== 'idle') {
      setStatus('idle');
      setMessage('');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setMessage('');
    if (Object.keys(nextErrors).length > 0) {
      setStatus('validation');
      return;
    }

    setStatus('submitting');
    const apiBase = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '';
    try {
      const response = await fetch(`${apiBase}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: values.full_name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          consent: values.consent,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 201 && result.ok) {
        setStatus('success');
        setMessage("Thank you — your interest has been received. We'll contact you about next steps.");
        setValues(initialValues);
      } else if (response.status === 409) {
        setStatus('error');
        setMessage('This email address has already been registered. Please use another email address.');
      } else if (response.status === 422) {
        setStatus('error');
        setMessage('Please check your details and try again.');
      } else {
        setStatus('error');
        setMessage('We could not submit your request. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('We could not connect to the registration service. Please try again.');
    }
  }

  return (
    <section className={styles.section} id="register" aria-labelledby="register-title">
      <div className={styles.inner}>
        <p className="eyebrow">Take part</p>
        <h2 id="register-title">Register your interest.</h2>
        <p className={styles.intro}>Tell us a little about yourself and we’ll be in touch about possible next steps.</p>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="full_name">Full name <span aria-hidden="true">*</span></label>
              <input id="full_name" name="full_name" type="text" autoComplete="name" value={values.full_name} onChange={updateField} required minLength="2" maxLength="80" aria-invalid={Boolean(errors.full_name)} aria-describedby={errors.full_name ? 'name-error' : undefined} />
              {errors.full_name && <span className={styles.fieldError} id="name-error">{errors.full_name}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={updateField} required maxLength="254" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
              {errors.email && <span className={styles.fieldError} id="email-error">{errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={updateField} placeholder="+919876543210" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'} />
              <span className={styles.hint} id="phone-hint">10–15 digits; a leading + is allowed.</span>
              {errors.phone && <span className={styles.fieldError} id="phone-error">{errors.phone}</span>}
            </div>
          </div>
          <div className={styles.consentRow}>
            <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={updateField} required aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
            <label htmlFor="consent">I agree to be contacted about volunteer opportunities.</label>
          </div>
          {errors.consent && <p className={styles.fieldError} id="consent-error">{errors.consent}</p>}
          <button className={styles.submit} type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending…' : 'Send registration'}
          </button>
          {message && (
            <p className={`${styles.message} ${status === 'success' ? styles.success : styles.failure}`} role="status" aria-live="polite">
              {message}
            </p>
          )}
        </form>
        <p className={styles.privacy}>Your details are used only to respond to this expression of interest. This form records interest; it does not automatically enrol you as a volunteer.</p>
      </div>
    </section>
  );
}
