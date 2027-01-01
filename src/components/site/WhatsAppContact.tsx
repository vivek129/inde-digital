import { studioWhatsAppHref } from '../../contact-links';

export function WhatsAppContact() {
  return (
    <a
      className="inde-whatsapp-contact"
      href={studioWhatsAppHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact INDE Digital on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.3a8.5 8.5 0 1 1 15.6-4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 7.4c.3-.1.6 0 .8.4l1 2c.1.3 0 .5-.2.8l-.7.8c.7 1.4 1.8 2.5 3.4 3.1l.8-1c.2-.3.5-.4.8-.2l2 .9c.4.2.5.4.4.8-.2 1.1-1 1.8-2.1 1.8-2.8-.1-7.5-3.5-8-7-.2-1.2.5-2.1 1.8-2.4Z" fill="currentColor" />
      </svg>
    </a>
  );
}
