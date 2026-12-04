import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { DEPARTMENTS } from '../data/site';

export default function Academics() {
  return (
    <>
      <Seo
        title="Academics — Kericho High School"
        description="Explore the five academic groupings published by Kericho High School: Mathematics, Sciences, Humanities, Languages and Technical & Applied subjects."
      />
      <PageIntro
        eyebrow="Learning / The curriculum"
        title={<>Built for<br /><em>life.</em></>}
        lede="A well-rounded education that nurtures intellectual curiosity, creativity, leadership and empowerment."
        index="05"
        tone="cream"
        image="images/classroom-lecture.jpg"
        imageNote
      />

      <section className="section section--cream">
        <div className="container">
          <Reveal>
            <span className="side-label">Curriculum overview</span>
            <h2 className="big-statement">Five fields.<br /><em>One purpose.</em></h2>
            <p className="lead" style={{ marginTop: '2rem' }}>
              The school organises learning across five groupings. Each is a doorway into the
              wider world, not an end in itself.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="pathway-grid" style={{ marginTop: '3rem' }}>
              {DEPARTMENTS.map((d) => (
                <article className="pathway" key={d.name}>
                  <span className="pathway__n">{d.n} /</span>
                  <div>
                    <h3>{d.name}</h3>
                    <p>{d.blurb}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="subject-note">
              Kericho High operates under Kenya’s Competency-Based Curriculum. Public directories
              describe the school as a C2 senior school with STEM, Social Sciences and Arts &amp;
              Sports Science pathways; confirm the current subject combinations with the school
              before making an application.
            </p>
          </Reveal>
          <Link to="/departments" className="btn" style={{ marginTop: '2.5rem' }}>
            All departments <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section section--green">
        <div className="container two-col">
          <Reveal>
            <span className="eyebrow">Learning culture</span>
            <h2 className="display display--xl" style={{ marginTop: '1.5rem' }}>
              The work<br />is the point.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="prose" style={{ color: 'var(--on-green-muted)' }}>
              <p>
                Teachers are supported by heads of department and a Board of Management. The
                school employs teachers through the Teachers Service Commission and the Board of
                Management, with essential staff keeping the boarding environment running.
              </p>
              <p>
                Beyond the syllabus, journalism students publish regularly in the school blog, and
                clubs and societies extend learning into debate, drama, scouting and faith.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={<>Ask about<br /><em>subjects.</em></>}
        note="For the current subject list and combinations, contact the school directly."
        to="/contact"
        label="Contact us"
      />
    </>
  );
}
