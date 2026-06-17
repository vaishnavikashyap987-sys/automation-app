import React, { useState, useEffect } from 'react';
import { useDashboard } from '../Dashboard';
import { 
  FaPaperPlane, FaEnvelopeOpen, FaMousePointer, FaExclamationTriangle,
  FaArrowUp, FaArrowDown, FaCheckCircle, FaUsers, FaClock,
  FaChartLine, FaEye, FaRegCalendarAlt, FaBullhorn, FaLayerGroup
} from 'react-icons/fa';

const DashboardOverview = () => {
  const { messages, subscribers, campaigns } = useDashboard();
  const [reportTab, setReportTab] = useState('overview');
  const [timeFilter, setTimeFilter] = useState('24h');
  const [hoveredBar, setHoveredBar] = useState(null);
  const [animatedBars, setAnimatedBars] = useState(false);
  const [hoveredDonut, setHoveredDonut] = useState(null);

  // Animate bars on mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedBars(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Mock Opens detail data
  const opensDetails = [
    { email: 'jayda14@yahoo.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:05', count: 3 },
    { email: 'stanley07@keebler.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:06', count: 2 },
    { email: 'rhilpert@gmail.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:07', count: 2 },
    { email: 'lubowitz.megane@hotmail.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:08', count: 2 },
    { email: 'novella75@hotmail.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:08', count: 2 },
    { email: 'lyda.reinger@yahoo.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:10', count: 2 },
    { email: 'lind.peggie@hotmail.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:12', count: 4 },
    { email: 'wpaucek@yahoo.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:12', count: 3 },
    { email: 'amy.zulauf@kohler.org', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:13', count: 2 },
    { email: 'raina.hermann@hotmail.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:14', count: 3 },
    { email: 'art.bednar@hotmail.com', subject: 'JavaScript Error Tracking has arrived!', opened: '2020-01-22 09:41:14', count: 2 },
  ];

  // Bar chart data — monthly summary for a cleaner look
  const barChartData = [
    { label: 'Jan', value: 580, sent: 820 },
    { label: 'Feb', value: 420, sent: 710 },
    { label: 'Mar', value: 350, sent: 580 },
    { label: 'Apr', value: 480, sent: 720 },
    { label: 'May', value: 390, sent: 650 },
    { label: 'Jun', value: 520, sent: 780 },
    { label: 'Jul', value: 610, sent: 850 },
    { label: 'Aug', value: 450, sent: 690 },
    { label: 'Sep', value: 540, sent: 760 },
    { label: 'Oct', value: 380, sent: 620 },
    { label: 'Nov', value: 490, sent: 730 },
    { label: 'Dec', value: 570, sent: 810 },
  ];

  // Donut chart data
  const donutData = [
    { label: 'Opened', value: 45, color: '#0ea5e9' },
    { label: 'Clicked', value: 20, color: '#10b981' },
    { label: 'Bounced', value: 5, color: '#ef4444' },
    { label: 'Pending', value: 30, color: '#f59e0b' },
  ];

  // Subscriber growth area chart data
  const growthData = [
    { month: 'Jan', value: 120 },
    { month: 'Feb', value: 180 },
    { month: 'Mar', value: 250 },
    { month: 'Apr', value: 310 },
    { month: 'May', value: 380 },
    { month: 'Jun', value: 460 },
    { month: 'Jul', value: 520 },
    { month: 'Aug', value: 590 },
    { month: 'Sep', value: 680 },
    { month: 'Oct', value: 750 },
    { month: 'Nov', value: 830 },
    { month: 'Dec', value: 920 },
  ];

  // Recent activity feed
  const recentActivity = [
    { icon: <FaPaperPlane />, text: 'NDVI Report campaign sent to 120 subscribers', time: '2 hours ago', color: '#0ea5e9' },
    { icon: <FaUsers />, text: '15 new subscribers joined this week', time: '5 hours ago', color: '#10b981' },
    { icon: <FaEye />, text: 'Water Turbidity Alert reached 96% open rate', time: '1 day ago', color: '#f59e0b' },
    { icon: <FaBullhorn />, text: 'Pre-flight Safety campaign moved to draft', time: '2 days ago', color: '#8b5cf6' },
    { icon: <FaCheckCircle />, text: 'Email deliverability score improved to 98.2%', time: '3 days ago', color: '#10b981' },
  ];

  // Calculate totals
  const totalSent = campaigns.reduce((acc, c) => acc + c.sent, 0) || 2556;
  const totalOpens = campaigns.reduce((acc, c) => acc + c.opens, 0) || 1394;
  const openRate = ((totalOpens / totalSent) * 100).toFixed(1);
  const clickRate = 7.9;
  const bounceRate = 0.3;

  const reportTabsList = [
    { id: 'overview', label: 'Overview' },
    { id: 'recipients', label: 'Recipients' },
    { id: 'opens', label: 'Opens' },
    { id: 'clicks', label: 'Clicks' },
    { id: 'bounces', label: 'Bounces' },
    { id: 'unsubscribes', label: 'Unsubscribes' },
  ];

  // ---- Bar chart SVG calculations ----
  const maxBarValue = Math.max(...barChartData.map(d => Math.max(d.value, d.sent)));
  const svgWidth = 700;
  const svgHeight = 260;
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 25;
  const paddingBottom = 45;
  const chartWidth = svgWidth - paddingLeft - paddingRight;
  const chartHeight = svgHeight - paddingTop - paddingBottom;
  const groupWidth = chartWidth / barChartData.length;
  const barW = groupWidth * 0.32;
  const barGap = groupWidth * 0.06;

  // ---- Donut chart calculations ----
  const donutTotal = donutData.reduce((a, d) => a + d.value, 0);
  const donutRadius = 80;
  const donutInner = 55;
  const donutCx = 110;
  const donutCy = 110;

  const getDonutPath = (startAngle, endAngle, outerR, innerR) => {
    const toRad = (a) => (a - 90) * Math.PI / 180;
    const x1 = donutCx + outerR * Math.cos(toRad(startAngle));
    const y1 = donutCy + outerR * Math.sin(toRad(startAngle));
    const x2 = donutCx + outerR * Math.cos(toRad(endAngle));
    const y2 = donutCy + outerR * Math.sin(toRad(endAngle));
    const x3 = donutCx + innerR * Math.cos(toRad(endAngle));
    const y3 = donutCy + innerR * Math.sin(toRad(endAngle));
    const x4 = donutCx + innerR * Math.cos(toRad(startAngle));
    const y4 = donutCy + innerR * Math.sin(toRad(startAngle));
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4} ${y4} Z`;
  };

  // ---- Area chart calculations ----
  const areaMaxVal = Math.max(...growthData.map(d => d.value));
  const areaSvgW = 700;
  const areaSvgH = 200;
  const areaPL = 45;
  const areaPR = 15;
  const areaPT = 20;
  const areaPB = 40;
  const areaChartW = areaSvgW - areaPL - areaPR;
  const areaChartH = areaSvgH - areaPT - areaPB;

  const getAreaPoints = () => {
    return growthData.map((d, i) => {
      const x = areaPL + (i / (growthData.length - 1)) * areaChartW;
      const y = areaPT + areaChartH - (d.value / areaMaxVal) * areaChartH;
      return { x, y };
    });
  };

  const areaPoints = getAreaPoints();
  const linePath = areaPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = linePath + ` L ${areaPoints[areaPoints.length - 1].x} ${areaPT + areaChartH} L ${areaPoints[0].x} ${areaPT + areaChartH} Z`;

  // Bar color helpers - 2 colors like reference image
  const barColors = {
    sent: { top: '#1e3a5f', bottom: '#2d5a8e' },
    opens: { top: '#f59e0b', bottom: '#fbbf24' },
  };

  return (
    <div className="overview-wrapper">
      {/* Tab Navigation */}
      <div className="dashboard-tabs">
        {reportTabsList.map(tab => (
          <div 
            key={tab.id} 
            className={`dashboard-tab-item ${reportTab === tab.id ? 'active' : ''}`}
            onClick={() => setReportTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>

      {/* Overview Tab Content */}
      {reportTab === 'overview' && (
        <>
          {/* Metric Cards with colored accent borders */}
          <div className="metrics-grid enhanced">
            <div className="metric-card enhanced emerald-accent">
              <div className="metric-accent-bar emerald"></div>
              <div className="metric-card-body">
                <div className="metric-card-left">
                  <span className="metric-title">Total Sent</span>
                  <span className="metric-value">{totalSent.toLocaleString()}</span>
                  <span className="metric-trend up"><FaArrowUp /> 12.5% vs last month</span>
                </div>
                <div className="metric-card-icon emerald">
                  <FaPaperPlane />
                </div>
              </div>
            </div>
            <div className="metric-card enhanced aqua-accent">
              <div className="metric-accent-bar aqua"></div>
              <div className="metric-card-body">
                <div className="metric-card-left">
                  <span className="metric-title">Open Rate</span>
                  <span className="metric-value">{openRate}%</span>
                  <span className="metric-trend up"><FaArrowUp /> 3.2% vs last month</span>
                </div>
                <div className="metric-card-icon aqua">
                  <FaEnvelopeOpen />
                </div>
              </div>
            </div>
            <div className="metric-card enhanced amber-accent">
              <div className="metric-accent-bar amber"></div>
              <div className="metric-card-body">
                <div className="metric-card-left">
                  <span className="metric-title">Click Rate</span>
                  <span className="metric-value">{clickRate}%</span>
                  <span className="metric-trend down"><FaArrowDown /> 0.8% vs last month</span>
                </div>
                <div className="metric-card-icon amber">
                  <FaMousePointer />
                </div>
              </div>
            </div>
            <div className="metric-card enhanced rose-accent">
              <div className="metric-accent-bar rose"></div>
              <div className="metric-card-body">
                <div className="metric-card-left">
                  <span className="metric-title">Bounce Rate</span>
                  <span className="metric-value">{bounceRate}%</span>
                  <span className="metric-trend up green"><FaArrowDown /> 0.1% improved</span>
                </div>
                <div className="metric-card-icon rose">
                  <FaExclamationTriangle />
                </div>
              </div>
            </div>
          </div>

          {/* Charts Row: Bar Chart + Donut Chart */}
          <div className="charts-row">
            {/* Enhanced Bar Chart */}
            <div className="chart-container-card enhanced-chart">
              <div className="chart-header">
                <div className="chart-header-left">
                  <h3 className="chart-title">Email Performance</h3>
                  <p className="chart-subtitle">Monthly sent vs. opened comparison</p>
                </div>
                <div className="chart-header-right">
                  <div className="chart-legend">
                    <span className="legend-item"><span className="legend-dot navy"></span>Sent</span>
                    <span className="legend-item"><span className="legend-dot amber"></span>Opened</span>
                  </div>
                  <select 
                    className="chart-filter-select"
                    value={timeFilter}
                    onChange={(e) => setTimeFilter(e.target.value)}
                  >
                    <option value="24h">This Year</option>
                    <option value="7d">Last 6 Months</option>
                    <option value="30d">Last Quarter</option>
                  </select>
                </div>
              </div>
              <div className="chart-body clean-bg">
                <svg className="svg-bar-chart" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
                  <defs>
                    <linearGradient id="bar-navy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1e3a5f" />
                      <stop offset="100%" stopColor="#2d5a8e" />
                    </linearGradient>
                    <linearGradient id="bar-gold" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#fbbf24" />
                    </linearGradient>
                    <linearGradient id="bar-teal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                    <filter id="bar-shadow">
                      <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.08"/>
                    </filter>
                  </defs>
                  {/* Horizontal grid lines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
                    const y = paddingTop + chartHeight * (1 - ratio);
                    const labelVal = Math.round(maxBarValue * ratio);
                    return (
                      <g key={index}>
                        <line 
                          x1={paddingLeft} y1={y} 
                          x2={svgWidth - paddingRight} y2={y} 
                          stroke="#f0f4f8" strokeWidth="1" strokeDasharray={ratio === 0 ? "0" : "4 3"}
                        />
                        <text x={paddingLeft - 8} y={y + 3} textAnchor="end" fill="#94a3b8" fontSize="9" fontFamily="Outfit">
                          {labelVal}
                        </text>
                      </g>
                    );
                  })}
                  {/* Bar groups */}
                  {barChartData.map((d, i) => {
                    const groupX = paddingLeft + i * groupWidth;
                    const sentRatio = animatedBars ? d.sent / maxBarValue : 0;
                    const openRatio = animatedBars ? d.value / maxBarValue : 0;
                    const sentH = chartHeight * sentRatio;
                    const openH = chartHeight * openRatio;
                    const sentY = paddingTop + chartHeight - sentH;
                    const openY = paddingTop + chartHeight - openH;
                    const barX1 = groupX + (groupWidth - barW * 2 - barGap) / 2;
                    const barX2 = barX1 + barW + barGap;
                    return (
                      <g key={i} filter="url(#bar-shadow)">
                        {/* Sent bar (navy) */}
                        <rect
                          x={barX1} y={sentY} width={barW}
                          height={sentH > 0 ? sentH : 1}
                          rx="3" fill="url(#bar-navy)"
                          style={{ transition: 'all 0.6s cubic-bezier(0.4,0,0.2,1)', transitionDelay: `${i * 40}ms` }}
                          onMouseEnter={() => setHoveredBar({ label: d.label, value: d.sent, type: 'Sent', x: barX1 + barW, y: sentY })}
                          onMouseLeave={() => setHoveredBar(null)}
                        />
                        {/* Opens bar (amber/gold) */}
                        <rect
                          x={barX2} y={openY} width={barW}
                          height={openH > 0 ? openH : 1}
                          rx="3" fill="url(#bar-gold)"
                          style={{ transition: 'all 0.6s cubic-bezier(0.4,0,0.2,1)', transitionDelay: `${i * 40 + 100}ms` }}
                          onMouseEnter={() => setHoveredBar({ label: d.label, value: d.value, type: 'Opened', x: barX2 + barW, y: openY })}
                          onMouseLeave={() => setHoveredBar(null)}
                        />
                        {/* Month label */}
                        <text
                          x={groupX + groupWidth / 2} y={svgHeight - paddingBottom + 18}
                          textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="500" fontFamily="Outfit"
                        >
                          {d.label}
                        </text>
                      </g>
                    );
                  })}
                  {/* X axis base line */}
                  <line x1={paddingLeft} y1={svgHeight - paddingBottom} x2={svgWidth - paddingRight} y2={svgHeight - paddingBottom} stroke="#e2e8f0" strokeWidth="1" />
                </svg>
                {/* Tooltip */}
                {hoveredBar && (
                  <div 
                    className="chart-tooltip enhanced"
                    style={{
                      left: `${(hoveredBar.x / svgWidth) * 100}%`,
                      top: `${(hoveredBar.y / svgHeight) * 100}%`
                    }}
                  >
                    <strong>{hoveredBar.label}</strong><br />
                    {hoveredBar.type}: {hoveredBar.value.toLocaleString()}
                  </div>
                )}
              </div>
            </div>

            {/* Donut Chart Card */}
            <div className="chart-container-card donut-card">
              <div className="chart-header">
                <h3 className="chart-title">Campaign Distribution</h3>
              </div>
              <div className="donut-chart-wrapper">
                <svg viewBox="0 0 220 220" className="donut-svg">
                  {(() => {
                    let cumAngle = 0;
                    return donutData.map((seg, i) => {
                      const angle = (seg.value / donutTotal) * 360;
                      const startA = cumAngle;
                      const endA = cumAngle + angle - 1;
                      cumAngle += angle;
                      const isHovered = hoveredDonut === i;
                      return (
                        <path 
                          key={i}
                          d={getDonutPath(startA, endA, isHovered ? donutRadius + 5 : donutRadius, isHovered ? donutInner - 3 : donutInner)}
                          fill={seg.color}
                          style={{ transition: 'all 0.25s ease', cursor: 'pointer', filter: isHovered ? 'drop-shadow(0 3px 8px rgba(0,0,0,0.15))' : 'none' }}
                          onMouseEnter={() => setHoveredDonut(i)}
                          onMouseLeave={() => setHoveredDonut(null)}
                        />
                      );
                    });
                  })()}
                  {/* Center text */}
                  <text x={donutCx} y={donutCy - 6} textAnchor="middle" fill="#1e293b" fontSize="22" fontWeight="800" fontFamily="Outfit">
                    {hoveredDonut !== null ? `${donutData[hoveredDonut].value}%` : `${donutTotal}%`}
                  </text>
                  <text x={donutCx} y={donutCy + 12} textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="500" fontFamily="Outfit">
                    {hoveredDonut !== null ? donutData[hoveredDonut].label : 'Total'}
                  </text>
                </svg>
                <div className="donut-legend">
                  {donutData.map((seg, i) => (
                    <div 
                      key={i} className="donut-legend-item"
                      onMouseEnter={() => setHoveredDonut(i)}
                      onMouseLeave={() => setHoveredDonut(null)}
                    >
                      <span className="legend-dot" style={{ backgroundColor: seg.color }}></span>
                      <span className="legend-label">{seg.label}</span>
                      <span className="legend-value">{seg.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Subscriber Growth + Recent Activity */}
          <div className="bottom-row">
            {/* Area Chart — Subscriber Growth */}
            <div className="chart-container-card enhanced-chart">
              <div className="chart-header">
                <div className="chart-header-left">
                  <h3 className="chart-title">Subscriber Growth</h3>
                  <p className="chart-subtitle">Monthly new subscriber trend</p>
                </div>
                <div className="growth-badge">
                  <FaArrowUp /> +18.4% growth
                </div>
              </div>
              <div className="chart-body clean-bg">
                <svg className="svg-area-chart" viewBox={`0 0 ${areaSvgW} ${areaSvgH}`}>
                  <defs>
                    <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
                    </linearGradient>
                    <linearGradient id="area-stroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#0ea5e9" />
                    </linearGradient>
                  </defs>
                  {/* Horizontal guides */}
                  {[0, 0.25, 0.5, 0.75, 1].map((r, idx) => {
                    const y = areaPT + areaChartH * (1 - r);
                    return (
                      <g key={idx}>
                        <line x1={areaPL} y1={y} x2={areaSvgW - areaPR} y2={y} stroke="#f0f4f8" strokeWidth="1" strokeDasharray={r === 0 ? "0" : "4 3"} />
                        <text x={areaPL - 8} y={y + 3} textAnchor="end" fill="#94a3b8" fontSize="9" fontFamily="Outfit">{Math.round(areaMaxVal * r)}</text>
                      </g>
                    );
                  })}
                  {/* Area fill */}
                  <path d={areaPath} fill="url(#area-fill)" />
                  {/* Line */}
                  <path d={linePath} fill="none" stroke="url(#area-stroke)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Data points */}
                  {areaPoints.map((p, i) => (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r="4" fill="#fff" stroke="#0ea5e9" strokeWidth="2" />
                      <text x={p.x} y={areaPT + areaChartH + 22} textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="500" fontFamily="Outfit">
                        {growthData[i].month}
                      </text>
                    </g>
                  ))}
                  {/* Base X axis line */}
                  <line x1={areaPL} y1={areaPT + areaChartH} x2={areaSvgW - areaPR} y2={areaPT + areaChartH} stroke="#e2e8f0" strokeWidth="1" />
                </svg>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="activity-card">
              <div className="activity-header">
                <h3 className="chart-title">Recent Activity</h3>
                <FaClock style={{ color: '#94a3b8' }} />
              </div>
              <div className="activity-list">
                {recentActivity.map((act, i) => (
                  <div key={i} className="activity-item">
                    <div className="activity-icon" style={{ backgroundColor: act.color + '15', color: act.color }}>
                      {act.icon}
                    </div>
                    <div className="activity-content">
                      <p className="activity-text">{act.text}</p>
                      <span className="activity-time">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Campaigns Table */}
          <div className="campaigns-summary-card">
            <div className="chart-header">
              <h3 className="chart-title">Top Campaigns</h3>
              <span className="badge badge-info" style={{ cursor: 'pointer' }}>View All</span>
            </div>
            <div className="table-responsive">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Campaign Name</th>
                    <th>Status</th>
                    <th>Sent</th>
                    <th>Opens</th>
                    <th>Open Rate</th>
                    <th>Clicks</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.slice(0, 4).map((c, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: 600 }}>{c.name}</td>
                      <td>
                        <span className={`badge ${c.status === 'Sent' ? 'badge-success' : 'badge-warning'}`}>
                          {c.status}
                        </span>
                      </td>
                      <td>{c.sent.toLocaleString()}</td>
                      <td>{c.opens.toLocaleString()}</td>
                      <td>
                        <div className="progress-bar-mini">
                          <div className="progress-fill" style={{ width: c.sent > 0 ? `${(c.opens / c.sent * 100).toFixed(0)}%` : '0%' }}></div>
                        </div>
                        <span className="progress-label">{c.sent > 0 ? (c.opens / c.sent * 100).toFixed(1) : 0}%</span>
                      </td>
                      <td>{c.clicks.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Opens Tab Content */}
      {reportTab === 'opens' && (
        <>
          <div className="metrics-grid enhanced">
            <div className="metric-card enhanced aqua-accent">
              <div className="metric-accent-bar aqua"></div>
              <div className="metric-card-body">
                <div className="metric-card-left">
                  <span className="metric-title">Unique Opens</span>
                  <span className="metric-value">1,214</span>
                </div>
                <div className="metric-card-icon aqua">
                  <FaEnvelopeOpen />
                </div>
              </div>
            </div>
            <div className="metric-card enhanced emerald-accent">
              <div className="metric-accent-bar emerald"></div>
              <div className="metric-card-body">
                <div className="metric-card-left">
                  <span className="metric-title">Total Opens</span>
                  <span className="metric-value">2,297</span>
                </div>
                <div className="metric-card-icon emerald">
                  <FaEnvelopeOpen />
                </div>
              </div>
            </div>
            <div className="metric-card enhanced amber-accent">
              <div className="metric-accent-bar amber"></div>
              <div className="metric-card-body">
                <div className="metric-card-left">
                  <span className="metric-title">Avg. Time to Open</span>
                  <span className="metric-value">24:18:30</span>
                </div>
                <div className="metric-card-icon amber">
                  <FaClock />
                </div>
              </div>
            </div>
          </div>
          <div className="table-responsive" style={{ marginTop: '1rem' }}>
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Subscriber</th>
                  <th>Subject</th>
                  <th>Opened</th>
                  <th>Open Count</th>
                </tr>
              </thead>
              <tbody>
                {opensDetails.map((o, idx) => (
                  <tr key={idx}>
                    <td><a href={`mailto:${o.email}`}>{o.email}</a></td>
                    <td>{o.subject}</td>
                    <td>{o.opened}</td>
                    <td><span className="badge badge-info">{o.count}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Other tabs placeholder */}
      {['recipients', 'clicks', 'bounces', 'unsubscribes'].includes(reportTab) && (
        <div className="empty-state-card">
          <div className="empty-state-icon">
            <FaChartLine />
          </div>
          <h4>Data aggregation in progress</h4>
          <p>Real-time telemetry reports sync with terrAqua UAV nodes every 60 minutes.</p>
        </div>
      )}
    </div>
  );
};
export default DashboardOverview;