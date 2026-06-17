import React, { useState, useEffect, useRef } from 'react';
import { useEmailStore } from '../store/useEmailStore';
import { 
  Menu, Search, Settings as SettingsIcon, Bell, Star, Inbox, Send, 
  File, Clock, AlertOctagon, ShieldAlert, Trash2, Edit2, ChevronDown
} from 'lucide-react';
import EmailList from './EmailList';
import EmailDetail from './EmailDetail';
import SettingsPanel from './SettingsPanel';
import ComposeWindow from './ComposeWindow';

const GmailLayout = () => {
  const { emails, setComposeOpen, settings, updateSettings } = useEmailStore();
  const { theme } = settings;

  // Active navigation folder state
  const [activeFolder, setActiveFolder] = useState('inbox');
  
  // Detail preview state
  const [selectedEmail, setSelectedEmail] = useState(null);
  
  // Search query state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Settings view toggle
  const [showSettings, setShowSettings] = useState(false);

  // Sidebar collapse toggle
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Search input ref for keyboard focus shortcut
  const searchInputRef = useRef(null);

  // Auto-sync dark class on root html document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // '/' focuses search input if not in a textarea/input
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (searchInputRef.current) {
          searchInputRef.current.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Compute folder unread / count badges
  const getFolderCount = (folderName) => {
    if (folderName === 'inbox') {
      return emails.filter(e => e.folder === 'inbox' && !e.isRead).length;
    }
    if (folderName === 'drafts') {
      return emails.filter(e => e.folder === 'drafts').length;
    }
    if (folderName === 'scheduled') {
      return emails.filter(e => e.folder === 'scheduled').length;
    }
    return 0;
  };

  const navItems = [
    { id: 'inbox', label: 'Inbox', icon: <Inbox size={18} /> },
    { id: 'starred', label: 'Starred', icon: <Star size={18} /> },
    { id: 'sent', label: 'Sent', icon: <Send size={18} /> },
    { id: 'drafts', label: 'Drafts', icon: <File size={18} /> },
    { id: 'scheduled', label: 'Scheduled', icon: <Clock size={18} /> },
    { id: 'important', label: 'Important', icon: <AlertOctagon size={18} /> },
    { id: 'spam', label: 'Spam', icon: <ShieldAlert size={18} /> },
    { id: 'trash', label: 'Trash', icon: <Trash2 size={18} /> }
  ];

  const handleSelectFolder = (folderId) => {
    setActiveFolder(folderId);
    setSelectedEmail(null);
    setShowSettings(false);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 overflow-hidden font-sans">
      {/* Top Header Navigation Bar */}
      <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between px-4 gap-4 flex-shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition text-gray-600 dark:text-gray-300"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex items-center gap-2 select-none">
            <span className="text-xl font-bold bg-gradient-to-r from-gmail-red to-gmail-yellow bg-clip-text text-transparent">
              BrevoMail
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-gmail-hoverBg dark:bg-gmail-darkActiveBg text-gmail-blue rounded-full border border-gmail-blue/10">
              Console
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input 
            ref={searchInputRef}
            type="text" 
            placeholder="Search mail (Press '/' to focus)" 
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setSelectedEmail(null);
              setShowSettings(false);
            }}
            className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-gmail-blue/20 transition-all dark:text-white"
          />
        </div>

        {/* Right tools Settings, Notifications, Profiler */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              setShowSettings(!showSettings);
              setSelectedEmail(null);
            }}
            className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition ${showSettings ? 'text-gmail-blue bg-gmail-hoverBg dark:bg-gmail-darkActiveBg' : 'text-gray-600 dark:text-gray-300'}`}
            title="Settings"
          >
            <SettingsIcon size={20} />
          </button>

          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition text-gray-600 dark:text-gray-300 relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-gmail-red border-2 border-white dark:border-gray-900 rounded-full"></span>
          </button>

          <span className="w-px h-6 bg-gray-200 dark:bg-gray-800 mx-1"></span>

          <div className="flex items-center gap-2.5 pl-1.5">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" 
              alt="Profile" 
              className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 object-cover"
            />
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold">Jon Behr</span>
              <span className="text-[10px] text-gray-500">Admin Portal</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <div className="flex-1 flex overflow-hidden min-h-0 relative">
        {/* Left Sidebar */}
        <aside className={`flex-shrink-0 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col py-4 transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}>
          {/* Compose Button */}
          <div className="px-3 mb-6">
            <button 
              onClick={() => setComposeOpen(true)}
              className="w-full flex items-center justify-center gap-3 bg-gmail-activeBg dark:bg-gmail-darkActiveBg hover:shadow-md transition text-gmail-blue font-bold py-3.5 px-4 rounded-2xl border border-gmail-blue/10 focus:outline-none"
            >
              <Edit2 size={18} />
              {!sidebarCollapsed && <span className="text-sm">Compose</span>}
            </button>
          </div>

          {/* Nav List */}
          <nav className="flex-1 overflow-y-auto px-2 flex flex-col gap-0.5">
            {navItems.map(item => {
              const isActive = activeFolder === item.id && !showSettings;
              const count = getFolderCount(item.id);
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectFolder(item.id)}
                  className={`w-full flex items-center justify-between py-2.5 px-3 rounded-full text-sm font-medium transition focus:outline-none
                    ${isActive 
                      ? 'bg-gmail-hoverBg dark:bg-gmail-darkActiveBg text-gmail-blue font-bold shadow-sm' 
                      : 'hover:bg-gmail-sidebarHover dark:hover:bg-gray-800/40 text-gray-700 dark:text-gray-300'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-gmail-blue' : 'text-gray-500 dark:text-gray-400'}>
                      {item.icon}
                    </span>
                    {!sidebarCollapsed && <span>{item.label}</span>}
                  </div>
                  {!sidebarCollapsed && count > 0 && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-gmail-blue text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content Pane */}
        <main className="flex-1 overflow-hidden flex flex-col p-4 min-w-0">
          {showSettings ? (
            <SettingsPanel />
          ) : selectedEmail ? (
            <EmailDetail 
              email={selectedEmail} 
              onBack={() => setSelectedEmail(null)} 
            />
          ) : (
            <EmailList 
              activeFolder={activeFolder} 
              searchQuery={searchQuery}
              onSelectEmail={setSelectedEmail}
            />
          )}
        </main>
      </div>

      {/* Gmail-style Compose Modal */}
      <ComposeWindow />
    </div>
  );
};

export default GmailLayout;
