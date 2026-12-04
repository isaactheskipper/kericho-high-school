import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGE_DISCLOSURE, NAV, SCHOOL } from '../data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__giant" aria-label="Kericho High School">
          <span className="footer__giant-word">Kericho</span> <em>High.</em>
        </p>
        <div className="footer__grid">
          <div className="footer__col">
            <h3>Our identity</h3>
            <p className="footer__motto">Education for Life.</p>
            <p style={{ marginTop: '1rem' }}>
              Elimu ni Uhai. A seedbed of greatness since {SCHOOL.founded}.
            </p>
            <p style={{ marginTop: '1.5rem', maxWidth: '34ch' }}>{SCHOOL.scripture}</p>
          </div>
          <div className="footer__col">
            <h3>Explore</h3>
            <ul>
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li><Link to="/events">Events</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h3>Find us</h3>
            <p>{SCHOOL.address}</p>
            <p style={{ marginTop: '1rem' }}>
              <a href={`tel:${SCHOOL.phoneHref}`}>{SCHOOL.phoneDisplay}</a>
            </p>
            <p>
              <a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a>
            </p>
            <p style={{ marginTop: '1rem' }}>{SCHOOL.hours}</p>
          </div>
          <div className="footer__col">
            <h3>Connect</h3>
            <p>
              <a href={SCHOOL.twitter} target="_blank" rel="noreferrer noopener">
                X / Twitter @KerichoHigh <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </p>
            <p style={{ marginTop: '1rem' }}>
              <Link to="/admissions">Admissions enquiries</Link>
            </p>
            <p>
              <Link to="/contact">Contact the school</Link>
            </p>
            <p style={{ marginTop: '1rem' }}>
              <a href={SCHOOL.website} target="_blank" rel="noreferrer noopener">
                Official website <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Kericho High School. All rights reserved.</span>
          <span className="footer__disclosure">{IMAGE_DISCLOSURE}</span>
        </div>
      </div>
    </footer>
  );
}
