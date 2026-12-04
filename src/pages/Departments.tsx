import OptimizedImage from '../components/OptimizedImage';
import CtaBand from '../components/CtaBand';
import IllustrativeNote from '../components/IllustrativeNote';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { DEPARTMENTS } from '../data/site';

export default function Departments() {
  return (
    <>
      <Seo
        title="Departments — Kericho High School"
        description="The five academic departments published by Kericho High School: Mathematics, Sciences, Humanities, Languages, and Technical & Applied subjects."
      />
      <PageIntro
        eyebrow="Academics / Departments"
        title={<>The <em>fields.</em></>}
        lede="Five groupings shape learning at Kericho High. Explore each one as the school describes it."
        index="05"
        tone="green"
      />
      <section className="section section--cream">
        <div className="container">
          {DEPARTMENTS.map((d, i) => (
            <Reveal className="dept-row" key={d.name} delay={i * 0.05}>
              <span className="dept-row__n">{d.n}</span>
              <div>
                <h2>{d.name}</h2>
                <p>{d.blurb}</p>
              </div>
              <div className="dept-row__img">
                <OptimizedImage src={d.image} alt={`Editorial photograph representing ${d.name}`} loading="lazy" />
              </div>
            </Reveal>
          ))}
          <IllustrativeNote />
          <p style={{ marginTop: '1rem', fontSize: '0.8125rem', opacity: 0.65, maxWidth: '72ch' }}>
            Department names and descriptions are reproduced from the official school website.
          </p>
        </div>
      </section>
      <CtaBand
        title={<>Find your<br /><em>field.</em></>}
        note="Speak to the school about current subjects and combinations."
        to="/contact"
        label="Ask a question"
      />
    </>
  );
}
