import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { ALUMNI } from '../data/site';

export default function Alumni() {
  return (
    <>
      <Seo
        title="Alumni — Kericho High School"
        description="The legacy of Kericho High School beyond the gate: publicly documented alumni in science, public service and leadership."
      />
      <PageIntro
        eyebrow="Community / Alumni"
        title={<>Beyond<br /><em>the gate.</em></>}
        lede="A school is measured by the lives it sends out. These are alumni documented in public reference sources."
        index="09"
        tone="green"
        image="images/tea-farmer.jpg"
        imageNote
      />
      <section className="section section--green">
        <div className="container">
          <Reveal>
            <p className="serif" style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', maxWidth: '24ch' }}>
              “A legacy is not kept in a building. It is carried by people.”
            </p>
          </Reveal>
          <div style={{ marginTop: '4rem' }}>
            {ALUMNI.map((person, i) => (
              <Reveal className="alumni-row" key={person.name} delay={i * 0.04}>
                <span className="alumni-row__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="notice" style={{ marginTop: '3rem', borderColor: 'var(--orange)' }}>
              <span className="eyebrow">Source note</span>
              <p style={{ color: 'var(--on-green-muted)' }}>
                These names are recorded on public reference pages about the school. The school has
                not published a complete, verified alumni list. An unofficial alumni Facebook group
                exists, but it is not an official school account.
              </p>
            </div>
          </Reveal>
          <Link to="/contact" className="btn btn--ghost" style={{ marginTop: '2.5rem' }}>
            Reconnect with the school <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CtaBand
        title={<>Still one<br /><em>of us.</em></>}
        note="Alumni, parents and friends are welcome to get in touch."
        to="/contact"
        label="Get in touch"
      />
    </>
  );
}
