import OptimizedImage from '../components/OptimizedImage';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import IllustrativeNote from '../components/IllustrativeNote';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { CORE_VALUES, LEADERSHIP } from '../data/site';

export default function About() {
  return (
    <>
      <Seo
        title="About Kericho High School — Education for Life"
        description="Learn who we are: our vision of a seedbed of greatness, our mission, values and the leadership of Kericho High School, Kericho, Kenya."
      />
      <PageIntro
        eyebrow="Discover / The school"
        title={<>Who <em>we are.</em></>}
        lede="An extra-county boys’ boarding school in Kericho, Kenya — built on faith, discipline and the belief that education is for life."
        index="01"
        tone="cream"
      />

      <section className="page-section section--cream">
        <div className="container about-split">
          <Reveal>
            <div className="about-split__photo photo photo--tilt">
              <OptimizedImage src="images/hero-students.jpg" alt="Editorial photograph of students in school uniforms" loading="lazy" />
            </div>
            <IllustrativeNote />
          </Reveal>
          <Reveal delay={0.12}>
            <span className="side-label">Since 1959</span>
            <h2 className="big-statement">A seedbed of <em>greatness.</em></h2>
            <div className="prose" style={{ marginTop: '2rem' }}>
              <p>
                Kericho High School opened on 15 June 1959 as one of the District Education Board
                pioneer schools. It started with eleven boys and two teachers: John Bowles, the
                first head teacher, and Wesley Rono, the first African teacher at the school.
              </p>
              <p>
                The school remained a single stream in the 1960s and grew to two streams in the
                1970s, when A-level classes were introduced in 1972. Today it is an extra-county
                boys’ boarding school guided by a Board of Management, the principal, the Parents’
                Association, heads of department and the student council.
              </p>
              <p>
                The school describes its task as sharpening students for life after high school —
                the reason its motto, Education for Life (Elimu ni Uhai), still carries weight more
                than six decades on.
              </p>
            </div>
            <Link to="/history" className="text-link" style={{ marginTop: '2rem' }}>
              Explore our history <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="container">
          <div className="identity-grid">
            <div><h3>Vision</h3><p className="motto">To be a seedbed of greatness.</p></div>
            <div><h3>Mission</h3><p>To nurture the boy child to be responsive to global dynamics by providing a conducive teaching and learning environment.</p></div>
            <div><h3>Motto</h3><p className="motto">Education for Life.<br /><span style={{ fontSize: '0.5em', fontStyle: 'normal', fontFamily: 'var(--font-body)' }}>Elimu ni Uhai</span></p></div>
            <div>
              <h3>Core values</h3>
              <ul>
                {CORE_VALUES.map((v) => <li key={v.n} style={{ padding: '0.25rem 0' }}>{v.n} · {v.title}</li>)}
              </ul>
            </div>
            <div><h3>Faith</h3><p>{'“The fear of the Lord is the beginning of knowledge, but fools despise wisdom and instruction.”'}<br /><small style={{ opacity: 0.6 }}>Proverbs 1:7</small></p></div>
            <div><h3>Location</h3><p>Kericho, Kericho County, Kenya — about 3.9 km from Kericho town centre. Boys’ boarding. Extra-county.</p></div>
          </div>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Leadership</span>
            <h2 className="display display--xl" style={{ marginTop: '1.5rem' }}>The people<br />who lead.</h2>
          </Reveal>
          <div style={{ marginTop: '3rem' }}>
            {LEADERSHIP.map((person, i) => (
              <Reveal className="leader" key={person.name} delay={i * 0.06}>
                <strong>{person.name}</strong>
                <div>
                  <span>{person.role}</span>
                  <small>{person.note}</small>
                </div>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.65, maxWidth: '70ch' }}>
            Leadership is listed as published on the official school website. Older sources naming a
            different principal are historical and are not presented as current.
          </p>
        </div>
      </section>

      <CtaBand
        title={<>See where<br /><em>it began.</em></>}
        note="From eleven boys in 1959 to a school with a legacy across Kenya."
        to="/history"
        label="Our history"
      />
    </>
  );
}
