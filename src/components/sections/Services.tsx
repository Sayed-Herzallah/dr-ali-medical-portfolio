/**
 * بطاقات التخصصات تربط بصفحات التخصصات الثابتة المولدة وقت البناء.
 * البيانات الكاملة للصفحات في src/data/specialtyPages.ts — هنا نسخة خفيفة
 * للبطاقات فقط حتى لا يدخل محتوى الصفحات كله في حزمة JavaScript.
 */
const specialtyCards = [
  { slug: 'internal-medicine', title: 'أمراض الباطنة العامة', conditions: 'ارتفاع ضغط الدم، مرض السكري، الأمراض المزمنة المتعددة، اضطرابات الغدة الدرقية، فقر الدم' },
  { slug: 'diabetes-endocrinology', title: 'الغدد الصماء وأمراض السكر', conditions: 'مرض السكري، اضطرابات الغدة الدرقية، اضطرابات الهرمونات، مقاومة الإنسولين' },
  { slug: 'hypertension', title: 'ارتفاع ضغط الدم', conditions: 'ارتفاع ضغط الدم الأساسي، ضغط الدم مع السكري، ضغط الدم مع أمراض الكلى' },
  { slug: 'thyroid', title: 'اضطرابات الغدة الدرقية', conditions: 'خمول الغدة الدرقية، نشاط الغدة الدرقية، تضخم الغدة الدرقية، عقد الغدة الدرقية' },
  { slug: 'gastroenterology', title: 'أمراض الجهاز الهضمي', conditions: 'ارتجاع المريء، قرحة المعدة، اضطرابات الجهاز الهضمي، ألم البطن المتكرر' },
  { slug: 'nephrology', title: 'أمراض الكلى', conditions: 'أمراض الكلى المزمنة، حصوات الكلى، اضطراب وظائف الكلى، زلال البول' },
  { slug: 'hematology', title: 'أمراض الدم', conditions: 'فقر الدم (الأنيميا)، اضطرابات تخثر الدم، نقص الحديد، اضطراب صورة الدم' },
];

export const Services: React.FC = () => (
  <section id="services" className="section" style={{ background: '#F7F9FB' }}>
    <div className="container">
      <div className="section-header">
        <span className="section-eyebrow">المجالات الطبية</span>
        <h2>التخصصات الطبية</h2>
        <p>المجالات الطبية المذكورة في بيانات الطبيب، ولكل تخصص صفحة بمعلومات تفصيلية.</p>
      </div>
      <div className="services-grid">
        {specialtyCards.map((card) => (
          <a key={card.slug} className="service-card" href={`/${card.slug}`}>
            <h3>{card.title}</h3>
            <p>{card.conditions}</p>
            <span className="service-card-link">اعرف المزيد ←</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);
