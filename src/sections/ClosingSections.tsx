import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import GalleryGrid from '../components/GalleryGrid';
import IllustrativeNote from '../components/IllustrativeNote';
import Reveal from '../components/Reveal';
import { ALUMNI, GALLERY } from '../data/site';

export function AlumniSection() {
  return (
    <section className="section alumni" aria-labelledby="alumni-title">
      <span className="blob alumni__blob" aria-hidden="true" />
      <div className="container">
        <div className="alumni__grid">
          <Reveal>
            <span className="eyebrow">09 / Alumni</span>
            <h2 className="alumni__title" id="alumni-title">
              Beyond<br />the <em>gate.</em>
            </h2>
            <p className="alumni__quote">A school is measured by the lives it sends out.</p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="alumni__list">
              {ALUMNI.map((person) => (
                <div className="alumni__item" key={person.name}>
                  <h3 className="alumni__name">{person.name}</h3>
                  <p className="alumni__role">{person.role}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.18}>
          <p className="alumni__foot">
            Alumni listed here are documented in publicly available reference sources. The school
            has not published a complete, verified alumni roll. Read the source notes in RESEARCH.md.
          </p>
          <Link to="/alumni" className="btn btn--ghost" style={{ marginTop: '1.5rem' }}>
            Meet the alumni <ArrowUpRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function AdmissionsHome() {
  return (
    <section className="section admissions-home" aria-labelledby="admissions-home-title">
      <div className="container">
        <Reveal>
          <span className="eyebrow">10 / Admissions</span>
          <h2 className="admissions-home__title" id="admissions-home-title">
            Your place<br /><em>is waiting.</em>
          </h2>
        </Reveal>
        <div className="admissions-home__grid">
          <Reveal>
            <div className="step__n">01</div>
            <h3 className="step__title">Enquire</h3>
            <p className="step__text">Call or email the school office during working hours to ask about the process.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="step__n">02</div>
            <h3 className="step__title">Placement</h3>
            <p className="step__text">As a public school, senior school placement is made through the Ministry of Education selection process.</p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="step__n">03</div>
            <h3 className="step__title">Join</h3>
            <p className="step__text">Visit the school for current joining instructions — never rely on old fee figures found online.</p>
          </Reveal>
        </div>
        <div className="admissions-home__foot">
          <p className="admissions-home__note">
            No current fees, deadlines or requirements are published in the sources used for this
            website. Confirm all details directly with the school.
          </p>
          <Link to="/admissions" className="btn btn--green">
            Admissions guide <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function GalleryHome() {
  return (
    <section className="section home-gallery" aria-labelledby="gallery-home-title">
      <div className="container">
        <div className="home-gallery__head">
          <Reveal>
            <span className="eyebrow">11 / Gallery</span>
            <h2 className="home-gallery__title" id="gallery-home-title">
              A life in <em>frames.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/gallery" className="btn btn--ghost">
              Full gallery <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <IllustrativeNote tone="dark" />
        <Reveal delay={0.1}>
          <GalleryGrid items={GALLERY.slice(0, 8)} className="gallery-grid" />
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <span className="blob final-cta__blob" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <span className="eyebrow">Kericho High School</span>
          <h2 className="final-cta__title" id="final-cta-title">
            Your story<br /><em>starts here.</em>
          </h2>
        </Reveal>
        <div className="final-cta__row">
          <Reveal delay={0.1}>
            <p className="final-cta__note">
              Education for Life. Come and see what a seedbed of greatness looks like.
            </p>
            <Link to="/contact" className="text-link" style={{ marginTop: '1.5rem' }}>
              Get in touch <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.16}>
            <Link to="/admissions" className="circle-cta">
              Apply <span>Now</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
