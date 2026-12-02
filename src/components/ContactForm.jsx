import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactFormConfig } from '../data/contact';
import Magnetic from './Magnetic';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getConfiguredProvider() {
  if (contactFormConfig.formspreeEndpoint) return 'formspree';
  const { serviceId, templateId, publicKey } = contactFormConfig.emailjs;
  if (serviceId && templateId && publicKey) return 'emailjs';
  return null;
}

/**
 * Accessible glassmorphism contact form supporting Formspree or EmailJS via env variables.
 */
export default function ContactForm() {
  const reduceMotion = useReducedMotion();
  const provider = getConfiguredProvider();

  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const validate = (formValues) => {
    const nextErrors = {};
    if (!formValues.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formValues.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formValues.message.trim()) {
      nextErrors.message = 'Please describe your project scope or message.';
    } else if (formValues.message.trim().length < 10) {
      nextErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending.');
      return;
    }

    if (!provider) {
      setStatus('error');
      setFeedback(
        'Message could not be sent: no Formspree or EmailJS endpoint is configured. Set VITE_FORMSPREE_ENDPOINT or EmailJS keys in .env.',
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      };

      let response;
      if (provider === 'formspree') {
        response = await fetch(contactFormConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
      } else {
        const { serviceId, templateId, publicKey } = contactFormConfig.emailjs;
        response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              from_name: payload.name,
              from_email: payload.email,
              message: payload.message,
            },
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setValues({ name: '', email: '', message: '' });
      setErrors({});
      setStatus('success');
      setFeedback('Message delivered successfully. I will get back to you soon.');
    } catch {
      setStatus('error');
      setFeedback('Unable to send message right now. Please try again or use a direct contact card.');
    }
  };

  return (
    <motion.form
      className="contact-form-card"
      onSubmit={handleSubmit}
      noValidate
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="contact-form-topline" aria-hidden="true" />

      <div className="contact-form-head">
        <div>
          <span className="about-card-tag">DIRECT BRIEF // 02</span>
          <h3 className="contact-form-title">Send a Project Inquiry</h3>
        </div>
        <span className={provider ? 'config-pill is-ready' : 'config-pill'}>
          {provider ? `CONNECTED: ${provider.toUpperCase()}` : 'ENDPOINT PENDING (.ENV)'}
        </span>
      </div>

      <div className="contact-form-fields">
        <div className="form-field">
          <label htmlFor="contact-name" className="form-label">
            Your Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jeevan / Client Name"
            value={values.name}
            onChange={handleChange('name')}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={errors.name ? 'form-input is-invalid' : 'form-input'}
          />
          {errors.name && (
            <span id="contact-name-error" className="form-field-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-label">
            Your Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            value={values.email}
            onChange={handleChange('email')}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={errors.email ? 'form-input is-invalid' : 'form-input'}
          />
          {errors.email && (
            <span id="contact-email-error" className="form-field-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-message" className="form-label">
            Message &amp; Project Scope <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Tell me about your idea, timeline and what you need built..."
            value={values.message}
            onChange={handleChange('message')}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={errors.message ? 'form-input form-textarea is-invalid' : 'form-input form-textarea'}
          />
          {errors.message && (
            <span id="contact-message-error" className="form-field-error" role="alert">
              {errors.message}
            </span>
          )}
        </div>
      </div>

      {feedback && (
        <div
          className={status === 'success' ? 'form-status-banner is-success' : 'form-status-banner is-error'}
          role={status === 'success' ? 'status' : 'alert'}
          aria-live="polite"
        >
          {status === 'success' ? (
            <CheckCircle2 size={16} aria-hidden="true" />
          ) : (
            <AlertCircle size={16} aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <div className="contact-form-footer">
        <Magnetic className="magnetic-full">
          <button
            type="submit"
            className="button button-glass contact-submit-btn"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? (
              <>
                <Loader2 size={15} className="spin-icon" aria-hidden="true" />
                <span>SENDING...</span>
              </>
            ) : (
              <>
                <span>SEND MESSAGE</span>
                <Send size={14} aria-hidden="true" />
              </>
            )}
          </button>
        </Magnetic>
      </div>
    </motion.form>
  );
}
