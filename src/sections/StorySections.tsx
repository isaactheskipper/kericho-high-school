import OptimizedImage from '../components/OptimizedImage';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import IllustrativeNote from '../components/IllustrativeNote';
import Reveal from '../components/Reveal';
import { CORE_VALUES, DEPARTMENTS, TIMELINE } from '../data/site';

export function Intro() {
  return (
    <section className="section intro" id="discover" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <Reveal>
          <span className="eyebrow">01 / Discover</span>
          <h2 className="intro__title" id="intro-title">
            A seedbed<br />of <em>greatness.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.14} className="intro__side">
          <p className="intro__serif">It began with eleven boys and two teachers.</p>
          <p className="intro__copy">
            On 15 June 1959, Kericho High School opened as a District Education Board pioneer
            school. The vision was simple and audacious: to be a seedbed of greatness. More than six
            decades later, that purpose still shapes every classroom, every team and every
            exchange on these grounds.
          </p>
          <figure className="intro__photo photo photo--tilt">
            <OptimizedImage
              src="images/students-uniform-group.jpg"
              alt="Editorial photograph of students in school uniforms"
              sizes="(max-width: 700px) 100vw, 435px"
            />
            <span className="intro__stamp" aria-hidden="true">Education<br />for Life.</span>
          </figure>
          <IllustrativeNote />
          <Link to="/about" className="text-link" style={{ marginTop: '2.5rem' }}>
            Read our story <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Legacy() {
  return (
    <section className="section legacy" aria-labelledby="legacy-title">
      <span className="legacy__year" aria-hidden="true">1959</span>
      <div className="container">
        <div className="legacy__head">
          <Reveal>
            <span className="eyebrow">02 / Heritage</span>
            <h2 className="legacy__title" id="legacy-title">
              The <em>legacy</em><br />in motion.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="legacy__intro">
              A history written in growth: one stream, then two; a school that kept adding room for
              more boys and more ambition.
            </p>
          </Reveal>
        </div>

        <div className="legacy__timeline">
          {TIMELINE.map((item, i) => (
            <Reveal className="legacy__row" key={item.year} delay={i * 0.06}>
              <span className="legacy__row-year">{item.year}</span>
              <h3 className="legacy__row-title">{item.title}</h3>
              <p className="legacy__row-text">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="legacy__footer">
          <p className="serif" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.8rem)', maxWidth: '24ch' }}>
            “Our journey has only set sail.”
          </p>
          <Link to="/history" className="btn btn--ghost">
            Explore the full history <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Greatness() {
  return (
    <section className="section greatness" aria-labelledby="greatness-title">
      <span className="blob greatness__blob" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <span className="eyebrow">03 / Culture</span>
          <h2 className="greatness__title" id="greatness-title">
            Built through <em>discipline.</em>
          </h2>
        </Reveal>
        <div className="greatness__grid">
          <Reveal>
            <div className="values-list">
              {CORE_VALUES.map((value) => (
                <div className="values-list__item" key={value.n}>
                  <span className="values-list__n">{value.n}</span>
                  <span className="values-list__name">{value.title}</span>
                  <span className="values-list__note">{value.note}</span>
                </div>
              ))}
            </div>
            <p style={{ marginTop: '2rem', maxWidth: '48ch', fontSize: '0.95rem' }}>
              Five values, published by the school. Lived out in the routines of boarding life, in
              the classroom and on the field.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <figure className="greatness__photo">
              <OptimizedImage
                src="images/boys-writing.jpg"
                alt="Black and white editorial photograph of students writing at desks"
                sizes="(max-width: 700px) 90vw, 420px"
              />
              <figcaption>The daily work</figcaption>
            </figure>
            <IllustrativeNote />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Academics() {
  return (
    <section className="section academics" aria-labelledby="academics-title">
      <div className="container academics__grid">
        <Reveal className="academics__heading">
          <span className="eyebrow">04 / Learning</span>
          <h2 className="academics__title" id="academics-title">
            Five<br />fields.<br /><span>One</span><br />purpose.
          </h2>
          <p className="academics__copy">
            The school organises learning across Mathematics, Sciences, Humanities, Languages and
            Technical &amp; Applied subjects — a well-rounded education designed for life beyond
            the classroom.
          </p>
        </Reveal>
        <div>
          <div className="departments">
            {DEPARTMENTS.map((dept, i) => (
              <Reveal className="department" key={dept.name} delay={i * 0.05}>
                <span className="department__n">{dept.n} /</span>
                <h3 className="department__name">{dept.name}</h3>
                <p className="department__blurb">{dept.blurb}</p>
                <span className="department__thumb" aria-hidden="true">
                  <OptimizedImage src={dept.image} alt="" loading="lazy" />
                </span>
              </Reveal>
            ))}
          </div>
          <div className="academics__foot">
            <p style={{ fontSize: '0.8125rem', maxWidth: '42ch', opacity: 0.65 }}>
              Department groupings and descriptions are published on the official school website.
            </p>
            <Link to="/academics" className="text-link">
              See academics <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
