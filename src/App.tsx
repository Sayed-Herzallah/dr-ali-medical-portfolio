import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Conditions } from './components/sections/Conditions';
import { Qualifications } from './components/sections/Qualifications';
import { Articles } from './components/sections/Articles';
import { HealthTips } from './components/sections/HealthTips';
import { Faq } from './components/sections/Faq';
import { SectionReveal } from './components/ui/SectionReveal';
import { doctorData } from './data/doctorData';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './components/ui/WhatsAppIcon';

export const ContactInfo: React.FC = () => {
  return (
    <section id="contact" className="section contact-section" style={{ background: '#F7F9FB' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">تواصل معنا</span>
          <h2>احجز موعدك الآن</h2>
          <p>
            للاستفسار أو حجز موعد استشارة، يمكنك التواصل معنا عبر وسائل
            التواصل المباشرة أدناه.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <span className="contact-icon"><Phone size={19} /></span>
            <div className="contact-card-content">
              <h3>اتصال هاتفي</h3>
              <a href={`tel:${doctorData.phone}`} className="contact-link">
                {doctorData.phone.replace(/^\+20/, '0')}
              </a>
            </div>
          </div>
          <div className="contact-card">
            <span className="contact-icon"><WhatsAppIcon /></span>
            <div className="contact-card-content">
              <h3>واتساب</h3>
              <a
                href={`https://wa.me/${doctorData.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                {doctorData.whatsapp.replace(/^\+20/, '0')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

function App() {
  return (
    <div className="site">
      <Navbar />
      <SectionReveal><Hero /></SectionReveal>
      <SectionReveal delay={70}><About /></SectionReveal>
      <SectionReveal delay={90}><Services /></SectionReveal>
      <SectionReveal delay={90}><Conditions /></SectionReveal>
      <SectionReveal delay={90}><Qualifications /></SectionReveal>
      <SectionReveal delay={90}><Articles /></SectionReveal>
      <SectionReveal delay={90}><HealthTips /></SectionReveal>
      <SectionReveal delay={90}><Faq /></SectionReveal>
      <SectionReveal delay={70}><ContactInfo /></SectionReveal>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
