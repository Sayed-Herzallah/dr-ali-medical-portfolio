import { doctorData } from '../../data/doctorData';

export const About: React.FC = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">عن الطبيب</span>
          <h2>نبذة عن د. علي محمد علي</h2>
          <p>{doctorData.shortBio}</p>
        </div>
        <div className="about-grid">
          <div className="about-content">
            <h3>المجالات الطبية</h3>
            <p>
              تشمل المجالات المذكورة في بيانات الطبيب الباطنة العامة، والغدد
              الصماء وأمراض السكر، والجهاز الهضمي، وأمراض الكلى، وأمراض الدم.
              وتجد أدناه معلومات تثقيفية عامة مرتبطة بهذه المجالات.
            </p>
          </div>
          <div className="about-visual">
            {doctorData.specialty.split('، ').map((field) => (
              <div className="about-stat-card" key={field}>
                <h4>{field}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};