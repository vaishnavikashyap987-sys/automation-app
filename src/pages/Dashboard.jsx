import { Outlet } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="page-shell dashboard-shell">
      <section className="page-section">
        <h1>Dashboard</h1>
        <p>Manage campaigns, messages, and subscribers from one place.</p>
      </section>
      <Outlet />
    </div>
  );
}
