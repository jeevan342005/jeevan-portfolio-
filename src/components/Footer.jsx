import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contactDetails } from '../data/contact';
import { navigation, site } from '../data/site';

function FooterSocialItem({ href, label, icon: Icon, external = false }) {
  if (href) {
    return (
      <a
        className="footer-social-link"
        href={href}
        aria-label={label}
        title={label}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        <Icon size={16} aria-hidden="true" />
      </a>
    );
  }

  return (
    <span
      className="footer-social-link is-pending"
      aria-label={`${label} (link pending)`}
      aria-disabled="true"
      title={`${label} — configure in src/data/contact.js`}
    >
      <Icon size={16} aria-hidden="true" />
    </span>
  );
}

/**
 * Minimal glassmorphism footer with brand logo, navigation links, social icons, and copyright.
 */
export default function Footer() {
  const emailValue = contactDetails.email.value.trim();
  const githubUrl = contactDetails.github.url.trim();
  const linkedinUrl = contactDetails.linkedin.url.trim();
  const whatsappDigits = contactDetails.whatsapp.number.replace(/\D/g, '');

  return (
    <footer className="site-footer section-shell">
      <div className="footer-shell">
        <div className="footer-top">
          <a className="brand-mark footer-brand" href="#home" aria-label={`${site.name}, back to top`}>
            <span>{site.name.slice(0, 1)}</span>
            {site.name.slice(1)}
            <i>.</i>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className="footer-nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials" aria-label="Social links">
            <FooterSocialItem href={githubUrl} label="GitHub" icon={Github} external />
            <FooterSocialItem href={linkedinUrl} label="LinkedIn" icon={Linkedin} external />
            <FooterSocialItem
              href={emailValue ? `mailto:${emailValue}` : ''}
              label="Email"
              icon={Mail}
            />
            {whatsappDigits && (
              <FooterSocialItem
                href={`https://wa.me/${whatsappDigits}`}
                label="WhatsApp"
                icon={MessageCircle}
                external
              />
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 {site.displayName}. All rights reserved.</p>
          <span className="footer-role-tag">{site.eyebrow}</span>
        </div>
      </div>
    </footer>
  );
}
