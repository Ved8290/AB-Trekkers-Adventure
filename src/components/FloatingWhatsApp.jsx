import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/business';

export default function FloatingWhatsApp() {
  const href = buildWhatsAppLink('Hello AB Trekkers & Adventure Services, I would like to enquire about upcoming treks.');
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat on WhatsApp with AB Trekkers"
    >
      <MessageCircle size={20} />
      <span>WhatsApp Enquiry</span>
    </a>
  );
}
