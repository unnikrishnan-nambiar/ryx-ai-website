// Site-wide, easy-to-edit config: contact details, links and nav.

const phone = '+918639657480';
const whatsappText = encodeURIComponent("Hi RYX AI, I'd like to talk about AI for my business.");

export const site = {
  name: 'RYX AI',
  domain: 'ryxai.in',
  tagline: 'AI that works for your business.',
  email: 'hello@ryxai.in',
  phone,
  // Phone numbers are linked but not printed on the site, so the site
  // doesn't read as tied to one country (2026-12-10).
  // The RYX AI voice assistant line from the sales deck — callers talk to
  // the AI agent itself, so it doubles as a live demo.
  aiAssistantPhone: '+918031339977',
  whatsappUrl: `https://wa.me/${phone.replace('+', '')}?text=${whatsappText}`,
  linkedinUrl: 'https://linkedin.com/company/ryxai',
  instagramUrl: 'https://www.instagram.com/ryxai.in/',
  legalName: 'Tigrid Technologies Private Limited',
  // Google Apps Script Web App that appends each enquiry to the leads Sheet
  // (scripts/signup-apps-script.gs). Set to '' to fall back to email only.
  signupFormUrl:
    'https://script.google.com/macros/s/AKfycbygTiqKLRBrFnv34I4yjSZU18nD9pxrTAIQkA5NdaE5L2c2r9m3ciONEWRxTIKIGP4jCg/exec',
};

export const nav = [
  { label: 'Services', href: '/services' },
  { label: 'Use cases', href: '/solutions' },
  { label: 'Ferry', href: '/ferry' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/** Prefilled mailto link. */
export function mailto(subject: string, body = '') {
  const params = new URLSearchParams({ subject, body });
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${site.email}?${params.toString().replace(/\+/g, '%20')}`;
}
