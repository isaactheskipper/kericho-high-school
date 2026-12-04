import OptimizedImage from '../components/OptimizedImage';
import IllustrativeNote from '../components/IllustrativeNote';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import CtaBand from '../components/CtaBand';
import { TIMELINE } from '../data/site';

export default function History() {
  return (
    <>
      <Seo
        title="Our History — Kericho High School"
        description="From eleven boys and two teachers in 1959 to a seedbed of greatness: the documented history of Kericho High School in Kericho, Kenya."
      />
      <PageIntro
        eyebrow="Heritage / 1959 — today"
        title={<>A legacy<br /><em>in motion.</em></>}
        lede="Kericho High School opened its doors on 15 June 1959. This is the story, told through the milestones the school itself publishes."
        index="1959"
        tone="green"
        image="images/tea-hills.jpg"
        imageNote
      />

      <section className="section section--cream">
        <div className="container history-intro">
          <Reveal>
            <span className="side-label">The beginning</span>
            <h2 className="big-statement">Eleven boys.<br />Two teachers.<br /><em>One idea.</em></h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              It could not open in January 1959 because there were no facilities. When the doors
              finally opened in June, John Bowles led as the first head teacher alongside Wesley
              Rono, the first African teacher at the school.
            </p>
            <p style={{ marginTop: '1rem' }}>
              Over the decades the school grew from a single stream to two, introduced A levels in
              1972, and became a home for thousands of boys drawn from Kericho County and beyond.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Timeline</span>
          </Reveal>
          <div style={{ marginTop: '2.5rem' }}>
            {TIMELINE.map((item, i) => (
              <Reveal className="history-row" key={item.year} delay={i * 0.06}>
                <span className="history-row__year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container two-col">
          <Reveal>
            <span className="side-label">The idea</span>
            <h2 className="big-statement">“Our journey has only set sail.”</h2>
            <p style={{ marginTop: '2rem', maxWidth: '54ch', lineHeight: 1.7 }}>
              That line, published by the school, captures how it sees its own story: a bright
              future on the horizon, built from the steady work of the present. The vision remains
              to be a seedbed of greatness.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="photo photo--tilt" style={{ aspectRatio: '4 / 3' }}>
              <OptimizedImage src="images/boys-writing.jpg" alt="Black and white editorial photograph of students writing at desks" loading="lazy" />
            </div>
            <IllustrativeNote />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={<>The next<br /><em>chapter.</em></>}
        note="Discover the academic life that carries the legacy forward."
        to="/academics"
        label="Academics"
      />
    </>
  );
}
