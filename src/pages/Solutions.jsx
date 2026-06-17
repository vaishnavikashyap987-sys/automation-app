import { Link } from 'react-router-dom';

export default function Solutions() {
  return (
    <main className="page-shell page-page">
      <section className="page-section">
        <div className="section-heading">
          <h2>Solutions for every stage of your email marketing journey</h2>
          <p>
            From acquisition campaigns to retention automation, Brevo-style layouts help you build
            effective communication workflows with ease.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Audience segmentation</h3>
            <p>Target subscribers by behavior, engagement, and attributes so every message feels relevant.</p>
          </article>
          <article className="feature-card">
            <h3>Automation journeys</h3>
            <p>Trigger campaigns based on events, website behavior, or lifecycle stages without manual work.</p>
          </article>
          <article className="feature-card">
            <h3>Conversion tracking</h3>
            <p>Measure results with real-time open, click, and revenue metrics so you can optimize faster.</p>
          </article>
        </div>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '2rem' }}>
          <Link to="/contact" className="btn btn-primary">
            Book a demo
          </Link>
          <Link to="/dashboard" className="btn btn-secondary">
            Explore dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
