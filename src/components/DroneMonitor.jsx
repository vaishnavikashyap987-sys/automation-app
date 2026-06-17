import React, { useState, useEffect } from 'react';
import { useDashboard } from '../Dashboard';
import { FaBatteryThreeQuarters, FaSlidersH, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';

const DroneMonitor = () => {
  const { drones, setDrones, thresholds, setThresholds } = useDashboard();
  const [selectedDroneId, setSelectedDroneId] = useState(drones[0]?.id || '');

  // Simulate real-time telemetry fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setDrones(prevDrones => 
        prevDrones.map(d => {
          if (d.status !== 'Active') return d;
          const moistureDiff = (Math.random() - 0.5) * 0.4;
          const turbidityDiff = (Math.random() - 0.5) * 0.3;
          const newMoisture = d.soilMoisture ? Math.max(5, Math.min(50, +(d.soilMoisture + moistureDiff).toFixed(1))) : null;
          const newTurbidity = d.turbidity ? Math.max(1, Math.min(25, +(d.turbidity + turbidityDiff).toFixed(1))) : null;
          const newBattery = Math.max(1, d.battery - (Math.random() > 0.8 ? 1 : 0));

          return {
            ...d,
            soilMoisture: newMoisture,
            turbidity: newTurbidity,
            battery: newBattery
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [setDrones]);

  const selectedDrone = drones.find(d => d.id === selectedDroneId) || drones[0];

  const isMoistureAlert = selectedDrone?.soilMoisture !== null && selectedDrone?.soilMoisture < thresholds.soilMoistureMin;
  const isTurbidityAlert = selectedDrone?.turbidity !== null && selectedDrone?.turbidity > thresholds.turbidityMax;

  return (
    <div className="drone-monitor-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Top Banner Alert System */}
      {(isMoistureAlert || isTurbidityAlert) && (
        <div 
          className="alert-banner" 
          style={{
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(239, 68, 68, 0.02))',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            borderRadius: '8px',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            boxShadow: '0 4px 15px rgba(239, 68, 68, 0.05)'
          }}
        >
          <FaExclamationTriangle style={{ color: '#ef4444', fontSize: '1.4rem' }} />
          <div>
            <h4 style={{ color: '#fca5a5', margin: 0, fontWeight: 600, fontSize: '0.95rem' }}>Active Environmental Telemetry Alert</h4>
            <p style={{ color: '#cbd5e1', margin: '0.2rem 0 0 0', fontSize: '0.85rem', lineHeight: '1.4' }}>
              {isMoistureAlert && `Critical dry soil detected by ${selectedDrone?.name} (${selectedDrone?.soilMoisture}% < ${thresholds.soilMoistureMin}%). `}
              {isTurbidityAlert && `High water turbidity hazard detected by ${selectedDrone?.name} (${selectedDrone?.turbidity} NTU > ${thresholds.turbidityMax} NTU).`}
            </p>
          </div>
        </div>
      )}

      {/* Main Layout Grid */}
      <div className="developer-section">
        
        {/* Left Column: UAV Map & Selection */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* SVG Telemetry Map */}
          <div className="dev-card" style={{ position: 'relative', overflow: 'hidden', minHeight: '380px' }}>
            <div className="dev-card-title">
              <span>UAV Live Environmental Scanning Grid</span>
              <span className="badge badge-info" style={{ backgroundColor: 'rgba(14, 165, 233, 0.12)', color: '#0ea5e9', border: '1px solid rgba(14, 165, 233, 0.25)' }}>
                GPS Vector Grid
              </span>
            </div>
            
            <div 
              style={{
                width: '100%',
                height: '280px',
                backgroundColor: '#070b13',
                border: '1px solid #1e293b',
                borderRadius: '6px',
                position: 'relative',
                backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }}
            >
              <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
                {/* Flight lines and scanning scopes */}
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(30, 41, 59, 0.3)" strokeWidth="1" />
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(30, 41, 59, 0.3)" strokeWidth="1" />
                
                <circle cx="30%" cy="45%" r="50" fill="rgba(16, 185, 129, 0.02)" stroke="rgba(16, 185, 129, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="65%" cy="60%" r="70" fill="rgba(14, 165, 233, 0.02)" stroke="rgba(14, 165, 233, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
                
                <path d="M 50,50 Q 200,150 150,220 T 400,100" fill="none" stroke="rgba(14, 165, 233, 0.15)" strokeWidth="1.5" strokeDasharray="5 5" />
                
                {drones.map((d, index) => {
                  if (d.status !== 'Active') return null;
                  const x = index === 0 ? '30%' : '65%';
                  const y = index === 0 ? '45%' : '60%';
                  const isSel = d.id === selectedDroneId;
                  const pulseCol = isSel ? 'rgba(14, 165, 233, 0.4)' : 'rgba(16, 185, 129, 0.3)';
                  const dotCol = isSel ? '#0ea5e9' : '#10b981';

                  return (
                    <g key={d.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedDroneId(d.id)}>
                      <circle cx={x} cy={y} r="16" fill="none" stroke={pulseCol} strokeWidth="1.5">
                        <animate attributeName="r" values="8;24" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx={x} cy={y} r="6" fill={dotCol} />
                      <text x={x} y={y} dx="12" dy="4" fill="#cbd5e1" fontSize="10" fontWeight="600">{d.name}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Quick Selector Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {drones.map(d => (
              <div 
                key={d.id}
                onClick={() => setSelectedDroneId(d.id)}
                className={`dev-card ${selectedDroneId === d.id ? 'active' : ''}`}
                style={{
                  cursor: 'pointer',
                  border: selectedDroneId === d.id ? '1px solid #0ea5e9' : '1px solid #1e293b',
                  backgroundColor: selectedDroneId === d.id ? 'rgba(14, 165, 233, 0.04)' : '#111827',
                  padding: '1.25rem',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease',
                  boxShadow: selectedDroneId === d.id ? '0 4px 15px rgba(14, 165, 233, 0.05)' : 'none',
                  marginBottom: 0
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ color: '#e2e8f0', fontSize: '0.9rem' }}>{d.name}</strong>
                  <span className={`badge ${d.status === 'Active' ? 'badge-success' : 'badge-warning'}`} style={{
                    backgroundColor: d.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: d.status === 'Active' ? '#10b981' : '#f59e0b',
                    border: `1px solid ${d.status === 'Active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`
                  }}>
                    {d.status}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.5rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <FaBatteryThreeQuarters style={{ color: d.battery > 25 ? '#10b981' : '#ef4444' }} /> {d.battery}%
                  </span>
                  <span>Alt: {d.altitude}m</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Telemetry Specs & Threshold Config */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Live Sensor Values */}
          <div className="dev-card">
            <div className="dev-card-title">Live Sensor Payload</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '0.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                  <span style={{ color: '#94a3b8' }}>Battery Life</span>
                  <strong style={{ color: '#e2e8f0' }}>{selectedDrone?.battery}%</strong>
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: '#1e293b', borderRadius: '3px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: `${selectedDrone?.battery}%`, 
                      height: '100%', 
                      background: selectedDrone?.battery > 25 ? 'linear-gradient(90deg, #10b981, #34d399)' : 'linear-gradient(90deg, #ef4444, #f87171)',
                      borderRadius: '3px'
                    }}
                  ></div>
                </div>
              </div>

              {/* Moisture Display */}
              <div 
                style={{
                  border: '1px solid #1e293b',
                  borderRadius: '6px',
                  padding: '1rem',
                  backgroundColor: '#0c101b',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem'
                }}
              >
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.03em' }}>SOIL MOISTURE LEVEL</span>
                {selectedDrone?.soilMoisture !== null ? (
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                    <span style={{ fontSize: '1.6rem', fontWeight: 700, color: isMoistureAlert ? '#ef4444' : '#10b981' }}>
                      {selectedDrone?.soilMoisture}%
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Volumetric H₂O</span>
                  </div>
                ) : (
                  <span style={{ color: '#64748b', fontSize: '0.85rem', fontStyle: 'italic' }}>Sensor Inactive (Charging)</span>
                )}
                {selectedDrone?.soilMoisture !== null && (
                  <span style={{ 
                    fontSize: '0.75rem', 
                    color: isMoistureAlert ? '#fca5a5' : '#86efac', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.25rem',
                    marginTop: '0.2rem'
                  }}>
                    {isMoistureAlert ? <FaExclamationTriangle /> : <FaCheckCircle />}
                    {isMoistureAlert ? `Below minimum Limit (< ${thresholds.soilMoistureMin}%)` : 'Soil moisture level safe'}
                  </span>
                )}
              </div>

              {/* Turbidity Display */}
              <div 
                style={{
                  border: '1px solid #1e293b',
                  borderRadius: '6px',
                  padding: '1rem',
                  backgroundColor: '#0c101b',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem'
                }}
              >
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, letterSpacing: '0.03em' }}>WATER TURBIDITY (INDEX)</span>
                {selectedDrone?.turbidity !== null ? (
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                    <span style={{ fontSize: '1.6rem', fontWeight: 700, color: isTurbidityAlert ? '#ef4444' : '#0ea5e9' }}>
                      {selectedDrone?.turbidity} NTU
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Light Scattering</span>
                  </div>
                ) : (
                  <span style={{ color: '#64748b', fontSize: '0.85rem', fontStyle: 'italic' }}>Sensor Inactive (Charging)</span>
                )}
                {selectedDrone?.turbidity !== null && (
                  <span style={{ 
                    fontSize: '0.75rem', 
                    color: isTurbidityAlert ? '#fca5a5' : '#7dd3fc', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.25rem',
                    marginTop: '0.2rem'
                  }}>
                    {isTurbidityAlert ? <FaExclamationTriangle /> : <FaCheckCircle />}
                    {isTurbidityAlert ? `Above safety maximum (> ${thresholds.turbidityMax} NTU)` : 'Water quality normal'}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Threshold Sliders */}
          <div className="dev-card">
            <div className="dev-card-title" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <FaSlidersH style={{ color: '#0ea5e9' }} /> Alert Limit Margins
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '0.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: '#94a3b8' }}>Min Soil Moisture</span>
                  <strong style={{ color: '#10b981' }}>{thresholds.soilMoistureMin}%</strong>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="30" 
                  step="0.5"
                  className="form-control"
                  style={{ padding: 0, height: '4px', cursor: 'pointer', appearance: 'none', backgroundColor: '#1e293b', outline: 'none' }}
                  value={thresholds.soilMoistureMin}
                  onChange={(e) => setThresholds({ ...thresholds, soilMoistureMin: parseFloat(e.target.value) })}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: '#94a3b8' }}>Max Turbidity</span>
                  <strong style={{ color: '#0ea5e9' }}>{thresholds.turbidityMax} NTU</strong>
                </div>
                <input 
                  type="range" 
                  min="3" 
                  max="15" 
                  step="0.5"
                  className="form-control"
                  style={{ padding: 0, height: '4px', cursor: 'pointer', appearance: 'none', backgroundColor: '#1e293b', outline: 'none' }}
                  value={thresholds.turbidityMax}
                  onChange={(e) => setThresholds({ ...thresholds, turbidityMax: parseFloat(e.target.value) })}
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default DroneMonitor;
