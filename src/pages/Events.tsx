import CtaBand from '../components/CtaBand';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { SCHOOL } from '../data/site';

const rhythms = [
  {
    when: 'Across the year',
    title: 'Athletics competitions',
    text: 'The school states that boys take part in inter-school, district, state and national level athletics competitions.',
  },
  {
    when: 'Ongoing',
    title: 'Journalism & school blog',
    text: 'Student writers produce work that is regularly published in the school blog.',
  },
  {
    when: 'Term time',
    title: 'Clubs & societies',
    text: 'Drama, scouting, debate, Christian Union, Y.C.S and K.S.E.F are listed with named patrons.',
  },
];

export default function Events() {
  return (
    <>
      <Seo
        title="Events — Kericho High School"
        description="The rhythms of school life at Kericho High School and how to confirm current dates and events with the school."
      />
      <PageIntro
        eyebrow="Noticeboard / Events"
        title={<>The <em>rhythm.</em></>}
        lede="What regularly happens at Kericho High — and where to confirm what is happening next."
        index="02"
        tone="green"
      />
      <section className="section section--cream">
        <div className="container">
          <Reveal>
            <div className="notice">
              <span className="eyebrow">About dates</span>
              <p>
                No reliable calendar of future events was published in the sources used for this
                website. Rather than invent dates, this page lists only the recurring activities
                the school itself documents. For current events, call {SCHOOL.phoneDisplay} or email{' '}
                <a href={`mailto:${SCHOOL.email}`} className="text-link">{SCHOOL.email}</a>.
              </p>
            </div>
          </Reveal>
          <div style={{ marginTop: '3rem' }}>
            {rhythms.map((r, i) => (
              <Reveal className="event-row" key={r.title} delay={i * 0.06}>
                <span className="eyebrow eyebrow--plain">{r.when}</span>
                <strong>{r.title}</strong>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title={<>Ask about<br /><em>what’s next.</em></>}
        note="The office can confirm dates, visits and current notices."
        to="/contact"
        label="Contact"
      />
    </>
  );
}
