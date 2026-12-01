import Seo from '../components/Seo';
import Hero from '../sections/Hero';
import { Academics, Greatness, Intro, Legacy } from '../sections/StorySections';
import { Achievements, Life, News, Sports } from '../sections/CommunitySections';
import { AdmissionsHome, AlumniSection, FinalCTA, GalleryHome } from '../sections/ClosingSections';

export default function Home() {
  return (
    <>
      <Seo
        title="Kericho High School — A Seedbed of Greatness"
        description="Raised to rise. Discover the heritage, academics, sport and brotherhood of Kericho High School, a boys' boarding school in Kericho, Kenya since 1959."
      />
      <Hero />
      <Intro />
      <Legacy />
      <Greatness />
      <Academics />
      <Life />
      <Sports />
      <Achievements />
      <News />
      <AlumniSection />
      <AdmissionsHome />
      <GalleryHome />
      <FinalCTA />
    </>
  );
}
