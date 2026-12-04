import OptimizedImage from '../components/OptimizedImage';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import IllustrativeNote from '../components/IllustrativeNote';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { ARTICLES } from '../data/site';

export default function Article() {
  const { slug } = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <>
        <Seo title="Story not found — Kericho High School" description="The requested story could not be found." />
        <section className="notfound">
          <div>
            <h1>404</h1>
            <p style={{ marginTop: '1.5rem' }}>That story isn’t in the archive.</p>
            <Link to="/news" className="btn" style={{ marginTop: '2rem' }}>
              Back to news <ArrowLeft aria-hidden="true" />
            </Link>
          </div>
        </section>
      </>
    );
  }

  const next = ARTICLES[(ARTICLES.findIndex((a) => a.slug === slug) + 1) % ARTICLES.length];

  return (
    <>
      <Seo title={`${article.title} — Kericho High School`} description={article.excerpt} />
      <article>
        <header className="article-header">
          <div className="container">
            <Link to="/news" className="eyebrow">← Back to noticeboard</Link>
            <h1>{article.title}</h1>
            <div className="article-header__meta">
              <span>{article.kicker}</span>
              <span>{article.date}</span>
              <span>Source: {article.source}</span>
            </div>
          </div>
          <div className="article-hero-img">
            <OptimizedImage src={article.image} alt={article.title} loading="eager" />
          </div>
        </header>
        <div className="article-body">
          <IllustrativeNote />
          <Reveal>
            <p style={{ fontSize: '1.35rem', lineHeight: 1.5, fontWeight: 600 }}>{article.excerpt}</p>
          </Reveal>
          {article.body.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}><p>{p}</p></Reveal>
          ))}
          <div className="source-box">
            <strong>Published source</strong>
            <p>
              {article.source} — <a href={article.sourceUrl} target="_blank" rel="noreferrer noopener" className="text-link">
                Read the original <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </article>
      <section className="section section--cream" style={{ paddingBlock: '0 5rem' }}>
        <div className="container">
          <span className="side-label">Next story</span>
          <Link to={`/news/${next.slug}`} className="article-card" style={{ marginTop: '1rem' }}>
            <h3 className="article-card__title">{next.title}</h3>
          </Link>
        </div>
      </section>
      <CtaBand
        title={<>Stay<br /><em>connected.</em></>}
        note="Questions about school life or academics? Contact the office."
        to="/contact"
        label="Contact us"
      />
    </>
  );
}
