import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contactDetails, contactMeta } from '../data/contact';
import ContactForm from './ContactForm';
import SectionHeader from './SectionHeader';

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

/**
 * Contact section featuring Open to Work badge, configurable contact cards, clipboard copy, and inquiry form.
 */
export default function ContactSection() {
  const reduceMotion = useReducedMotion();
  const [copiedId, setCopiedId] = useState('');
  const copyTimerRef = useRef(null);

  useEffect(() => () => {
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
  }, []);

  const handleCopy = async (id, value) => {
    if (!value) return;
    try {
      await copyText(value);
      setCopiedId(id);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedId(''), 2200);
    } catch {
      setCopiedId('');
    }
  };

  const emailValue = contactDetails.email.value.trim();
  const linkedinUrl = contactDetails.linkedin.url.trim();
  const githubUrl = contactDetails.github.url.trim();
  const whatsappNumber = contactDetails.whatsapp.number.trim();
  const whatsappDigits = whatsappNumber.replace(/\D/g, '');

  return (
    <section id="contact" className="contact-section section-shell">
      <div className="contact-ambient-glow" aria-hidden="true" />

      <SectionHeader
        eyebrow={contactMeta.eyebrow}
        title={contactMeta.title}
        accent="."
        subtitle={contactMeta.subtitle}
      />

      <motion.div
        className="open-to-work-bar"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="open-work-pill">
          <span className="status-dot-green" aria-hidden="true" />
          {contactMeta.availability.label}
        </span>
        <span className="open-work-detail">{contactMeta.availability.detail}</span>
      </motion.div>

      <div className="contact-layout">
        <div className="contact-cards-column">
          {/* Email Card */}
          <motion.article
            className="contact-card"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-card-head">
              <span className="contact-card-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <span className="contact-card-label">{contactDetails.email.label}</span>
            </div>

            <p className={emailValue ? 'contact-card-value' : 'contact-card-placeholder'}>
              {emailValue || contactDetails.email.placeholder}
            </p>

            <div className="contact-card-actions">
              {emailValue ? (
                <a className="contact-action-link" href={`mailto:${emailValue}`}>
                  <span>SEND EMAIL</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="contact-action-pending" aria-disabled="true">
                  MAILTO — PENDING
                </span>
              )}

              <button
                type="button"
                className="contact-copy-btn"
                onClick={() => handleCopy('email', emailValue)}
                disabled={!emailValue}
                aria-label={emailValue ? 'Copy email address' : 'Email copy unavailable until email is configured'}
              >
                {copiedId === 'email' ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>{emailValue ? 'COPY' : 'CONFIGURE FIRST'}</span>
                  </>
                )}
              </button>
            </div>
          </motion.article>

          {/* LinkedIn Card */}
          <motion.article
            className="contact-card"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-card-head">
              <span className="contact-card-icon" aria-hidden="true">
                <Linkedin size={18} />
              </span>
              <span className="contact-card-label">{contactDetails.linkedin.label}</span>
            </div>

            <p className={linkedinUrl ? 'contact-card-value' : 'contact-card-placeholder'}>
              {linkedinUrl ? contactDetails.linkedin.handle || linkedinUrl : contactDetails.linkedin.handle}
            </p>

            <div className="contact-card-actions">
              {linkedinUrl ? (
                <a
                  className="contact-action-link"
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>CONNECT ON LINKEDIN</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="contact-action-pending" aria-disabled="true">
                  PROFILE URL — PENDING
                </span>
              )}
            </div>
          </motion.article>

          {/* GitHub Card */}
          <motion.article
            className="contact-card"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-card-head">
              <span className="contact-card-icon" aria-hidden="true">
                <Github size={18} />
              </span>
              <span className="contact-card-label">{contactDetails.github.label}</span>
            </div>

            <p className={githubUrl ? 'contact-card-value' : 'contact-card-placeholder'}>
              {githubUrl ? contactDetails.github.handle || githubUrl : contactDetails.github.handle}
            </p>

            <div className="contact-card-actions">
              {githubUrl ? (
                <a
                  className="contact-action-link"
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>VIEW GITHUB</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="contact-action-pending" aria-disabled="true">
                  PROFILE URL — PENDING
                </span>
              )}
            </div>
          </motion.article>

          {/* WhatsApp Card — rendered ONLY when a phone number is configured */}
          {whatsappNumber && (
            <motion.article
              className="contact-card"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="contact-card-head">
                <span className="contact-card-icon" aria-hidden="true">
                  <MessageCircle size={18} />
                </span>
                <span className="contact-card-label">{contactDetails.whatsapp.label}</span>
              </div>

              <p className="contact-card-value">
                {contactDetails.whatsapp.displayNumber || whatsappNumber}
              </p>

              <div className="contact-card-actions">
                {whatsappDigits && (
                  <a
                    className="contact-action-link"
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>MESSAGE ON WHATSAPP</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy('phone', whatsappNumber)}
                  aria-label="Copy phone number"
                >
                  {copiedId === 'phone' ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </motion.article>
          )}
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
