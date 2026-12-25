import React from 'react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { doctorData } from '../../data/doctorData';

export const FloatingWhatsApp: React.FC = () => {
  const waNumber = doctorData.whatsapp.replace(/\D/g, '');
  return (
    <div className="relative inline-block floating-whatsapp-wrap">
      <a
        href={`https://wa.me/${waNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="تواصل عبر واتساب"
      >
        <WhatsAppIcon />
      </a>
      <span className="floating-whatsapp-label">تواصل عبر واتساب</span>
    </div>
  );
};