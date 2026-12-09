import { useState } from 'react';
import { webinarRegisterForm } from '../../data/webinar';
import { jobLevels, EMAIL_PATTERN } from '../../data/formFields';
import Reveal from '../common/Reveal';
import Honeypot from '../common/Honeypot';
import { submitForm } from '../../lib/api';

const INITIAL = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  jobLevel: '',
  phone: '',
  website: '',
};

const REQUIRED = ['firstName', 'lastName', 'email', 'company', 'jobLevel', 'phone'];

/**
 * Declared at module scope on purpose - see the identical note in RDForm.jsx.
 * A component defined inside WebinarForm's render body would be a new type
 * on every keystroke, so React would unmount and remount every field,
 * dropping focus mid-typing.
 */
function Field({ form, name, label, type = 'text', options, autoComplete }) {
  const { values, touched, errorFor, onChange, onBlur } = form;
  const message = touched[name] ? errorFor(name) : '';
  const invalid = Boolean(message);
  const id = `wr_${name}`;

  return (
    <div className="rd-field">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      {options ? (
        <select
          id={id}
          className="rd-input"
          value={values[name]}
          aria-invalid={invalid}
          onChange={onChange(name)}
          onBlur={onBlur(name)}
        >
          <option value="">{label}</option>
          {options.map((o) => (
            <option value={o} key={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          className="rd-input"
          placeholder={label}
          autoComplete={autoComplete}
          value={values[name]}
          aria-invalid={invalid}
          onChange={onChange(name)}
          onBlur={onBlur(name)}
        />
      )}
      {invalid && (
        <p className="rd-field-error" role="alert">
          {message}
        </p>
      )}
    </div>
  );
}

/**
 * Posts to /api/webinar/, which stores the registration (kind='webinar') and
 * replies to the registrant with a calendar invite for the session, CC'ing the
 * OBELUS hosts. The required fields match the demo form. `message` carries a
 * fixed tag identifying the webinar for the leads inbox.
 */
export default function WebinarForm() {
  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const [formError, setFormError] = useState('');

  const errorFor = (name) => {
    if (serverErrors[name]) return serverErrors[name];
    const value = values[name];
    if (name === 'email') {
      if (!value.trim()) return 'Business email is required.';
      return EMAIL_PATTERN.test(value.trim()) ? '' : 'Enter a valid email address.';
    }
    return value.trim() ? '' : 'This field is required.';
  };

  const formValid = REQUIRED.every((name) => !errorFor(name));

  const onChange = (name) => (e) => {
    const { value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setServerErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
  };
  const onBlur = (name) => () => setTouched((t) => ({ ...t, [name]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(REQUIRED.map((n) => [n, true])));
    setFormError('');
    if (!formValid || sending) return;

    setSending(true);
    const result = await submitForm('/api/webinar/', {
      ...values,
      message: webinarRegisterForm.messageTag,
    });
    setSending(false);

    if (result.ok) {
      setSubmitted(true);
      return;
    }
    if (result.fieldErrors) {
      setServerErrors(result.fieldErrors);
      setTouched((t) => ({
        ...t,
        ...Object.fromEntries(Object.keys(result.fieldErrors).map((n) => [n, true])),
      }));
    }
    if (result.formError) setFormError(result.formError);
  };

  const form = { values, touched, errorFor, onChange, onBlur };

  return (
    <Reveal delay={150} className="rd-form-panel">
      <p className="rd-form-eyebrow">{webinarRegisterForm.eyebrow}</p>
      <p className="rd-form-body">{webinarRegisterForm.body}</p>

      {submitted ? (
        <p className="rd-form-success" role="status">
          Thanks, your seat is booked. We have emailed you a calendar invite with
          the date, time and join link.
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <Field form={form} name="firstName" label="First Name" autoComplete="given-name" />
          <Field form={form} name="lastName" label="Last Name" autoComplete="family-name" />
          <Field form={form} name="email" label="Business Email" type="email" autoComplete="email" />
          <Field form={form} name="company" label="Company" autoComplete="organization" />
          <Field form={form} name="jobLevel" label="Job level" options={jobLevels} />
          <Field form={form} name="phone" label="Phone" type="tel" autoComplete="tel" />

          <Honeypot value={values.website} onChange={onChange('website')} />

          {formError && (
            <p className="rd-form-error" role="alert">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="rd-submit"
            disabled={!formValid || sending}
            aria-busy={sending}
          >
            {sending ? 'Sending…' : webinarRegisterForm.submitLabel}
            <span aria-hidden="true">→</span>
          </button>
        </form>
      )}
    </Reveal>
  );
}
