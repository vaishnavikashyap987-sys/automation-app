import React, { useState } from 'react';
import { useDashboard } from '../Dashboard';
import { FaSearch } from 'react-icons/fa';
const DashboardMessages = () => {
  const { messages } = useDashboard();
  const [msgTab, setMsgTab] = useState('sent');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  // Filter messages list
  const filteredMessages = messages.filter(m => {
    const matchesSearch = m.recipient.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          m.source.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
    
    // Simulate drafts filtering
    const isSent = m.status !== 'Draft';
    const matchesTab = msgTab === 'sent' ? isSent : !isSent;
    return matchesSearch && matchesStatus && matchesTab;
  });
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Opened':
        return 'badge-info';
      case 'Delivered':
        return 'badge-success';
      case 'Bounced':
        return 'badge-danger';
      case 'Clicked':
        return 'badge-success'; // Or custom status
      default:
        return 'badge-warning';
    }
  };
  return (
    <div>
      {/* Sent / Draft Sub-Tabs */}
      <div className="dashboard-tabs" style={{ marginBottom: '1rem' }}>
        <div 
          className={`dashboard-tab-item ${msgTab === 'sent' ? 'active' : ''}`}
          onClick={() => setMsgTab('sent')}
        >
          Sent
        </div>
        <div 
          className={`dashboard-tab-item ${msgTab === 'draft' ? 'active' : ''}`}
          onClick={() => setMsgTab('draft')}
        >
          Draft
        </div>
      </div>
      {/* Toolbar Controls */}
      <div className="toolbar-controls">
        <div className="toolbar-left">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon-inside" />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search recipients or subjects..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Opened">Opened</option>
            <option value="Delivered">Delivered</option>
            <option value="Bounced">Bounced</option>
            <option value="Clicked">Clicked</option>
          </select>
        </div>
      </div>
      {/* Messages Table (matching the 1st screenshot layout) */}
      <div className="table-responsive">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Subject</th>
              <th>Source</th>
              <th>Recipient</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredMessages.length > 0 ? (
              filteredMessages.map((m, idx) => (
                <tr key={idx}>
                  <td>{m.date}</td>
                  <td>{m.subject}</td>
                  <td>
                    {/* Mock link text matching screenshot style */}
                    <a href={`#source-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.8rem' }}>&#9993;</span> {m.source}
                    </a>
                  </td>
                  <td><a href={`mailto:${m.recipient}`}>{m.recipient}</a></td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(m.status)}`}>
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                  No messages found matching search criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default DashboardMessages;
