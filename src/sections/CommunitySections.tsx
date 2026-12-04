import OptimizedImage from '../components/OptimizedImage';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import IllustrativeNote from '../components/IllustrativeNote';
import Reveal from '../components/Reveal';
import { ARTICLES, CLUBS } from '../data/site';

export function Life() {
  return (
    <section className="section life" aria-labelledby="life-title">
      <div className="container">
        <Reveal>
          <span className="eyebrow">05 / Student life</span>
          <h2 className="life__title" id="life-title">
            Life <em>together.</em>
          </h2>
        </Reveal>
        <div className="life__collage">
          <figure className="life__cell life__cell--a">
            <OptimizedImage src="images/assembly.jpg" alt="Editorial photograph of a school assembly" loading="lazy" />
            <figcaption>Assembly</figcaption>
          </figure>
          <figure className="life__cell life__cell--b">
            <OptimizedImage src="images/students-laughing.jpg" alt="Editorial photograph of students in uniforms laughing" loading="lazy" />
            <figcaption>Brotherhood</figcaption>
          </figure>
          <figure className="life__cell life__cell--c">
            <OptimizedImage src="images/classroom-smiling.jpg" alt="Editorial photograph of students in a classroom" loading="lazy" />
            <figcaption>In class</figcaption>
          </figure>
          <figure className="life__cell life__cell--d">
            <OptimizedImage src="images/school-community.jpg" alt="Editorial photograph of a group of students outdoors" loading="lazy" />
            <figcaption>Community</figcaption>
          </figure>
          <figure className="life__cell life__cell--e">
            <OptimizedImage src="images/exam-hall.jpg" alt="Editorial photograph of students in an exam hall" loading="lazy" />
            <figcaption>Focus</figcaption>
          </figure>
          <figure className="life__cell life__cell--f">
            <OptimizedImage src="images/classroom-lecture.jpg" alt="Editorial photograph of a classroom lecture" loading="lazy" />
            <figcaption>Learning</figcaption>
          </figure>
          <span className="life__overlay" aria-hidden="true">Brotherhood</span>
        </div>
        <div className="life__foot">
          <Reveal>
            <IllustrativeNote tone="dark" />
            <span className="eyebrow" style={{ marginTop: '1.5rem' }}>Clubs &amp; societies</span>
            <div className="life__clubs" style={{ marginTop: '1.25rem' }}>
              {CLUBS.map((club) => (
                <span key={club.name}>{club.name}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/student-life" className="btn btn--ghost">
              Inside school life <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Sports() {
  return (
    <section className="sports" aria-labelledby="sports-title">
      <div className="sports__bg" aria-hidden="true">
        <OptimizedImage src="images/athletics-start.jpg" alt="" loading="lazy" />
      </div>
      <div className="container sports__inner">
        <Reveal>
          <span className="eyebrow">06 / Sport</span>
          <h2 className="sports__title" id="sports-title">
            Green<br /><span>Bisons.</span>
          </h2>
        </Reveal>
        <div className="sports__grid">
          <Reveal delay={0.1}>
            <p className="sports__blurb">A school that moves together.</p>
          </Reveal>
          <Reveal delay={0.16}>
            <ul className="sports__list">
              <li>
                <b>01</b>
                <span><strong>Athletics.</strong> An official department. Boys compete at inter-school, district, state and national level.</span>
              </li>
              <li>
                <b>02</b>
                <span><strong>Games.</strong> Students are free to choose the sport they want to take up.</span>
              </li>
              <li>
                <b>03</b>
                <span><strong>Green Bisons.</strong> The nickname recorded for the school in public directories. The school’s own site verifies athletics and games.</span>
              </li>
            </ul>
          </Reveal>
        </div>
        <div className="sports__foot">
          <IllustrativeNote tone="dark" />
          <p style={{ fontSize: '0.75rem', opacity: 0.6, maxWidth: '62ch' }}>
            Named patrons and competition levels are published on the official school website. No
            specific championship results are claimed here.
          </p>
          <Link to="/sports" className="text-link">
            More on sport <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section className="section achievements" aria-labelledby="achievements-title">
      <div className="container">
        <div className="achievements__head">
          <Reveal>
            <span className="eyebrow">07 / Evidence</span>
            <h2 className="achievements__title" id="achievements-title">
              The work <em>speaks.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ maxWidth: '36ch', lineHeight: 1.6 }}>
              Real, dated figures from published sources — never invented numbers, rankings or
              trophies.
            </p>
          </Reveal>
        </div>
        <div className="stat-grid">
          <Reveal className="stat stat--a">
            <div className="stat__value">77.74%</div>
            <p className="stat__label">of 2023 candidates attained C+ and above — university direct entry</p>
            <p className="stat__source">Teacher.co.ke, KCSE 2023 analysis, 7 January 2024</p>
          </Reveal>
          <Reveal className="stat stat--b" delay={0.06}>
            <div className="stat__value">328</div>
            <p className="stat__label">candidates sat the 2023 KCSE examinations</p>
            <p className="stat__source">Teacher.co.ke, 2023</p>
          </Reveal>
          <Reveal className="stat stat--c" delay={0.12}>
            <div className="stat__value">7.1</div>
            <p className="stat__label">2023 KCSE mean score in a provisional county table</p>
            <p className="stat__source">Education News, 8 January 2024</p>
          </Reveal>
          <Reveal className="stat stat--d" delay={0.18}>
            <div className="stat__value">8.0</div>
            <p className="stat__label">2020 KCSE mean — eighth among Kericho County schools</p>
            <p className="stat__source">Teacher.co.ke county results list, 2022</p>
          </Reveal>
          <Reveal className="stat stat--e" delay={0.24}>
            <div className="stat__value">6.78</div>
            <p className="stat__label">2019 KCSE mean score, reported among the best in the county</p>
            <p className="stat__source">Teacher.co.ke, June 2020</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function News() {
  const [feature, ...rest] = ARTICLES;
  return (
    <section className="section news" aria-labelledby="news-title">
      <div className="container">
        <div className="news__head">
          <Reveal>
            <span className="eyebrow">08 / Noticeboard</span>
            <h2 className="news__title" id="news-title">
              What’s <em>happening.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/news" className="btn btn--green">
              All stories <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="news__grid">
          <Reveal>
            <Link to={`/news/${feature.slug}`} className="news__feature">
              <div className="news__feature-media">
                <OptimizedImage src={feature.image} alt={feature.title} loading="lazy" />
              </div>
              <article className="article-card">
                <div className="article-card__meta">
                  <span>{feature.kicker}</span><span>{feature.date}</span><span>{feature.source}</span>
                </div>
                <h3 className="article-card__title">{feature.title}</h3>
                <p className="article-card__excerpt">{feature.excerpt}</p>
              </article>
            </Link>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="news__list">
              {rest.map((article) => (
                <Link key={article.slug} to={`/news/${article.slug}`} className="article-card">
                  <div className="article-card__meta">
                    <span>{article.kicker}</span><span>{article.date}</span>
                  </div>
                  <h3 className="article-card__title">{article.title}</h3>
                  <p className="article-card__excerpt">{article.excerpt}</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
        <IllustrativeNote />
        <p className="news__disclosure">
          These are dated items from the research sources documented in RESEARCH.md, not a live
          news feed. The school does not currently publish a retrievable archive of recent news.
        </p>
      </div>
    </section>
  );
}
