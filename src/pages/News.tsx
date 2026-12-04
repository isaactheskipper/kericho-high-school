import OptimizedImage from '../components/OptimizedImage';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import IllustrativeNote from '../components/IllustrativeNote';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { ARTICLES } from '../data/site';

export default function News() {
  const [feature, ...rest] = ARTICLES;
  return (
    <>
      <Seo
        title="News & Noticeboard — Kericho High School"
        description="Dated, sourced stories and notices from Kericho High School — academic results, identity and school life."
      />
      <PageIntro
        eyebrow="Noticeboard / Stories"
        title={<>The <em>record.</em></>}
        lede="A small, honest archive: every item is dated and linked to the source it came from."
        index="03"
        tone="cream"
      />
      <section className="section section--cream">
        <div className="container">
          <Reveal>
            <Link to={`/news/${feature.slug}`} className="news-feature-wide">
              <div className="news-feature-wide__img">
                <OptimizedImage src={feature.image} alt={feature.title} loading="lazy" />
              </div>
              <div>
                <span className="side-label">{feature.kicker} · {feature.date}</span>
                <h2>{feature.title}</h2>
                <p>{feature.excerpt}</p>
                <span className="text-link" style={{ marginTop: '1.5rem' }}>Read story →</span>
              </div>
            </Link>
          </Reveal>
          <div className="news-grid">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <Link to={`/news/${a.slug}`} className="article-card">
                  <div className="article-card__media">
                    <OptimizedImage src={a.image} alt={a.title} loading="lazy" />
                  </div>
                  <div className="article-card__meta"><span>{a.kicker}</span><span>{a.date}</span></div>
                  <h3 className="article-card__title">{a.title}</h3>
                  <p className="article-card__excerpt">{a.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <IllustrativeNote />
          <Reveal>
            <div className="notice" style={{ marginTop: '2rem' }}>
              <span className="eyebrow">Editorial note</span>
              <p>
                This noticeboard is built from published, dated sources rather than a live school
                feed. No current news articles, announcements or deadlines have been invented. For
                the latest information, contact the school office or follow the verified X account,
                @KerichoHigh. See <Link to="/events">events and the school calendar</Link> for
                recurring activities.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand
        title={<>Have news?<br /><em>Get in touch.</em></>}
        note="The school welcomes enquiries during office hours."
        to="/contact"
        label="Contact"
      />
    </>
  );
}
