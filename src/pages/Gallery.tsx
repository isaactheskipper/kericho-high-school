import GalleryGrid from '../components/GalleryGrid';
import IllustrativeNote from '../components/IllustrativeNote';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { GALLERY, IMAGE_DISCLOSURE } from '../data/site';

export default function Gallery() {
  return (
    <>
      <Seo
        title="Gallery — Kericho High School"
        description="An editorial image gallery exploring school life, the Kericho highlands and the spirit of sport."
      />
      <PageIntro
        eyebrow="Media / Gallery"
        title={<>In <em>frames.</em></>}
        lede="A visual essay on school, place and possibility. Select any image to view it full screen."
        index="12"
        tone="cream"
      />
      <section className="section section--deep">
        <div className="container">
          <IllustrativeNote tone="dark" />
          <Reveal>
            <GalleryGrid items={GALLERY} className="gallery-page-grid" />
          </Reveal>
          <p style={{ marginTop: '2.5rem', fontSize: '0.8125rem', opacity: 0.65, maxWidth: '78ch' }}>
            {IMAGE_DISCLOSURE}
          </p>
        </div>
      </section>
    </>
  );
}
