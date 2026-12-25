import { medicalFields } from '../../data/doctorData';

export const Services: React.FC = () => (
  <section id="services" className="section" style={{ background: '#F7F9FB' }}>
    <div className="container">
      <div className="section-header">
        <span className="section-eyebrow">المجالات الطبية</span>
        <h2>التخصصات الطبية</h2>
        <p>المجالات الطبية المذكورة في بيانات الطبيب.</p>
      </div>
      <div className="services-grid">
        {medicalFields.map((field) => (
          <div key={field} className="service-card">
            <h4>{field}</h4>
          </div>
        ))}
      </div>
    </div>
  </section>
);
