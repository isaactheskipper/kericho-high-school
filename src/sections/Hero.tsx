import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="blob hero__blob" aria-hidden="true" />
      <span className="blob hero__blob--small" aria-hidden="true" />

      <div className="container hero__inner">
        <motion.div
          className="hero__top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <span>Kericho, Kenya · <strong>Est. 1959</strong></span>
          <span>Extra-county boys’ boarding school</span>
          <span>Elimu ni Uhai</span>
        </motion.div>

        <h1 id="hero-title" className="sr-only">Kericho High School — raised to rise</h1>
        <div className="hero__type" aria-hidden="true">
          <motion.span
            className="hero__line hero__line--one"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.1, ease }}
          >
            RAISED
          </motion.span>
          <motion.span
            className="hero__line hero__line--two"
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.24, ease }}
          >
            TO <span>RISE.</span>
          </motion.span>
        </div>

        <motion.div
          className="hero__photo"
          initial={{ opacity: 0, scale: 0.9, rotate: 8 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 1.1, delay: 0.4, ease }}
        >
          <img
            src="images/hero-students.jpg"
            alt="Editorial photograph of students in school uniforms outside a classroom building"
          />
        </motion.div>

        <aside className="hero__aside" aria-label="Founding facts">
          <div className="hero__stat">
            <strong>1959</strong>
            <span>Opened</span>
          </div>
          <div className="hero__stat">
            <strong>11</strong>
            <span>First boys</span>
          </div>
          <div className="hero__stat">
            <strong>02</strong>
            <span>First teachers</span>
          </div>
        </aside>

        <motion.div
          className="hero__bottom"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
        >
          <div>
            <p className="hero__note">A seedbed of greatness.</p>
            <a className="hero__scroll" href="#discover" style={{ marginTop: '1rem' }}>
              Scroll to discover <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <p className="hero__note--right">
              Education for Life. Discipline, faith and brotherhood since our first day in June 1959.
            </p>
            <Link to="/admissions" className="circle-cta">
              Explore <span>Admissions</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
