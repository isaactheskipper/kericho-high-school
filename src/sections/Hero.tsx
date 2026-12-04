import OptimizedImage from '../components/OptimizedImage';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="blob hero__blob" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__layout">
          <div className="hero__left-col">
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
            </motion.div>
          </div>

          <motion.div
            className="hero__photo-group"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="blob hero__blob--small">
              <span className="hero__slogan-inner">
                <span className="hero__slogan-line">ELIMU</span>{' '}
                <span className="hero__slogan-line">NI UHAI</span>
              </span>
            </span>
            <div className="hero__photo-stage">
              <motion.div
                className="hero__photo"
                initial={{ opacity: 0, scale: 0.9, rotate: 8 }}
                animate={{ opacity: 1, scale: 1, rotate: 2 }}
                transition={{ duration: 1.1, delay: 0.4, ease }}
              >
                <OptimizedImage
                  src="images/hero-students.jpg"
                  alt="Editorial photograph of students in school uniforms outside a classroom building"
                  loading="eager"
                  sizes="(max-width: 700px) 64vw, (max-width: 1024px) 32vw, 480px"
                />
              </motion.div>
              <Link to="/admissions" className="circle-cta">
                Explore <span>Admissions</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
