import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { doctorData } from '../../data/doctorData';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-section">
            <div className="footer-brand">
              <span>د. علي محمد علي</span>
            </div>
            <p className="footer-desc">
              خريج جامعة الأزهر الشريف – دمياط، وحاصل على درجة الماجستير.
            </p>
            <div className="footer-social">
              <a href={`https://wa.me/${doctorData.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="واتساب">
                <WhatsAppIcon />
              </a>
              <a href={`tel:${doctorData.phone}`} aria-label="هاتف">
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div className="footer-links-column">
            <p className="footer-title">روابط سريعة</p>
            <ul className="footer-links">
              <li><a href="#hero">الرئيسية</a></li>
              <li><a href="#about">نبذة عني</a></li>
              <li><a href="#services">التخصصات الطبية</a></li>
              <li><a href="#conditions">الحالات الصحية</a></li>
              <li><a href="#qualifications">المؤهلات</a></li>
              <li><a href="#articles">التوعية الطبية</a></li>
              <li><a href="#health-tips">نصائح صحية</a></li>
              <li><a href="#faq">الأسئلة الشائعة</a></li>
              <li><a href="#contact">التواصل</a></li>
            </ul>
          </div>

          <div className="footer-contact-column">
            <p className="footer-title">التواصل</p>
            <div className="footer-contact-item">
              <Phone size={18} />
              <a href={`tel:${doctorData.phone}`}>
                {doctorData.phone.replace(/^\+20/, '0')}
              </a>
            </div>
            <div className="footer-contact-item">
              <WhatsAppIcon />
              <a
                href={`https://wa.me/${doctorData.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {doctorData.whatsapp.replace(/^\+20/, '0')}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sayed Herzallah</span>
        </div>
      </div>
    </footer>
  );
};