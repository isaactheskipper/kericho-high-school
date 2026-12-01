import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

type Props = {
  title: ReactNode;
  note?: string;
  to?: string;
  label?: string;
};

export default function CtaBand({ title, note, to = '/admissions', label = 'Start here' }: Props) {
  return (
    <section className="cta-band">
      <span className="blob cta-band__blob" aria-hidden="true" />
      <div className="container cta-band__inner">
        <Reveal>
          <span className="eyebrow">Kericho High School</span>
          <h2 className="cta-band__title" style={{ marginTop: '1.5rem' }}>{title}</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'start' }}>
            {note && <p style={{ maxWidth: '30ch', color: 'var(--on-green-muted)' }}>{note}</p>}
            <Link to={to} className="btn">
              {label} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
