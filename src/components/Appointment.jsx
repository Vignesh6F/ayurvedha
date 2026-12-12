import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Copy,
  ChevronDown,
  Info,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import { clinic, whatsappUrl } from '../content/site.js';
import { treatments } from '../content/treatments.js';
import { useBooking } from '../context/BookingContext.jsx';
import {
  appointmentWhatsAppUrl,
  buildAppointmentMessage,
  formatDateLabel,
  formatTimeLabel,
  openAppointmentWhatsApp,
  submitAppointment,
  TIME_SLOTS,
} from '../lib/appointments.js';
import {
  localDateInputValue,
  maxDateInputValue,
  validateAppointment,
} from '../lib/validation.js';

const initialValues = {
  name: '',
  phone: '',
  email: '',
  treatment: '',
  date: '',
  time: '',
  message: '',
  consent: false,
  company: '',
};

const steps = [
  {
    title: 'Choose a treatment',
    text: 'Browse the conditions we support or simply request a general consultation.',
  },
  {
    title: 'Share your details',
    text: 'Tell us how to reach you and when you would prefer to visit.',
  },
  {
    title: 'We confirm availability',
    text: 'Our team will contact you to confirm the appointment and answer questions.',
  },
];

export default function Appointment() {
  const { preferredTreatment } = useBooking();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);
  const lastAttemptRef = useRef({ fingerprint: '', at: 0 });
  const minDate = localDateInputValue();
  const maxDate = maxDateInputValue();

  useEffect(() => {
    if (!preferredTreatment) return;
    setValues((current) => ({ ...current, treatment: preferredTreatment }));
    setErrors((current) => {
      if (!current.treatment) return current;
      const next = { ...current };
      delete next.treatment;
      return next;
    });
  }, [preferredTreatment]);

  const setField = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (status) setStatus(null);
  };

  const handleChange = (field) => (event) => {
    const target = event.target;
    setField(field, target.type === 'checkbox' ? target.checked : target.value);
  };

  const handleBlur = (field) => () => {
    setTouched((current) => ({ ...current, [field]: true }));
    const nextErrors = validateAppointment(values);
    setErrors((current) => {
      const next = { ...current };
      if (nextErrors[field]) next[field] = nextErrors[field];
      else delete next[field];
      return next;
    });
  };

  const focusFirstError = (nextErrors) => {
    const order = ['name', 'phone', 'email', 'treatment', 'date', 'time', 'message', 'consent'];
    const field = order.find((key) => nextErrors[key]);
    if (!field) return;
    const target = formRef.current?.querySelector(`[name="${field}"]`);
    target?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (values.company) {
      return;
    }

    const nextErrors = validateAppointment(values);
    setTouched({
      name: true,
      phone: true,
      email: true,
      treatment: true,
      date: true,
      time: true,
      message: true,
      consent: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'info',
        title: 'Please review the highlighted fields',
        message: 'A few details are missing or need a small correction.',
      });
      focusFirstError(nextErrors);
      return;
    }

    const payload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      treatment: values.treatment,
      date: values.date,
      time: values.time,
      message: values.message.trim(),
      consent: values.consent,
    };

    const fingerprint = JSON.stringify(payload);
    const now = Date.now();
    if (
      lastAttemptRef.current.fingerprint === fingerprint &&
      now - lastAttemptRef.current.at < 45000
    ) {
      setStatus({
        type: 'info',
        title: 'This request was already prepared',
        message:
          'Please use the WhatsApp link from the previous step, or wait a moment before trying again.',
      });
      return;
    }

    lastAttemptRef.current = { fingerprint, at: now };
    openAppointmentWhatsApp(payload);


    setIsSubmitting(true);
    setStatus(null);

    try {
      await submitAppointment(payload);
      setStatus({
        type: 'success',
        title: 'Request received',
        message:
          'Thank you. Our team will contact you to confirm availability. Nothing is confirmed until we speak with you.',
      });
      setValues(initialValues);
      setErrors({});
      setTouched({});
    } catch (error) {
      if (error.code === 'BOOKING_NOT_CONNECTED') {
        setStatus({
          type: 'demo',
          title: 'Online booking is not connected yet',
          message:
            'Your request has been prepared but nothing has been sent to the clinic. Use WhatsApp or call us to complete your enquiry.',
          payload,
        });
      } else {
        setStatus({
          type: 'error',
          title: 'We could not send your request',
          message:
            'Please try again, or contact the clinic directly by phone or WhatsApp. Your details have not been submitted.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!status?.payload) return;
    try {
      await navigator.clipboard.writeText(
        buildAppointmentMessage(status.payload),
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const fieldError = (field) =>
    touched[field] && errors[field] ? errors[field] : '';

  const describedBy = (field) =>
    fieldError(field) ? `${field}-error` : undefined;

  return (
    <section
      className="section appointment"
      id="appointment"
      aria-labelledby="appointment-title"
    >
      <div className="appointment__texture" aria-hidden="true" />
      <div className="container appointment__grid">
        <div className="appointment__intro">
          <Reveal>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" aria-hidden="true" />
              Appointments
            </p>
            <h2 className="appointment__title" id="appointment-title">
              Begin Your <em>Wellness Journey</em>
            </h2>
            <p className="appointment__lead">
              Tell us a little about what you are looking for. We will get in
              touch to confirm availability and answer any questions before your
              visit.
            </p>
          </Reveal>

          <ol className="appointment__steps">
            {steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                className="appointment__step"
                delay={0.05 + index * 0.05}
              >
                <span className="appointment__step-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="appointment__contact" delay={0.2}>
            <p>Prefer to speak with someone?</p>
            <div className="appointment__contact-actions">
              <a className="appointment__contact-link" href={`tel:${clinic.phoneHref}`}>
                <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                {clinic.phoneDisplay}
              </a>
              <a
                className="appointment__contact-link"
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="booking-card" delay={0.1}>
          <div className="booking-card__head">
            <span className="booking-card__icon" aria-hidden="true">
              <CalendarCheck size={22} strokeWidth={1.35} />
            </span>
            <div>
              <h3>Request an Appointment</h3>
              <p>All fields marked * are required.</p>
            </div>
          </div>

          <form
            ref={formRef}
            className="booking-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-grid">
              <div className={`field ${fieldError('name') ? 'has-error' : ''}`}>
                <label htmlFor="name">Full name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  aria-invalid={Boolean(fieldError('name'))}
                  aria-describedby={describedBy('name')}
                  required
                />
                {fieldError('name') ? (
                  <span className="field__error" id="name-error">
                    {fieldError('name')}
                  </span>
                ) : null}
              </div>

              <div className={`field ${fieldError('phone') ? 'has-error' : ''}`}>
                <label htmlFor="phone">Mobile number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={values.phone}
                  onChange={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  aria-invalid={Boolean(fieldError('phone'))}
                  aria-describedby={describedBy('phone')}
                  required
                />
                {fieldError('phone') ? (
                  <span className="field__error" id="phone-error">
                    {fieldError('phone')}
                  </span>
                ) : null}
              </div>

              <div className={`field ${fieldError('email') ? 'has-error' : ''}`}>
                <label htmlFor="email">Email address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  aria-invalid={Boolean(fieldError('email'))}
                  aria-describedby={describedBy('email')}
                  required
                />
                {fieldError('email') ? (
                  <span className="field__error" id="email-error">
                    {fieldError('email')}
                  </span>
                ) : null}
              </div>

              <div className={`field ${fieldError('treatment') ? 'has-error' : ''}`}>
                <label htmlFor="treatment">Preferred treatment / concern *</label>
                <div className="field__select-wrap">
                  <select
                    id="treatment"
                    name="treatment"
                    value={values.treatment}
                    onChange={handleChange('treatment')}
                    onBlur={handleBlur('treatment')}
                    aria-invalid={Boolean(fieldError('treatment'))}
                    aria-describedby={describedBy('treatment')}
                    required
                  >
                    <option value="">Select a treatment / concern</option>
                    {treatments.map((treatment) => (
                      <option key={treatment.slug} value={treatment.name}>
                        {treatment.name}
                      </option>
                    ))}
                    <option value="General wellness consultation">
                      General wellness consultation
                    </option>
                  </select>
                  <ChevronDown
                    className="field__select-icon"
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>
                {fieldError('treatment') ? (
                  <span className="field__error" id="treatment-error">
                    {fieldError('treatment')}
                  </span>
                ) : null}
              </div>

              <div className={`field ${fieldError('date') ? 'has-error' : ''}`}>
                <label htmlFor="date">Preferred date *</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={minDate}
                  max={maxDate}
                  value={values.date}
                  onChange={handleChange('date')}
                  onBlur={handleBlur('date')}
                  aria-invalid={Boolean(fieldError('date'))}
                  aria-describedby={describedBy('date')}
                  required
                />
                {fieldError('date') ? (
                  <span className="field__error" id="date-error">
                    {fieldError('date')}
                  </span>
                ) : null}
              </div>

              <div className={`field ${fieldError('time') ? 'has-error' : ''}`}>
                <label htmlFor="time">Preferred time *</label>
                <div className="field__select-wrap">
                  <select
                    id="time"
                    name="time"
                    value={values.time}
                    onChange={handleChange('time')}
                    onBlur={handleBlur('time')}
                    aria-invalid={Boolean(fieldError('time'))}
                    aria-describedby={describedBy('time')}
                    required
                  >
                    <option value="">Select a time</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {formatTimeLabel(slot)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="field__select-icon"
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>
                {fieldError('time') ? (
                  <span className="field__error" id="time-error">
                    {fieldError('time')}
                  </span>
                ) : null}
              </div>

              <div className={`field field--full ${fieldError('message') ? 'has-error' : ''}`}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={600}
                  placeholder="Tell us briefly what you would like help with, or any questions you have."
                  value={values.message}
                  onChange={handleChange('message')}
                  onBlur={handleBlur('message')}
                  aria-invalid={Boolean(fieldError('message'))}
                  aria-describedby={describedBy('message')}
                />
                <span className="field__hint">
                  {values.message.length}/600 · Please do not include sensitive
                  medical information.
                </span>
                {fieldError('message') ? (
                  <span className="field__error" id="message-error">
                    {fieldError('message')}
                  </span>
                ) : null}
              </div>

              <div
                className={`field field--full consent ${fieldError('consent') ? 'has-error' : ''}`}
              >
                <label className="checkbox" htmlFor="consent">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={handleChange('consent')}
                    onBlur={handleBlur('consent')}
                    aria-invalid={Boolean(fieldError('consent'))}
                    aria-describedby={describedBy('consent')}
                    required
                  />
                  <span className="checkbox__box" aria-hidden="true">
                    <CheckCircle2 size={13} strokeWidth={2} />
                  </span>
                  <span>
                    I agree to be contacted about this appointment request. See
                    our{' '}
                    <Link to="/privacy" onClick={(event) => event.stopPropagation()}>
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {fieldError('consent') ? (
                  <span className="field__error" id="consent-error">
                    {fieldError('consent')}
                  </span>
                ) : null}
              </div>

              <div className="honeypot" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={handleChange('company')}
                />
              </div>
            </div>

            <div className="booking-form__submit">
              <button
                type="submit"
                className="btn btn--gold btn--lg"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="spin" aria-hidden="true" />
                    Sending Request…
                  </>
                ) : (
                  <>
                    Request Appointment
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>
              <p className="booking-form__privacy">
                <ShieldCheck size={13} strokeWidth={1.5} aria-hidden="true" />
                Your details are used only to respond to this request.
              </p>
            </div>

  

            <div aria-live="polite" aria-atomic="true">
              {status ? (
                <div className={`form-status form-status--${status.type}`} role="status">
                  <div className="form-status__head">
                    <span className="form-status__icon" aria-hidden="true">
                      {status.type === 'demo' ? (
                        <Info size={18} strokeWidth={1.5} />
                      ) : status.type === 'error' ? (
                        <Info size={18} strokeWidth={1.5} />
                      ) : status.type === 'success' ? (
                        <CheckCircle2 size={18} strokeWidth={1.6} />
                      ) : (
                        <Clock3 size={18} strokeWidth={1.5} />
                      )}
                    </span>
                    <div>
                      <strong>{status.title}</strong>
                      <p>{status.message}</p>
                    </div>
                  </div>

                  {status.type === 'demo' && status.payload ? (
                    <>
                      <dl className="form-status__summary">
                        <div>
                          <dt>Name</dt>
                          <dd>{status.payload.name}</dd>
                        </div>
                        <div>
                          <dt>Treatment</dt>
                          <dd>{status.payload.treatment}</dd>
                        </div>
                        <div>
                          <dt>Preferred</dt>
                          <dd>
                            {formatDateLabel(status.payload.date)} at{' '}
                            {formatTimeLabel(status.payload.time)}
                          </dd>
                        </div>
                      </dl>
                      <div className="form-status__actions">
                        <a
                          className="btn btn--gold"
                          href={appointmentWhatsAppUrl(status.payload)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <MessageCircle size={15} aria-hidden="true" />
                          Send via WhatsApp
                        </a>
                        <button
                          type="button"
                          className="btn btn--outline-dark"
                          onClick={handleCopy}
                        >
                          <Copy size={14} aria-hidden="true" />
                          {copied ? 'Copied' : 'Copy details'}
                        </button>
                      </div>
                      <p className="form-status__fineprint">
                        No backend appointment was created. Send the WhatsApp message to notify the clinic.
                      </p>
                    </>
                  ) : null}

                  {status.type === 'error' ? (
                    <div className="form-status__actions">
                      <a
                        className="btn btn--gold"
                        href={`tel:${clinic.phoneHref}`}
                      >
                        <Phone size={14} aria-hidden="true" />
                        Call the clinic
                      </a>
                      <a
                        className="btn btn--outline-dark"
                        href={whatsappUrl()}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
