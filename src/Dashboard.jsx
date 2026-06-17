import React, { useState, createContext, useContext } from 'react';
import ComposeModal from './components/ComposeModal';
import { 
  FaTachometerAlt, FaBullhorn, FaLayerGroup, FaAddressBook, 
  FaCommentDots, FaBars, 
  FaChevronDown, FaCheckCircle, FaProjectDiagram,
  FaCog, FaSignOutAlt
} from 'react-icons/fa';
import DashboardOverview from './components/DashboardOverview';
import DashboardCampaigns from './components/DashboardCampaigns';
import DashboardTemplates from './components/DashboardTemplates';
import DashboardSubscribers from './components/DashboardSubscribers';
import DashboardMessages from './components/DashboardMessages';
import './Dashboard.css';

// Create a context for the dashboard global state
export const DashboardContext = createContext();
export const useDashboard = () => useContext(DashboardContext);

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showCompose, setShowCompose] = useState(false);
  const [activeProject, setActiveProject] = useState('terrAqua UAV Core');
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);

  // Global Mock Database
  const [subscribers, setSubscribers] = useState([
    { email: 'abbie@armstrong.org', name: 'Abbie Dietrich', created: '3 weeks ago', status: 'Subscribed' },
    { email: 'abbie@crona.com', name: 'Abbie Ullrich', created: '1 month ago', status: 'Subscribed' },
    { email: 'abdiel@hettinger.com', name: 'Abdiel Ward', created: '3 months ago', status: 'Subscribed' },
    { email: 'abdul@lesch.com', name: 'Abdul Ondricka', created: '1 month ago', status: 'Subscribed' },
    { email: 'abdullah@steuber.biz', name: 'Abdullah Schowalter', created: '2 weeks ago', status: 'Subscribed' },
    { email: 'abel@huels.biz', name: 'Abel Medhurst', created: '1 month ago', status: 'Subscribed' },
    { email: 'abelardo@lind.biz', name: 'Abelardo Turcotte', created: '2 months ago', status: 'Subscribed' },
    { email: 'abigail@harvey.org', name: "Abigail O'Kon", created: '3 weeks ago', status: 'Unsubscribed' },
    { email: 'abraham@bauch.com', name: 'Abraham Wunsch', created: '4 months ago', status: 'Subscribed' },
    { email: 'adam@wunsch.net', name: 'Adam Dickens', created: '1 month ago', status: 'Subscribed' },
    { email: 'adela@hessel.com', name: 'Adela Bartell', created: '2 months ago', status: 'Subscribed' },
    { email: 'adela@stokes.com', name: 'Adela Johnson', created: '3 months ago', status: 'Subscribed' },
  ]);

  const [messages, setMessages] = useState([
    { date: '2020-01-22 09:59:45', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'ichamplin@gmail.com', status: 'Opened' },
    { date: '2020-01-22 09:59:45', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'abernier@gmail.com', status: 'Delivered' },
    { date: '2020-01-22 09:59:45', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'gillian39@kirlin.com', status: 'Bounced' },
    { date: '2020-01-22 09:59:45', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'howe.krystel@hilpert.com', status: 'Delivered' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'macejkovic.karli@rodriguez.com', status: 'Bounced' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'gpollich@hotmail.com', status: 'Opened' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'perry.smitham@hotmail.com', status: 'Opened' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'ayana.hilpert@yahoo.com', status: 'Opened' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'gavin.hamill@kunze.com', status: 'Opened' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'sdaugherty@yahoo.com', status: 'Opened' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'cassandre.ondricka@yahoo.com', status: 'Delivered' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'ogrimes@bins.com', status: 'Opened' },
    { date: '2020-01-22 09:59:44', subject: 'JavaScript Error Tracking has arrived!', source: 'Javascript error tracking released', recipient: 'jones.jacquelyn@hotmail.com', status: 'Clicked' },
  ]);

  const [campaigns, setCampaigns] = useState([
    { id: 1, name: 'Javascript error tracking released', subject: 'JavaScript Error Tracking has arrived!', type: 'Email', status: 'Sent', sent: 2351, opens: 1214, clicks: 185, bounces: 7, created: '2020-01-22 09:41' },
    { id: 2, name: 'NDVI Agricultural Flight Summary', subject: 'Your NDVI analysis is ready for review', type: 'Email', status: 'Sent', sent: 120, opens: 98, clicks: 45, bounces: 1, created: '2026-06-10 14:30' },
    { id: 3, name: 'Water Turbidity Scan Alerts', subject: 'terrAqua: Alert - Lake turbidity readings exceed normal levels', type: 'SMS', status: 'Sent', sent: 85, opens: 82, clicks: 12, bounces: 2, created: '2026-06-12 08:15' },
    { id: 4, name: 'Pre-flight Safety Warning', subject: 'terrAqua drone operations pre-flight notice', type: 'Email', status: 'Draft', sent: 0, opens: 0, clicks: 0, bounces: 0, created: '2026-06-16 17:00' },
  ]);

  const [templates, setTemplates] = useState([
    { id: 'ndvi-report', name: 'NDVI Vegetation Report', desc: 'Detailed land, crop health, and NDVI index survey data template.', type: 'Email' },
    { id: 'water-turbidity', name: 'Water Turbidity Level Alert', desc: 'Sleek dark alerts template for abnormal water quality scans.', type: 'Email' },
    { id: 'thermal-analysis', name: 'Thermal Imaging Dashboard', desc: 'Customer telemetry summary for thermal infrared sensor payloads.', type: 'Email' },
    { id: 'standard-newsletter', name: 'terrAqua Core Newsletter', desc: 'Standard business newsletter layout with logo and service links.', type: 'Email' }
  ]);

  const [apiKeys, setApiKeys] = useState([
    { key: 'ta_live_55a1290bb0f82c40c1737e96b8ea662b', name: 'terrAqua UAV Core API Key', created: '2026-05-10' }
  ]);

  const [emailService, setEmailService] = useState({
    driver: 'smtp',
    host: 'smtp.terraqua-uav.com',
    port: '587',
    encryption: 'tls',
    username: 'telemetry@terraqua-uav.com',
    sender_name: 'terrAqua UAV System',
    sender_email: 'telemetry@terraqua-uav.com'
  });

  // UAV Telemetry and Automation Workflows State
  const [drones, setDrones] = useState([
    { id: 'drone-alpha', name: 'terrAqua Alpha', lat: 34.0522, lng: -118.2437, status: 'Active', battery: 82, speed: 45, altitude: 120, soilMoisture: 14.5, turbidity: 4.2 },
    { id: 'drone-beta', name: 'terrAqua Beta', lat: 34.0622, lng: -118.2537, status: 'Active', battery: 95, speed: 38, altitude: 150, soilMoisture: 22.8, turbidity: 8.7 },
    { id: 'drone-gamma', name: 'terrAqua Gamma', lat: 34.0422, lng: -118.2337, status: 'Charging', battery: 12, speed: 0, altitude: 0, soilMoisture: null, turbidity: null }
  ]);

  const [thresholds, setThresholds] = useState({
    soilMoistureMin: 15.0,
    turbidityMax: 8.0
  });

  const [workflows, setWorkflows] = useState([
    {
      id: 'flow-1',
      name: 'Critical Soil Deficit Warning',
      active: true,
      nodes: [
        { id: 'n1', type: 'trigger', label: 'Soil Moisture < 15%', x: 80, y: 150 },
        { id: 'n2', type: 'delay', label: 'Wait 15 Mins', x: 260, y: 150 },
        { id: 'n3', type: 'action', label: 'Send Alert SMS', x: 440, y: 100 },
        { id: 'n4', type: 'action', label: 'Email Weekly Report', x: 440, y: 200 }
      ]
    },
    {
      id: 'flow-2',
      name: 'Turbidity Hazard Alert',
      active: false,
      nodes: [
        { id: 'n1', type: 'trigger', label: 'Water Turbidity > 8.0 NTU', x: 80, y: 150 },
        { id: 'n2', type: 'action', label: 'Trigger Sirens & SMS', x: 260, y: 150 }
      ]
    }
  ]);

  // Actions
  const addSubscriber = (newSub) => {
    setSubscribers([newSub, ...subscribers]);
  };
  const deleteSubscriber = (email) => {
    setSubscribers(subscribers.filter(s => s.email !== email));
  };
  const addCampaign = (newCamp) => {
    setCampaigns([newCamp, ...campaigns]);
  };
  const addMessage = (newMsg) => {
    setMessages([newMsg, ...messages]);
  };
  const generateApiKey = (name) => {
    const randomHex = Array.from({length: 32}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const newKey = {
      key: `ta_live_${randomHex}`,
      name: name || 'Custom UAV Node API Key',
      created: new Date().toISOString().split('T')[0]
    };
    setApiKeys([...apiKeys, newKey]);
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'campaigns':
        return <DashboardCampaigns />;
      case 'templates':
        return <DashboardTemplates />;
      case 'subscribers':
        return <DashboardSubscribers />;
      case 'messages':
        return <DashboardMessages />;
      default:
        return <DashboardOverview />;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
    { id: 'campaigns', label: 'Campaigns', icon: <FaBullhorn /> },
    { id: 'templates', label: 'Templates', icon: <FaLayerGroup /> },
    { id: 'subscribers', label: 'Subscribers', icon: <FaAddressBook /> },
    { id: 'messages', label: 'Messages', icon: <FaCommentDots /> },
  ];

  const getTitle = () => {
    const activeItem = menuItems.find(item => item.id === activeTab);
    return activeItem ? activeItem.label : 'Dashboard';
  };

  return (
    <DashboardContext.Provider value={{
      subscribers,
      messages,
      campaigns,
      templates,
      setTemplates,
      apiKeys,
      emailService,
      addSubscriber,
      deleteSubscriber,
      addCampaign,
      addMessage,
      generateApiKey,
      setEmailService,
      activeTab,
      setActiveTab,
      drones,
      setDrones,
      thresholds,
      setThresholds,
      workflows,
      setWorkflows
    }}>
      <div className="dashboard-container">
        
        {/* Sidebar */}
        <aside className={`dashboard-sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
          <div className="sidebar-brand">
            <div className="brand-logo-icon">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Drone body - center circle */}
                <circle cx="20" cy="20" r="5" fill="url(#drone-grad)" />
                {/* Drone arms */}
                <line x1="16" y1="16" x2="8" y2="8" stroke="url(#drone-grad)" strokeWidth="2" strokeLinecap="round"/>
                <line x1="24" y1="16" x2="32" y2="8" stroke="url(#drone-grad)" strokeWidth="2" strokeLinecap="round"/>
                <line x1="16" y1="24" x2="8" y2="32" stroke="url(#drone-grad)" strokeWidth="2" strokeLinecap="round"/>
                <line x1="24" y1="24" x2="32" y2="32" stroke="url(#drone-grad)" strokeWidth="2" strokeLinecap="round"/>
                {/* Propeller circles */}
                <circle cx="8" cy="8" r="4" stroke="url(#drone-grad)" strokeWidth="1.5" fill="none" opacity="0.8"/>
                <circle cx="32" cy="8" r="4" stroke="url(#drone-grad)" strokeWidth="1.5" fill="none" opacity="0.8"/>
                <circle cx="8" cy="32" r="4" stroke="url(#drone-grad)" strokeWidth="1.5" fill="none" opacity="0.8"/>
                <circle cx="32" cy="32" r="4" stroke="url(#drone-grad)" strokeWidth="1.5" fill="none" opacity="0.8"/>
                {/* Propeller dots */}
                <circle cx="8" cy="8" r="1.5" fill="url(#drone-grad)"/>
                <circle cx="32" cy="8" r="1.5" fill="url(#drone-grad)"/>
                <circle cx="8" cy="32" r="1.5" fill="url(#drone-grad)"/>
                <circle cx="32" cy="32" r="1.5" fill="url(#drone-grad)"/>
                {/* Camera lens */}
                <circle cx="20" cy="20" r="2" fill="#fff" opacity="0.9"/>
                <defs>
                  <linearGradient id="drone-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#10b981" />
                    <stop offset="1" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="sidebar-logo-text">
              <span className="brand-terra">terr</span><span className="brand-aqua">Aqua</span>
              <span className="brand-uav">UAV</span>
            </span>
          </div>

          <div className="sidebar-section-label">MAIN MENU</div>
          <ul className="sidebar-menu">
            {menuItems.map(item => (
              <li key={item.id} className="sidebar-item">
                <a 
                  className={`sidebar-link ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  <span className="sidebar-label">{item.label}</span>
                  {activeTab === item.id && <span className="active-dot"></span>}
                </a>
              </li>
            ))}
          </ul>

          <div className="sidebar-bottom">
            <a className="sidebar-link settings-link">
              <span className="sidebar-icon"><FaCog /></span>
              <span className="sidebar-label">Settings</span>
            </a>
          </div>
        </aside>

        {/* Workspace */}
        <div className="dashboard-workspace">
          
          {/* Topbar Header */}
          <header className="dashboard-topbar">
            <div className="topbar-left">
              <button 
                className="sidebar-toggle-btn" 
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              >
                <FaBars />
              </button>
              <h2 className="topbar-title">{getTitle()}</h2>
            </div>
            <div className="topbar-right">
              {/* Compose Button */}
              <button className="compose-button" onClick={() => setShowCompose(true)}>✏️ Compose</button>
              {/* Project selector dropdown */}
              <div className="project-selector">
                <button 
                  className="project-select-btn"
                  onClick={() => setShowProjectDropdown(!showProjectDropdown)}
                >
                  <FaProjectDiagram style={{color: '#0ea5e9'}} />
                  <span>{activeProject}</span>
                  <FaChevronDown style={{fontSize: '0.75rem'}} />
                </button>
                {showProjectDropdown && (
                  <div className="project-dropdown-menu">
                    <div 
                      className="project-dropdown-item"
                      onClick={() => { setActiveProject('terrAqua UAV Core'); setShowProjectDropdown(false); }}
                    >
                      terrAqua UAV Core
                    </div>
                    <div 
                      className="project-dropdown-item"
                      onClick={() => { setActiveProject('terrAqua Research'); setShowProjectDropdown(false); }}
                    >
                      terrAqua Research
                    </div>
                  </div>
                )}
              </div>
              {/* User Profiling */}
              <div className="user-profile-trigger">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
                  alt="Jon Behr" 
                  className="user-avatar" 
                />
                <div className="user-info-text">
                  <span className="user-name">Jon Behr</span>
                  <span className="user-role">Administrator</span>
                </div>
              </div>
            </div>
          </header>

          {/* Compose Modal */}
          <ComposeModal isOpen={showCompose} onClose={() => setShowCompose(false)} />

          {/* Core Content Area */}
          <main className="dashboard-content">
            {renderActiveComponent()}
          </main>
        </div>
      </div>
    </DashboardContext.Provider>
  );
};

export default Dashboard;
