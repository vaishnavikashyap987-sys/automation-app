import React, { useState } from 'react';
import { useDashboard } from '../Dashboard';
import { FaPlus, FaSearch, FaUserPlus, FaTrash } from 'react-icons/fa';
const DashboardSubscribers = () => {
  const { subscribers, addSubscriber, deleteSubscriber } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('All');
  
  // Drawer slider state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [newSub, setNewSub] = useState({ name: '', email: '', status: 'Subscribed' });
  const handleAddSubscriber = (e) => {
    e.preventDefault();
    if (!newSub.email || !newSub.name) return;
    const subObj = {
      email: newSub.email,
      name: newSub.name,
      created: 'Just now',
      status: newSub.status
    };
    addSubscriber(subObj);
    setIsDrawerOpen(false);
    // Reset state
    setNewSub({ name: '', email: '', status: 'Subscribed' });
  };
  // Filter subscribers list
  const filteredSubscribers = subscribers.filter(s => {
    const matchesSearch = s.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Segment logic simulation
    if (segmentFilter === 'All') return matchesSearch;
    if (segmentFilter === 'Subscribed') return matchesSearch && s.status === 'Subscribed';
    if (segmentFilter === 'Unsubscribed') return matchesSearch && s.status === 'Unsubscribed';
    
    return matchesSearch;
  });
  return (
    <div>
      {/* Toolbar Controls */}
      <div className="toolbar-controls">
        <div className="toolbar-left">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon-inside" />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search subscribers..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="filter-select"
            value={segmentFilter}
            onChange={(e) => setSegmentFilter(e.target.value)}
          >
            <option value="All">All Segments</option>
            <option value="Subscribed">Active Subscribers</option>
            <option value="Unsubscribed">Unsubscribed</option>
          </select>
        </div>
        <div className="toolbar-right">
          <button 
            className="btn-dash btn-dash-primary aqua"
            onClick={() => setIsDrawerOpen(true)}
          >
            <FaUserPlus /> New Subscriber
          </button>
        </div>
      </div>
      {/* Subscribers Data Table (matching the 3rd screenshot layout) */}
      <div className="table-responsive">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Name</th>
              <th>Created</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSubscribers.map((s, idx) => (
              <tr key={idx}>
                <td><a href={`mailto:${s.email}`}>{s.email}</a></td>
                <td>{s.name}</td>
                <td>{s.created}</td>
                <td>
                  <span className={`badge ${s.status === 'Subscribed' ? 'badge-success' : 'badge-danger'}`}>
                    {s.status}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button 
                    className="btn-dash btn-dash-secondary" 
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginRight: '0.4rem' }}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn-dash btn-dash-danger" 
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                    onClick={() => deleteSubscriber(s.email)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Side Sliding Drawer for adding new subscriber */}
      {isDrawerOpen && (
        <div className="side-drawer-backdrop" onClick={() => setIsDrawerOpen(false)}>
          <div className="side-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 className="drawer-title">Add New Subscriber</h3>
              <button 
                className="drawer-close-btn"
                onClick={() => setIsDrawerOpen(false)}
              >
                &times;
              </button>
            </div>
            <form onSubmit={handleAddSubscriber} style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 70px)' }}>
              <div className="drawer-body">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g. Jane Doe"
                    required
                    value={newSub.name}
                    onChange={(e) => setNewSub({ ...newSub, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="e.g. jane.doe@example.com"
                    required
                    value={newSub.email}
                    onChange={(e) => setNewSub({ ...newSub, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Subscription Status</label>
                  <select 
                    className="form-control"
                    value={newSub.status}
                    onChange={(e) => setNewSub({ ...newSub, status: e.target.value })}
                  >
                    <option value="Subscribed">Subscribed (Active)</option>
                    <option value="Unsubscribed">Unsubscribed (Opt-Out)</option>
                  </select>
                </div>
              </div>
              <div className="drawer-footer">
                <button 
                  type="button" 
                  className="btn-dash btn-dash-secondary"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn-dash btn-dash-primary terra"
                >
                  Save Subscriber
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default DashboardSubscribers;
