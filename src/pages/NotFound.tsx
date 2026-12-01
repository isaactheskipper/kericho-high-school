import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — Kericho High School" description="The page you requested could not be found." />
      <section className="notfound">
        <div>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Lost?</span>
          <h1>404</h1>
          <p style={{ marginTop: '1rem', color: 'var(--on-green-muted)' }}>That page is not part of this story.</p>
          <Link to="/" className="btn" style={{ marginTop: '2rem' }}>Back to the beginning →</Link>
        </div>
      </section>
    </>
  );
}
