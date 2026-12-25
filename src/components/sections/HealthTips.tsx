import { healthTips } from '../../data/doctorData';

export const HealthTips: React.FC = () => (
  <section id="health-tips" className="section health-tips-section">
    <div className="container">
      <div className="section-header">
        <span className="section-eyebrow">إرشادات عامة</span>
        <h2>نصائح صحية للتوعية</h2>
        <p>
          إرشادات عامة للاستعداد للمتابعة والعناية بالصحة. لا تغني عن استشارة
          الطبيب، وقد تختلف الإرشادات المناسبة حسب كل حالة.
        </p>
      </div>
      <div className="health-tips-grid">
        {healthTips.map((tip, index) => (
          <article className="health-tip-card" key={tip.id}>
            <span className="health-tip-number">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{tip.title}</h3>
              <p>{tip.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
