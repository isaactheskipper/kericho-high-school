import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  index?: string;
  tone?: 'cream' | 'green' | 'orange';
  image?: string;
  imageAlt?: string;
};

export default function PageIntro({
  eyebrow,
  title,
  lede,
  index,
  tone = 'cream',
  image,
  imageAlt = '',
}: Props) {
  return (
    <section className={`page-intro page-intro--${tone}`}>
      {image && (
        <div className="page-intro__photo" aria-hidden="true">
          <img src={image} alt={imageAlt} />
        </div>
      )}
      <div className="container page-intro__inner">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-intro__title">{title}</h1>
        </Reveal>
        {(lede || index) && (
          <Reveal delay={0.12}>
            <div className="page-intro__meta">
              {lede && <p className="page-intro__lede">{lede}</p>}
              {index && <span className="page-intro__index" aria-hidden="true">{index}</span>}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
