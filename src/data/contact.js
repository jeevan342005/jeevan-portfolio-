// Centralized Contact configuration (Phase 4).
// Replace empty values with your real email, social URLs, or WhatsApp number when ready.
export const contactMeta = {
  eyebrow: "LET'S CONNECT",
  title: 'CONTACT',
  subtitle:
    'Looking to build intelligent software, full-stack products, or AI-driven systems? Reach out directly or send a message below.',
  availability: {
    label: 'OPEN TO WORK',
    detail: 'Available for AIML, Full-Stack & AI Engineering opportunities',
  },
};

export const contactDetails = {
  email: {
    label: 'EMAIL',
    value: 'jeevankpalya2005@gmail.com',
    placeholder: 'Email Placeholder — Add in src/data/contact.js',
  },
  linkedin: {
    label: 'LINKEDIN',
    url: 'https://www.linkedin.com/in/jeevan-k-r-343285331/',
    handle: 'linkedin.com/in/jeevan-k-r-343285331',
  },
  github: {
    label: 'GITHUB',
    url: 'https://github.com/jeevan342005',
    handle: 'github.com/jeevan342005',
  },
  whatsapp: {
    label: 'WHATSAPP',
    number: '+91 9019427754',
    displayNumber: '+91 9019427754',
  },
};

export const contactFormConfig = {
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '',
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '',
  },
};
