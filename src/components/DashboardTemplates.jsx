import React, { useState } from 'react';
import { useDashboard } from '../Dashboard';
import { FaPlus, FaSearch, FaTrash, FaFileAlt } from 'react-icons/fa';

const DashboardTemplates = () => {
  const { templates, setTemplates } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    desc: '',
    type: 'Email'
  });

  const handleCreateOrUpdate = (e) => {
    e.preventDefault();
    if (!newTemplate.name || !newTemplate.desc) return;

    if (editingTemplate) {
      setTemplates(templates.map(t => t.id === editingTemplate.id ? { ...t, ...newTemplate } : t));
    } else {
      const templateObj = {
        id: `template-${Date.now()}`,
        name: newTemplate.name,
        desc: newTemplate.desc,
        type: newTemplate.type
      };
      setTemplates([...templates, templateObj]);
    }

    setIsDrawerOpen(false);
    setEditingTemplate(null);
    setNewTemplate({ name: '', desc: '', type: 'Email' });
  };

  const handleEditClick = (template) => {
    setEditingTemplate(template);
    setNewTemplate({
      name: template.name,
      desc: template.desc,
      type: template.type
    });
    setIsDrawerOpen(true);
  };

  const handleDeleteClick = (id) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      setTemplates(templates.filter(t => t.id !== id));
    }
  };

  const filteredTemplates = templates.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
              placeholder="Search templates..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="toolbar-right">
          <button 
            className="btn-dash btn-dash-primary aqua"
            onClick={() => {
              setEditingTemplate(null);
              setNewTemplate({ name: '', desc: '', type: 'Email' });
              setIsDrawerOpen(true);
            }}
          >
            <FaPlus /> New Template
          </button>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="templates-grid">
        {filteredTemplates.map((t) => (
          <div key={t.id} className="template-card">
            {/* Visual Preview */}
            <div className="template-preview">
              <div className="template-preview-mock">
                <div className="template-mock-header">
                  <span className="template-mock-dot" style={{ backgroundColor: '#ef4444' }}></span>
                  <span className="template-mock-dot" style={{ backgroundColor: '#f59e0b' }}></span>
                  <span className="template-mock-dot" style={{ backgroundColor: '#10b981' }}></span>
                </div>
                <div className="template-mock-body" style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div 
                    className="template-mock-line title" 
                    style={{ 
                      height: '10px', 
                      width: '70%', 
                      backgroundColor: t.id.includes('water') ? '#0ea5e9' : t.id.includes('ndvi') ? '#10b981' : '#94a3b8' 
                    }}
                  ></div>
                  <div className="template-mock-line" style={{ height: '6px', backgroundColor: '#f1f5f9' }}></div>
                  <div className="template-mock-line" style={{ height: '6px', backgroundColor: '#f1f5f9' }}></div>
                  <div className="template-mock-line half" style={{ height: '6px', width: '50%', backgroundColor: '#f1f5f9' }}></div>
                </div>
              </div>
            </div>

            {/* Template Info & Actions */}
            <div className="template-card-info">
              <div>
                <div className="template-name" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                  <FaFileAlt style={{ color: t.type === 'SMS' ? '#10b981' : '#0ea5e9' }} />
                  {t.name}
                </div>
                <div className="template-desc">{t.desc}</div>
              </div>
              <div className="template-actions" style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', marginTop: '0.75rem' }}>
                <button 
                  className="btn-dash btn-dash-secondary" 
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                  onClick={() => handleEditClick(t)}
                >
                  Edit
                </button>
                <button 
                  className="btn-dash btn-dash-danger" 
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', backgroundColor: '#ef4444', color: '#ffffff' }}
                  onClick={() => handleDeleteClick(t.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-out Drawer */}
      {isDrawerOpen && (
        <div className="side-drawer-backdrop" onClick={() => setIsDrawerOpen(false)}>
          <div className="side-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 className="drawer-title">{editingTemplate ? 'Edit Template' : 'Create New Template'}</h3>
              <button 
                className="drawer-close-btn"
                onClick={() => setIsDrawerOpen(false)}
              >
                &times;
              </button>
            </div>
            <form onSubmit={handleCreateOrUpdate} style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 70px)' }}>
              <div className="drawer-body">
                <div className="form-group">
                  <label className="form-label">Template Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g. Winter Wheat Harvest Alert"
                    required
                    value={newTemplate.name}
                    onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea 
                    className="form-control form-control-textarea" 
                    placeholder="Describe this template's use case..."
                    required
                    value={newTemplate.desc}
                    onChange={(e) => setNewTemplate({ ...newTemplate, desc: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Template Type</label>
                  <select 
                    className="form-control"
                    value={newTemplate.type}
                    onChange={(e) => setNewTemplate({ ...newTemplate, type: e.target.value })}
                  >
                    <option value="Email">Email Template</option>
                    <option value="SMS">SMS Notification</option>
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
                  className="btn-dash btn-dash-primary aqua"
                >
                  {editingTemplate ? 'Save Changes' : 'Create Template'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardTemplates;
