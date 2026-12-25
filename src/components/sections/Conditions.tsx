import { conditions } from '../../data/doctorData';

export const Conditions: React.FC = () => (
  <section id="conditions" className="section">
    <div className="container">
      <div className="section-header">
        <span className="section-eyebrow">معلومات صحية</span>
        <h2>حالات صحية مرتبطة بالتخصصات</h2>
        <p>معلومات تثقيفية عامة عن الحالات المرتبطة بالمجالات الطبية المذكورة، ولا تغني عن استشارة الطبيب.</p>
      </div>
      <div className="conditions-grid">
        {conditions.map((condition) => (
          <div key={condition.id} className="condition-card">
            <span className="category">{condition.category}</span>
            <h3>{condition.name}</h3>
            <p>{condition.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
