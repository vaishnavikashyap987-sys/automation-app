import React, { useState } from 'react';
import { useDashboard } from '../Dashboard';
import { FaPlay, FaPause, FaPlus, FaTrash } from 'react-icons/fa';

const AutomationBuilder = () => {
  const { workflows, setWorkflows } = useDashboard();
  const [selectedFlowId, setSelectedFlowId] = useState(workflows[0]?.id || '');
  const [isNewFlowModalOpen, setIsNewFlowModalOpen] = useState(false);
  const [newFlowName, setNewFlowName] = useState('');

  const activeFlow = workflows.find(f => f.id === selectedFlowId) || workflows[0];

  const handleToggleActive = (id) => {
    setWorkflows(workflows.map(f => f.id === id ? { ...f, active: !f.active } : f));
  };

  const handleCreateFlow = (e) => {
    e.preventDefault();
    if (!newFlowName) return;
    const flowObj = {
      id: `flow-${Date.now()}`,
      name: newFlowName,
      active: true,
      nodes: [
        { id: 'n1', type: 'trigger', label: 'Define Threshold Trigger', x: 80, y: 150 },
        { id: 'n2', type: 'action', label: 'Queue Notification Alert', x: 300, y: 150 }
      ]
    };
    setWorkflows([...workflows, flowObj]);
    setSelectedFlowId(flowObj.id);
    setNewFlowName('');
    setIsNewFlowModalOpen(false);
  };

  const handleDeleteFlow = (id) => {
    if (workflows.length <= 1) {
      alert('You must keep at least one trigger workflow.');
      return;
    }
    if (window.confirm('Delete this trigger automation workflow?')) {
      const nextFlows = workflows.filter(f => f.id !== id);
      setWorkflows(nextFlows);
      setSelectedFlowId(nextFlows[0].id);
    }
  };

  const handleAddActionNode = () => {
    if (!activeFlow) return;
    const nodeCount = activeFlow.nodes.length;
    const lastNode = activeFlow.nodes[nodeCount - 1];
    const newNode = {
      id: `n-${Date.now()}`,
      type: 'action',
      label: 'Secondary SMS Alert Dispatch',
      x: lastNode.x + 180,
      y: lastNode.y + (Math.random() > 0.5 ? 50 : -50)
    };
    
    setWorkflows(workflows.map(f => {
      if (f.id === activeFlow.id) {
        return { ...f, nodes: [...f.nodes, newNode] };
      }
      return f;
    }));
  };

  return (
    <div className="automation-builder-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Top Controls Toolbar */}
      <div className="toolbar-controls">
        <div className="toolbar-left">
          <select 
            className="filter-select" 
            style={{ minWidth: '240px', backgroundColor: '#111827', color: '#e2e8f0', border: '1px solid #1e293b' }}
            value={selectedFlowId}
            onChange={(e) => setSelectedFlowId(e.target.value)}
          >
            {workflows.map(f => (
              <option key={f.id} value={f.id}>{f.name} ({f.active ? 'Active' : 'Paused'})</option>
            ))}
          </select>
          <button 
            className="btn-dash btn-dash-secondary"
            onClick={() => handleToggleActive(selectedFlowId)}
            style={{ border: '1px solid #1e293b', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            {activeFlow?.active ? <FaPause style={{ color: '#f59e0b' }} /> : <FaPlay style={{ color: '#10b981' }} />}
            {activeFlow?.active ? 'Pause Workflow' : 'Activate Workflow'}
          </button>
        </div>
        <div className="toolbar-right">
          <button 
            className="btn-dash btn-dash-primary aqua"
            onClick={() => setIsNewFlowModalOpen(true)}
          >
            <FaPlus /> New Flow
          </button>
          <button 
            className="btn-dash btn-dash-danger"
            style={{ backgroundColor: '#ef4444' }}
            onClick={() => handleDeleteFlow(selectedFlowId)}
          >
            <FaTrash /> Delete
          </button>
        </div>
      </div>

      {/* Main Designer Grid Layout */}
      <div className="developer-section">
        
        {/* Left: Designer canvas grid */}
        <div className="dev-card" style={{ padding: 0, overflow: 'hidden', border: '1px solid #1e293b', backgroundColor: '#070b13' }}>
          <div 
            style={{ 
              padding: '1.25rem 1.5rem', 
              borderBottom: '1px solid #1e293b', 
              margin: 0, 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}
          >
            <span>Visual Flow Canvas: <strong style={{ color: '#e2e8f0' }}>{activeFlow?.name}</strong></span>
            <span style={{ fontSize: '0.8rem', color: activeFlow?.active ? '#10b981' : '#64748b', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span 
                style={{ 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  backgroundColor: activeFlow?.active ? '#10b981' : '#64748b', 
                  boxShadow: activeFlow?.active ? '0 0 8px #10b981' : 'none' 
                }}
              ></span>
              {activeFlow?.active ? 'Live Triggers' : 'Deactivated'}
            </span>
          </div>

          <div 
            style={{ 
              width: '100%', 
              height: '380px', 
              position: 'relative', 
              overflow: 'auto',
              backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              backgroundColor: '#070b13'
            }}
          >
            {/* SVG Connecting Paths */}
            {activeFlow && (
              <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                {activeFlow.nodes.map((node, idx) => {
                  if (idx === 0) return null;
                  const prevNode = activeFlow.nodes[idx - 1];
                  const x1 = prevNode.x + 140;
                  const y1 = prevNode.y + 35;
                  const x2 = node.x;
                  const y2 = node.y + 35;

                  return (
                    <g key={`path-${idx}`}>
                      <path 
                        d={`M ${x1} ${y1} C ${(x1+x2)/2} ${y1}, ${(x1+x2)/2} ${y2}, ${x2} ${y2}`} 
                        fill="none" 
                        stroke={activeFlow.active ? '#0ea5e9' : '#1e293b'} 
                        strokeWidth="2" 
                      />
                      <polygon 
                        points={`${x2-6},${y2-4} ${x2},${y2} ${x2-6},${y2+4}`} 
                        fill={activeFlow.active ? '#0ea5e9' : '#1e293b'} 
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Render Nodes */}
            {activeFlow?.nodes.map((node) => {
              const borderCol = node.type === 'trigger' ? 'rgba(16, 185, 129, 0.3)' : node.type === 'delay' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(168, 85, 247, 0.3)';
              const bgCol = node.type === 'trigger' ? 'rgba(16, 185, 129, 0.08)' : node.type === 'delay' ? 'rgba(245, 158, 11, 0.08)' : 'rgba(168, 85, 247, 0.08)';
              const badgeCol = node.type === 'trigger' ? '#10b981' : node.type === 'delay' ? '#f59e0b' : '#a855f7';

              return (
                <div 
                  key={node.id} 
                  style={{
                    position: 'absolute',
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    width: '140px',
                    backgroundColor: bgCol,
                    border: `1px solid ${borderCol}`,
                    borderRadius: '8px',
                    padding: '0.85rem',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 10
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span 
                      style={{ 
                        fontSize: '0.65rem', 
                        fontWeight: 700, 
                        color: badgeCol, 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.05em' 
                      }}
                    >
                      {node.type}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#e2e8f0', fontWeight: 500, lineHeight: '1.3' }}>
                    {node.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Configurator Side panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="dev-card">
            <div className="dev-card-title">Flow Configurator</div>
            <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: '1.4', marginBottom: '1.25rem' }}>
              Add alerts and procedures to this execution tree. Breakdowns or alert events trigger connected lists instantly.
            </p>
            <button 
              type="button" 
              className="btn-dash btn-dash-primary aqua"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={handleAddActionNode}
              disabled={!activeFlow?.active}
            >
              <FaPlus /> Add Action Node
            </button>
          </div>

          <div className="dev-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div className="dev-card-title">Live Log Activity</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span style={{ color: '#94a3b8' }}>Total Executions:</span>
              <strong style={{ color: '#cbd5e1' }}>1,842</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span style={{ color: '#94a3b8' }}>Connected Nodes:</span>
              <strong style={{ color: '#10b981' }}>5 active UAVs</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span style={{ color: '#94a3b8' }}>Alert Delivery:</span>
              <strong style={{ color: '#10b981' }}>100%</strong>
            </div>
          </div>

        </div>

      </div>

      {/* New Flow Modal Dialog */}
      {isNewFlowModalOpen && (
        <div className="modal-overlay" onClick={() => setIsNewFlowModalOpen(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ backgroundColor: '#111827', border: '1px solid #1e293b' }}>
            <div className="modal-header" style={{ borderBottom: '1px solid #1e293b' }}>
              <h3 className="modal-title" style={{ color: '#e2e8f0' }}>Create Automation Trigger</h3>
              <button className="drawer-close-btn" onClick={() => setIsNewFlowModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleCreateFlow}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label" style={{ color: '#94a3b8' }}>Trigger Workflow Name</label>
                  <input 
                    type="text" 
                    className="form-control"
                    style={{ backgroundColor: '#070b13', color: '#e2e8f0', border: '1px solid #1e293b' }}
                    required 
                    placeholder="e.g. High Heat Alert Dispatch"
                    value={newFlowName}
                    onChange={(e) => setNewFlowName(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer" style={{ borderTop: '1px solid #1e293b' }}>
                <button type="button" className="btn-dash btn-dash-secondary" onClick={() => setIsNewFlowModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-dash btn-dash-primary aqua">Create Flow</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AutomationBuilder;
