import OptimizedImage from '../components/OptimizedImage';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import IllustrativeNote from '../components/IllustrativeNote';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';

const facts = [
  {
    n: '01',
    title: 'Athletics',
    text: 'The school has a dedicated Athletics department. Students take part in running, jumping, throwing and walking events, competing at inter-school, district, state and national level. Robert Cheruiyot is named as patron.',
  },
  {
    n: '02',
    title: 'Games',
    text: 'The official site states that students are passionate about sports and athletics and have the freedom to choose the sport they like and wish to take up.',
  },
  {
    n: '03',
    title: 'Green Bisons',
    text: 'Public school directories associate the name “Green Bisons” with Kericho High School. This nickname is not confirmed by the school’s own current website and is used here as an editorial motif only.',
  },
];

export default function Sports() {
  return (
    <>
      <Seo
        title="Sport — Kericho High School"
        description="Athletics, games and the Green Bisons motif at Kericho High School — verified sporting information from the school's official website."
      />
      <section className="sport-hero">
        <div className="sport-hero__bg" aria-hidden="true">
          <OptimizedImage src="images/athletics-start.jpg" alt="" loading="eager" />
        </div>
        <div className="container sport-hero__inner">
          <Reveal>
            <span className="eyebrow">Sport / The Green Bisons</span>
            <h1 className="display display--hero" style={{ fontSize: 'clamp(3.5rem, 12vw, 12rem)' }}>
              Built to<br /><span style={{ color: 'var(--orange)' }}>run.</span>
            </h1>
            <IllustrativeNote tone="dark" />
          </Reveal>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          <Reveal>
            <span className="eyebrow">What we know</span>
            <h2 className="display display--xl" style={{ marginTop: '1.5rem' }}>Sport, without<br />the tall tales.</h2>
          </Reveal>
          <div style={{ marginTop: '2.5rem' }}>
            {facts.map((f, i) => (
              <Reveal className="sport-card" key={f.n} delay={i * 0.06}>
                <span className="sport-card__n">{f.n}</span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.6, maxWidth: '70ch' }}>
            No championships, records or specific teams are claimed on this site: the available
            public sources do not verify them.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container two-col">
          <Reveal>
            <figure className="photo photo--tilt" style={{ aspectRatio: '4 / 5' }}>
              <OptimizedImage src="images/runners-sunset.jpg" alt="Editorial photograph of runners at sunset" loading="lazy" />
            </figure>
          </Reveal>
          <Reveal delay={0.12}>
            <span className="side-label">On the field</span>
            <h2 className="big-statement">Discipline is a <em>team sport.</em></h2>
            <p style={{ marginTop: '2rem', lineHeight: 1.7, maxWidth: '52ch' }}>
              The values the school publishes — teamwork, discipline, diligence — are as visible on
              the athletics track as they are in the classroom. The school gives boys the freedom
              to choose the sport they want to pursue.
            </p>
            <div style={{ marginTop: '2.5rem', display: 'grid', gap: '1rem' }}>
              <div className="photo" style={{ aspectRatio: '16 / 9' }}>
                <OptimizedImage src="images/football-pitch.jpg" alt="Editorial photograph of a football pitch" loading="lazy" />
              </div>
              <div className="photo" style={{ aspectRatio: '16 / 9' }}>
                <OptimizedImage src="images/basketball-hoop.jpg" alt="Editorial photograph of a basketball hoop" loading="lazy" />
              </div>
            </div>
            <IllustrativeNote />
            <Link to="/student-life" className="text-link" style={{ marginTop: '1.5rem' }}>
              See student life <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={<>Support the<br /><em>next team.</em></>}
        note="Alumni and friends can get in touch with the school directly."
        to="/alumni"
        label="Alumni"
      />
    </>
  );
}
