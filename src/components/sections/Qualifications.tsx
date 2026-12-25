import React from 'react';
import { qualifications } from '../../data/doctorData';
import { GraduationCap } from 'lucide-react';

export const Qualifications: React.FC = () => {
  return (
    <section id="qualifications" className="section" style={{ background: '#FFFFFF' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">المؤهلات العلمية</span>
          <h2>الشهادات والمؤهلات</h2>
          <p>التخرج ودرجة الماجستير.</p>
        </div>
        <div className="qualifications-grid">
          {qualifications.map((qual) => (
            <div key={qual.id} className="qualification-card">
              <GraduationCap size={20} className="text-medical-teal mb-3" />
              <h3>{qual.degree}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};