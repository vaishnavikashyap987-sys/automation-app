import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <main className="page-shell page-page">
      <section className="page-section">
        <div className="section-heading">
          <h2>Contact our team</h2>
          <p>
            Reach out for onboarding support, product questions, or enterprise planning.
          </p>
        </div>
        <div className="feature-grid" style={{ marginTop: '2rem' }}>
          <article className="feature-card">
            <h3>Customer success</h3>
            <p>Get help with setup, migration, and best practices for email campaigns.</p>
          </article>
          <article className="feature-card">
            <h3>Sales inquiry</h3>
            <p>Ask about pricing, enterprise needs, or custom onboarding packages.</p>
          </article>
          <article className="feature-card">
            <h3>Technical support</h3>
            <p>Report issues, request integrations, or get assistance with your portal setup.</p>
          </article>
        </div>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '2rem' }}>
          <Link to="/" className="btn btn-primary">
            Back to homepage
          </Link>
          <Link to="/dashboard" className="btn btn-secondary">
            Open dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
