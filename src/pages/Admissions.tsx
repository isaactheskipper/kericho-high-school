import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { FAQS, SCHOOL } from '../data/site';

const steps = [
  {
    n: '01',
    title: 'Make an enquiry',
    text: `Call ${SCHOOL.phoneDisplay} or email ${SCHOOL.email} during office hours. The school invites enquiries about admissions, the syllabus and everything else.`,
  },
  {
    n: '02',
    title: 'Ministry placement',
    text: 'Kericho High is a public school. Placement into senior school is made through the Ministry of Education selection process; vacancies are competitive.',
  },
  {
    n: '03',
    title: 'Visit & join',
    text: 'You can visit the school during office hours for guidance. Confirm current joining instructions, documents and reporting dates directly with the school.',
  },
];

export default function Admissions() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <Seo
        title="Admissions — Kericho High School"
        description="How to enquire about placement at Kericho High School, Kenya. Verified process information and honest guidance on fees and deadlines."
      />
      <PageIntro
        eyebrow="Join us / Admissions"
        title={<>Your place<br /><em>is waiting.</em></>}
        lede="A clear, honest guide to joining Kericho High School — and a direct line to the people who can confirm the details."
        index="10"
        tone="orange"
      />
      <section className="section section--cream">
        <div className="container">
          <Reveal>
            <span className="side-label">The path in</span>
            <h2 className="big-statement">Three steps, <em>no guesswork.</em></h2>
          </Reveal>
          <div className="admissions-steps" style={{ marginTop: '3rem' }}>
            {steps.map((s, i) => (
              <Reveal className="admissions-step" key={s.n} delay={i * 0.07}>
                <div className="admissions-step__n">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="notice" style={{ marginTop: '3rem' }}>
              <span className="eyebrow">Important</span>
              <p>
                This website does not publish fees, reporting dates or application deadlines,
                because the school does not publish current figures in the sources used for this
                site. Older figures circulated by directories are not reliable. Always confirm
                directly with the school office.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section section--green">
        <div className="container">
          <Reveal>
            <span className="eyebrow">The details</span>
            <h2 className="display display--xl" style={{ marginTop: '1.5rem' }}>Key information.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="info-strip info-strip--dark" style={{ marginTop: '2.5rem' }}>
              <div><dt>Office hours</dt><dd>{SCHOOL.hours}</dd></div>
              <div><dt>Telephone</dt><dd><a href={`tel:${SCHOOL.phoneHref}`}>{SCHOOL.phoneDisplay}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a></dd></div>
              <div><dt>Address</dt><dd>{SCHOOL.address}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>
      <section className="section section--cream">
        <div className="container two-col">
          <Reveal>
            <span className="side-label">Questions</span>
            <h2 className="big-statement">Things families <em>ask.</em></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="accordion">
              {FAQS.map((faq, i) => (
                <div className="accordion__item" key={faq.q}>
                  <button
                    type="button"
                    className="accordion__button"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    {faq.q} <Plus aria-hidden="true" />
                  </button>
                  <div className="accordion__panel" hidden={open !== i}>
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/contact" className="btn" style={{ marginTop: '2.5rem' }}>
              Ask us directly <ArrowUpRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
      <CtaBand
        title={<>Come see<br /><em>for yourself.</em></>}
        note="A visit during office hours is the best way to understand school life."
        to="/contact"
        label="Plan a visit"
      />
    </>
  );
}
