import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV } from '../data/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = scrolled || pathname !== '/' || open;

  return (
    <>
      <header className={`header ${solid ? 'header--solid' : 'header--over'}`}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label="Kericho High School — home">
            <svg className="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
              <rect width="64" height="64" fill="#FF5A36" />
              <path d="M17 12h9v15l13-15h11L34 30l17 22H39L26 35v17h-9V12Z" fill="#164E36" />
            </svg>
            <span className="brand__text">
              <span className="brand__name">Kericho High</span>
              <span className="brand__sub">Education for Life</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className="nav__link" end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/admissions" className="header__cta">
            Apply <ArrowUpRight aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            Menu <Menu aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__top">
              <span className="eyebrow">Kericho High · Est. 1959</span>
              <button
                type="button"
                className="mobile-menu__close"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <nav className="mobile-menu__list" aria-label="Mobile navigation">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.05 }}
                >
                  <Link to={item.to} className="mobile-menu__link" onClick={() => setOpen(false)}>
                    {item.label} <span>0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mobile-menu__foot">
              <a href="tel:+254724695627">+254 724 695 627</a>
              <a href="mailto:info@kerichohigh.sc.ke">info@kerichohigh.sc.ke</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
