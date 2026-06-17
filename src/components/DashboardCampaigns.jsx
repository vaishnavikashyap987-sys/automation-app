import React, { useState } from 'react';
import { useDashboard } from '../Dashboard';
import { FaPlus, FaSearch, FaEnvelope, FaSms, FaPaperPlane } from 'react-icons/fa';
const DashboardCampaigns = () => {
  const { campaigns, templates, addCampaign, subscribers } = useDashboard();
  
  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  
  // Wizard Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    subject: '',
    type: 'Email',
    segment: 'All Subscribers',
    templateId: 'ndvi-report'
  });
  const handleCreateCampaign = () => {
    // Determine target contacts count based on segment selection
    let targetCount = subscribers.length;
    if (newCampaign.segment !== 'All Subscribers') {
      targetCount = Math.floor(subscribers.length * 0.4); // mock subset
    }
    const campaignObj = {
      id: campaigns.length + 1,
      name: newCampaign.name || 'Untitled UAV Survey Broadcast',
      subject: newCampaign.subject || 'Updated UAV Telemetry Data',
      type: newCampaign.type,
      status: 'Sent',
      sent: targetCount,
      opens: Math.floor(targetCount * 0.65), // simulated open rate
      clicks: Math.floor(targetCount * 0.18), // simulated click rate
      bounces: 0,
      created: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    addCampaign(campaignObj);
    setIsModalOpen(false);
    // Reset wizard
    setWizardStep(1);
    setNewCampaign({
      name: '',
      subject: '',
      type: 'Email',
      segment: 'All Subscribers',
      templateId: 'ndvi-report'
    });
  };
  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All' || c.type === typeFilter;
    return matchesSearch && matchesType;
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
              placeholder="Search campaigns..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="filter-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Email">Email</option>
            <option value="SMS">SMS</option>
          </select>
        </div>
        <div className="toolbar-right">
          <button 
            className="btn-dash btn-dash-primary aqua"
            onClick={() => setIsModalOpen(true)}
          >
            <FaPlus /> New Campaign
          </button>
        </div>
      </div>
      {/* Campaigns List Table */}
      <div className="table-responsive">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Campaign Name</th>
              <th>Subject / Snippet</th>
              <th>Type</th>
              <th>Status</th>
              <th>Sent</th>
              <th>Unique Opens</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredCampaigns.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.name}</strong></td>
                <td>{c.subject || 'N/A'}</td>
                <td>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    {c.type === 'Email' ? <FaEnvelope style={{ color: '#0ea5e9' }} /> : <FaSms style={{ color: '#10b981' }} />}
                    {c.type}
                  </span>
                </td>
                <td>
                  <span className={`badge ${c.status === 'Sent' ? 'badge-success' : 'badge-warning'}`}>
                    {c.status}
                  </span>
                </td>
                <td>{c.sent}</td>
                <td>{c.opens} ({c.sent > 0 ? ((c.opens / c.sent) * 100).toFixed(0) : 0}%)</td>
                <td>{c.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Campaign Creator Wizard Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-header">
              <h3 className="modal-title">Create New Campaign</h3>
              <button 
                className="drawer-close-btn"
                onClick={() => setIsModalOpen(false)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              {/* Steps Indicator */}
              <div className="wizard-steps">
                <div className={`wizard-step ${wizardStep >= 1 ? 'active' : ''} ${wizardStep > 1 ? 'completed' : ''}`}>1</div>
                <div className={`wizard-step ${wizardStep >= 2 ? 'active' : ''} ${wizardStep > 2 ? 'completed' : ''}`}>2</div>
                <div className={`wizard-step ${wizardStep >= 3 ? 'active' : ''} ${wizardStep > 3 ? 'completed' : ''}`}>3</div>
                <div className={`wizard-step ${wizardStep === 4 ? 'active' : ''}`}>4</div>
              </div>
              {/* Step 1: Campaign details */}
              {wizardStep === 1 && (
                <div>
                  <h4 style={{ marginBottom: '1rem' }}>Step 1: Campaign Info</h4>
                  <div className="form-group">
                    <label className="form-label">Campaign Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="e.g. Winter Wheat Survey Reports"
                      value={newCampaign.name}
                      onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Channel Type</label>
                    <select 
                      className="form-control"
                      value={newCampaign.type}
                      onChange={(e) => setNewCampaign({ ...newCampaign, type: e.target.value })}
                    >
                      <option value="Email">Email Broadcast</option>
                      <option value="SMS">SMS Notification</option>
                    </select>
                  </div>
                </div>
              )}
              {/* Step 2: Choose Audience */}
              {wizardStep === 2 && (
                <div>
                  <h4 style={{ marginBottom: '1rem' }}>Step 2: Choose Audience Segment</h4>
                  <div className="form-group">
                    <label className="form-label">Target List Segment</label>
                    <select 
                      className="form-control"
                      value={newCampaign.segment}
                      onChange={(e) => setNewCampaign({ ...newCampaign, segment: e.target.value })}
                    >
                      <option value="All Subscribers">All Subscribers ({subscribers.length} contacts)</option>
                      <option value="Soil Moisture Alerts">Agricultural Leads (Soil moisture scans)</option>
                      <option value="Turbidity Monitors">Water Quality Partners (Turbidity metrics)</option>
                    </select>
                  </div>
                  {newCampaign.type === 'Email' && (
                    <div className="form-group">
                      <label className="form-label">Email Subject Line</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="e.g. terrAqua: New Multispectral Mapping Data Available"
                        value={newCampaign.subject}
                        onChange={(e) => setNewCampaign({ ...newCampaign, subject: e.target.value })}
                      />
                    </div>
                  )}
                </div>
              )}
              {/* Step 3: Select Template */}
              {wizardStep === 3 && (
                <div>
                  <h4 style={{ marginBottom: '1rem' }}>Step 3: Select Email Template</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {templates.map(t => (
                      <div 
                        key={t.id} 
                        style={{
                          border: newCampaign.templateId === t.id ? '2px solid #0ea5e9' : '1px solid #cbd5e1',
                          backgroundColor: newCampaign.templateId === t.id ? '#f0f9ff' : '#ffffff',
                          padding: '1rem',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                        onClick={() => setNewCampaign({ ...newCampaign, templateId: t.id })}
                      >
                        <strong style={{ display: 'block' }}>{t.name}</strong>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{t.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Step 4: Review and launch */}
              {wizardStep === 4 && (
                <div>
                  <h4 style={{ marginBottom: '1rem' }}>Step 4: Review & Launch Campaign</h4>
                  <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                    <p style={{ margin: '0.4rem 0' }}><strong>Name:</strong> {newCampaign.name || 'Untitled'}</p>
                    <p style={{ margin: '0.4rem 0' }}><strong>Type:</strong> {newCampaign.type}</p>
                    <p style={{ margin: '0.4rem 0' }}><strong>Segment:</strong> {newCampaign.segment}</p>
                    {newCampaign.type === 'Email' && (
                      <>
                        <p style={{ margin: '0.4rem 0' }}><strong>Subject:</strong> {newCampaign.subject || 'N/A'}</p>
                        <p style={{ margin: '0.4rem 0' }}><strong>Template:</strong> {templates.find(t => t.id === newCampaign.templateId)?.name}</p>
                      </>
                    )}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '1rem' }}>
                    Clicking send will simulate immediate broadcast to all matching contacts in the selected list.
                  </p>
                </div>
              )}
            </div>
            <div className="modal-footer">
              {wizardStep > 1 && (
                <button 
                  className="btn-dash btn-dash-secondary"
                  onClick={() => setWizardStep(wizardStep - 1)}
                >
                  Back
                </button>
              )}
              {wizardStep < 4 ? (
                <button 
                  className="btn-dash btn-dash-primary aqua"
                  onClick={() => setWizardStep(wizardStep + 1)}
                  disabled={wizardStep === 1 && !newCampaign.name}
                >
                  Next
                </button>
              ) : (
                <button 
                  className="btn-dash btn-dash-primary terra"
                  onClick={handleCreateCampaign}
                >
                  <FaPaperPlane /> Launch Campaign
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default DashboardCampaigns;
