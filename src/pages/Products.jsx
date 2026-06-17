import { Link } from 'react-router-dom';

export default function Products() {
  return (
    <main className="page-shell page-page">
      <section className="page-section">
        <div className="section-heading">
          <h2>Product features built for fast campaign creation</h2>
          <p>
            A modern marketing platform design that simplifies email creation, subscriber management,
            and analytics monitoring in one place.
          </p>
        </div>
        <div className="card-grid">
          <article className="product-card">
            <h3>Email templates</h3>
            <p>Choose from beautiful, responsive templates or customize your own layout with ease.</p>
          </article>
          <article className="product-card">
            <h3>Subscriber lists</h3>
            <p>Keep lists organized, import contacts quickly, and build segments for targeted sends.</p>
          </article>
          <article className="product-card">
            <h3>Campaign performance</h3>
            <p>Track opens, clicks, and conversions with visual insights designed to show value fast.</p>
          </article>
        </div>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '2rem' }}>
          <Link to="/contact" className="btn btn-primary">
            Start a trial
          </Link>
          <Link to="/dashboard" className="btn btn-secondary">
            View portal
          </Link>
        </div>
      </section>
    </main>
  );
}
