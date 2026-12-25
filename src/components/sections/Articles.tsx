import { articles } from '../../data/doctorData';

export const Articles: React.FC = () => (
  <section id="articles" className="section" style={{ background: '#FFFFFF' }}>
    <div className="container">
      <div className="section-header">
        <span className="section-eyebrow">معلومات طبية</span>
        <h2>موضوعات للتوعية الطبية</h2>
        <p>
          عناوين توعوية عامة مستمدة من المجالات الطبية المذكورة، ولا تغني عن
          استشارة الطبيب.
        </p>
      </div>
      <div className="articles-grid">
        {articles.map((article) => (
          <div key={article.id} className="article-card">
            <h4>{article.title}</h4>
            <p>{article.excerpt}</p>
            <div className="article-meta">
              <span>{article.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
