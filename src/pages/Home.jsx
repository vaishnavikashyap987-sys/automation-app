import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow">All-in-one marketing automation</span>
            <h1>Launch campaigns, automate workflows, and grow your audience with confidence.</h1>
            <p>
              Brevo-inspired email platform UI for modern teams. Build stunning campaigns, manage
              subscribers, and track performance from a single polished experience.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Request Demo
              </Link>
              <Link to="/dashboard" className="btn btn-secondary">
                Portal Console
              </Link>
            </div>
            <div className="hero-stat-grid">
              <div className="hero-stat">
                <strong>2.1M+</strong>
                <span>Emails delivered monthly</span>
              </div>
              <div className="hero-stat">
                <strong>98%</strong>
                <span>Average deliverability</span>
              </div>
              <div className="hero-stat">
                <strong>4.9/5</strong>
                <span>Customer satisfaction</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <h3>Live campaign performance</h3>
              <p>
                View open rates, revenue attribution, and send velocity in a modern dashboard built
                for growth teams.
              </p>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                alt="Dashboard preview"
                style={{ borderRadius: '20px', marginTop: '1.5rem', width: '100%' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="feature-section" id="features">
        <div className="section-heading">
          <h2>Powerful features crafted for modern email teams</h2>
          <p>
            Build audience journeys, send relevant messages, and measure every campaign from a
            dependable interface.
          </p>
        </div>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Campaign Builder</h3>
            <p>Design rich email sequences, schedule broadcasts, and test your messages before sending.</p>
          </div>
          <div className="feature-card">
            <h3>Automation Workflows</h3>
            <p>Set triggers, segment audiences, and send personalized follow-ups automatically.</p>
          </div>
          <div className="feature-card">
            <h3>Analytics & Reporting</h3>
            <p>Track opens, clicks, revenue, and engagement trends in one centralized dashboard.</p>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="section-heading">
          <h2>Trusted by teams building better communication</h2>
          <p>
            See how marketing, growth, and product teams stay aligned with email, automation, and
            reporting workflows.
          </p>
        </div>
        <div className="testimonial-grid">
          <article className="testimonial-card">
            <blockquote>
              “The interface feels polished and fast. We rolled out our first campaign in minutes and
              saw engagement improve immediately.”
            </blockquote>
            <div className="testimonial-author">
              <img
                className="author-avatar"
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
                alt="User avatar"
              />
              <div className="author-meta">
                <strong>Riya Sharma</strong>
                <span>Growth Marketing Lead, Nimbus Labs</span>
              </div>
            </div>
          </article>
          <article className="testimonial-card">
            <blockquote>
              “The campaign analytics are exactly what we needed. The dashboard makes our workflow
              faster and more transparent.”
            </blockquote>
            <div className="testimonial-author">
              <img
                className="author-avatar"
                src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=150&q=80"
                alt="User avatar"
              />
              <div className="author-meta">
                <strong>Arjun Patel</strong>
                <span>Product Manager, AirGrid</span>
              </div>
            </div>
          </article>
          <article className="testimonial-card">
            <blockquote>
              “Everything feels coherent and user-friendly. The automation builder is simple yet
              powerful.”
            </blockquote>
            <div className="testimonial-author">
              <img
                className="author-avatar"
                src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=150&q=80"
                alt="User avatar"
              />
              <div className="author-meta">
                <strong>Meera Joshi</strong>
                <span>Head of Campaigns, Flowbase</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="cta-section" id="start">
        <div className="cta-panel">
          <h2>Ready to build your next campaign?</h2>
          <p>
            Start with a beautiful frontend, a polished dashboard, and clean navigation designed for
            conversion-focused marketing teams.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Talk to Sales
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              Open Portal
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
