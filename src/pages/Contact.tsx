import { ArrowUpRight, MapPin } from 'lucide-react';
import CtaBand from '../components/CtaBand';
import EnquiryForm from '../components/EnquiryForm';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { SCHOOL } from '../data/site';

const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Kericho High School, Kericho, Kenya')}`;

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact — Kericho High School"
        description="Contact Kericho High School in Kericho, Kenya: address, telephone, email and office hours. Prepare an enquiry message for the school."
      />
      <PageIntro
        eyebrow="Connect / Contact"
        title={<>Say <em>hello.</em></>}
        lede="Walk in during office hours, call, or write to us. We’d like to hear from you."
        index="13"
        tone="cream"
      />
      <section className="section section--cream">
        <div className="container contact-grid">
          <Reveal>
            <div className="contact-detail">
              <span>Address</span>
              <p>{SCHOOL.address}</p>
            </div>
            <div className="contact-detail">
              <span>Telephone</span>
              <a href={`tel:${SCHOOL.phoneHref}`}>{SCHOOL.phoneDisplay}</a>
            </div>
            <div className="contact-detail">
              <span>Email</span>
              <a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a>
            </div>
            <div className="contact-detail">
              <span>Office hours</span>
              <p>{SCHOOL.hours}</p>
            </div>
            <div className="contact-detail">
              <span>Social</span>
              <a href={SCHOOL.twitter} target="_blank" rel="noreferrer noopener">
                X / Twitter @KerichoHigh <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <a className="btn" href={maps} target="_blank" rel="noreferrer noopener" style={{ marginTop: '2rem' }}>
              <MapPin size={18} aria-hidden="true" /> Find us on maps <ArrowUpRight aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="form-panel">
              <span className="side-label">Write to us</span>
              <h2 className="display display--lg" style={{ marginBottom: '2rem' }}>Send a message.</h2>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand
        title={<>We’ll see<br /><em>you soon.</em></>}
        note="Admissions enquiries are welcome during office hours."
        to="/admissions"
        label="Admissions"
      />
    </>
  );
}
