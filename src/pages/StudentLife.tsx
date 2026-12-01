import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { CLUBS } from '../data/site';

const gallery = [
  { src: 'images/assembly.jpg', label: 'Assembly' },
  { src: 'images/students-laughing.jpg', label: 'Brotherhood' },
  { src: 'images/classroom-smiling.jpg', label: 'In class' },
  { src: 'images/school-community.jpg', label: 'Community' },
];

export default function StudentLife() {
  return (
    <>
      <Seo
        title="Student Life — Kericho High School"
        description="Boarding life, brotherhood, clubs and societies, journalism, drama and music at Kericho High School."
      />
      <PageIntro
        eyebrow="Community / Student life"
        title={<>Life <em>together.</em></>}
        lede="Boarding is more than a place to sleep. It is where brotherhood, leadership and character are formed."
        index="06"
        tone="orange"
      />
      <section className="section section--green">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Daily life</span>
            <h2 className="display display--xl" style={{ marginTop: '1.5rem' }}>A boy is not<br />educated alone.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose" style={{ marginTop: '2rem', color: 'var(--on-green-muted)' }}>
              <p>
                Kericho High is a boys’ boarding school. Governance includes a student council, and
                the school’s co-curricular programme spans games, journalism and performing arts.
              </p>
              <p>
                Journalism students publish regularly in the school blog. Drama, scouting, debate,
                Christian Union and K.S.E.F all have named patrons on the official clubs and
                societies page.
              </p>
            </div>
          </Reveal>
          <div className="club-grid" style={{ marginTop: '3.5rem' }}>
            {CLUBS.map((club, i) => (
              <Reveal className="club" key={club.name} delay={i * 0.04}>
                <span>Club / Society</span>
                <h3>{club.name}</h3>
                <p>Patron: {club.patron}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--cream">
        <div className="container">
          <Reveal>
            <span className="side-label">Around the grounds</span>
            <h2 className="big-statement">The days between <em>the exams.</em></h2>
          </Reveal>
          <div className="club-grid" style={{ marginTop: '3rem', background: 'transparent', border: 0, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {gallery.map((g, i) => (
              <Reveal key={g.src} delay={i * 0.06}>
                <figure className="photo photo--tilt" style={{ aspectRatio: '3 / 4' }}>
                  <img src={g.src} alt={g.label} loading="lazy" />
                </figure>
                <p style={{ marginTop: '0.75rem', fontWeight: 700, fontSize: '0.875rem' }}>{g.label}</p>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: '2rem', fontSize: '0.8125rem', opacity: 0.65 }}>
            Illustrative photography. These images do not depict Kericho High School students.
          </p>
          <Link to="/gallery" className="text-link" style={{ marginTop: '1.5rem' }}>
            More images <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CtaBand
        title={<>Join the<br /><em>community.</em></>}
        note="Find out how placement at Kericho High works."
        to="/admissions"
        label="Admissions"
      />
    </>
  );
}
