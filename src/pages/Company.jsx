import { Link } from 'react-router-dom';

export default function Company() {
  return (
    <main className="page-shell page-page">
      <section className="page-section">
        <div className="section-heading">
          <h2>Built to simplify marketing operations for growing teams</h2>
          <p>
            We design every interface with clarity, speed, and reliability in mind — because great
            campaigns deserve a beautiful product experience.
          </p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <h3>Our mission</h3>
            <p>
              Deliver a polished marketing platform experience that helps businesses communicate
              more effectively and grow with confidence.
            </p>
          </article>
          <article className="service-card">
            <h3>Our team</h3>
            <p>
              A multidisciplinary team focused on product, design, and data — committed to clear
              workflows and fast support.
            </p>
          </article>
          <article className="service-card">
            <h3>Our values</h3>
            <p>
              Transparency, speed, and customer-first thinking guide every product decision we make.
            </p>
          </article>
          <article className="service-card">
            <h3>Why it matters</h3>
            <p>
              The right UX turns complex campaign work into repeatable routines so your team can
              deliver more with less friction.
            </p>
          </article>
        </div>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '2rem' }}>
          <Link to="/contact" className="btn btn-primary">
            Contact sales
          </Link>
          <Link to="/dashboard" className="btn btn-secondary">
            Try dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
