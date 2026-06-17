import React, { useState, useMemo } from 'react';
import { useEmailStore } from '../store/useEmailStore';
import { 
  Star, AlertOctagon, Archive, Trash2, MailOpen, Mail, ChevronLeft, 
  ChevronRight, ArrowUpDown, RefreshCw, Paperclip, MoreVertical
} from 'lucide-react';

const EmailList = ({ activeFolder, searchQuery, onSelectEmail }) => {
  const { emails, starEmail, importantEmail, deleteEmail, readEmail } = useEmailStore();
  const density = useEmailStore(state => state.settings.density);

  // Sorting state
  const [sortBy, setSortBy] = useState('date-desc');
  
  // Selection state
  const [selectedIds, setSelectedIds] = useState([]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = density === 'compact' ? 15 : 10;

  // Filter emails by folder and search query
  const filteredEmails = useMemo(() => {
    return emails.filter(email => {
      // Folder logic
      if (activeFolder === 'starred') {
        if (!email.isStarred || email.folder === 'trash') return false;
      } else if (activeFolder === 'important') {
        if (!email.isImportant || email.folder === 'trash') return false;
      } else {
        if (email.folder !== activeFolder) return false;
      }

      // Search query logic
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSender = email.senderName.toLowerCase().includes(query) || email.senderEmail.toLowerCase().includes(query);
        const matchesSubject = email.subject.toLowerCase().includes(query);
        const matchesBody = email.body.toLowerCase().includes(query);
        return matchesSender || matchesSubject || matchesBody;
      }

      return true;
    });
  }, [emails, activeFolder, searchQuery]);

  // Sort emails
  const sortedEmails = useMemo(() => {
    const list = [...filteredEmails];
    if (sortBy === 'date-desc') {
      list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (sortBy === 'date-asc') {
      list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    } else if (sortBy === 'subject-asc') {
      list.sort((a, b) => a.subject.localeCompare(b.subject));
    } else if (sortBy === 'sender-asc') {
      list.sort((a, b) => a.senderName.localeCompare(b.senderName));
    }
    return list;
  }, [filteredEmails, sortBy]);

  // Paginated emails
  const paginatedEmails = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return sortedEmails.slice(startIdx, startIdx + itemsPerPage);
  }, [sortedEmails, currentPage, itemsPerPage]);

  const totalPages = Math.max(1, Math.ceil(sortedEmails.length / itemsPerPage));

  // Handle Select All
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(paginatedEmails.map(email => email.id));
    } else {
      setSelectedIds([]);
    }
  };

  const toggleSelectOne = (id, e) => {
    e.stopPropagation();
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkDelete = () => {
    selectedIds.forEach(id => deleteEmail(id));
    setSelectedIds([]);
  };

  const handleBulkMarkRead = (isRead) => {
    selectedIds.forEach(id => readEmail(id, isRead));
    setSelectedIds([]);
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const now = new Date();
    if (d.toDateString() === now.toDateString()) {
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
      {/* List Toolbar Actions */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
        <div className="flex items-center gap-3">
          <input 
            type="checkbox"
            checked={paginatedEmails.length > 0 && selectedIds.length === paginatedEmails.length}
            onChange={handleSelectAll}
            className="w-4 h-4 rounded text-gmail-blue focus:ring-gmail-blue border-gray-300 dark:border-gray-700 focus:outline-none"
          />
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 border-l pl-3 ml-1 border-gray-300 dark:border-gray-700">
              <button 
                onClick={handleBulkDelete}
                className="p-1 text-gray-500 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                title="Delete Selected"
              >
                <Trash2 size={16} />
              </button>
              <button 
                onClick={() => handleBulkMarkRead(true)}
                className="p-1 text-gray-500 hover:text-gmail-blue hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                title="Mark as Read"
              >
                <MailOpen size={16} />
              </button>
              <button 
                onClick={() => handleBulkMarkRead(false)}
                className="p-1 text-gray-500 hover:text-gmail-blue hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                title="Mark as Unread"
              >
                <Mail size={16} />
              </button>
            </div>
          )}

          <button 
            className="p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
            onClick={() => setCurrentPage(1)}
            title="Refresh"
          >
            <RefreshCw size={16} />
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400">
          {/* Sorting Dropdown */}
          <div className="flex items-center gap-1">
            <ArrowUpDown size={14} />
            <select 
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="subject-asc">Subject (A-Z)</option>
              <option value="sender-asc">Sender Name</option>
            </select>
          </div>

          {/* Pagination buttons */}
          <div className="flex items-center gap-2">
            <span>
              {sortedEmails.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
              {Math.min(currentPage * itemsPerPage, sortedEmails.length)} of {sortedEmails.length}
            </span>
            <div className="flex items-center">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className="p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <button 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className="p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Email Grid Rows */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700/80">
        {paginatedEmails.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-500">
            <MailOpen size={48} className="stroke-1 mb-2" />
            <span className="text-sm">No conversations found in this folder.</span>
          </div>
        ) : (
          paginatedEmails.map(email => {
            const isSelected = selectedIds.includes(email.id);
            const isComfortable = density === 'comfortable';
            
            return (
              <div 
                key={email.id}
                onClick={() => {
                  readEmail(email.id, true);
                  onSelectEmail(email);
                }}
                className={`group relative flex items-center justify-between cursor-pointer border-l-4 transition-all
                  ${email.isRead 
                    ? 'bg-white dark:bg-gray-800 border-l-transparent text-gray-600 dark:text-gray-300' 
                    : 'bg-gray-50 dark:bg-gray-800/40 border-l-gmail-blue text-gray-900 dark:text-white font-semibold'
                  }
                  ${isSelected ? 'bg-gmail-hoverBg dark:bg-gmail-darkActiveBg' : 'hover:bg-gray-50/80 dark:hover:bg-gray-700/30'}
                  ${isComfortable ? 'py-3 px-4' : 'py-1.5 px-3 text-xs'}
                `}
              >
                {/* Left controls checkbox, star, important */}
                <div className="flex items-center gap-3 flex-shrink-0" onClick={e => e.stopPropagation()}>
                  <input 
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => toggleSelectOne(email.id, e)}
                    className="w-4 h-4 rounded text-gmail-blue focus:ring-gmail-blue border-gray-300 dark:border-gray-700 focus:outline-none"
                  />
                  <button 
                    onClick={() => starEmail(email.id)}
                    className={`hover:scale-110 transition ${email.isStarred ? 'text-gmail-yellow fill-gmail-yellow' : 'text-gray-400 dark:text-gray-500'}`}
                  >
                    <Star size={16} />
                  </button>
                  <button 
                    onClick={() => importantEmail(email.id)}
                    className={`hover:scale-110 transition ${email.isImportant ? 'text-gmail-yellow fill-gmail-yellow' : 'text-gray-400 dark:text-gray-500'}`}
                  >
                    <AlertOctagon size={16} />
                  </button>
                </div>

                {/* Main copy: Sender, Subject & Snippet */}
                <div className="flex-1 min-w-0 grid grid-cols-12 gap-4 px-4 items-center">
                  <div className="col-span-3 truncate text-sm">
                    {email.senderName}
                  </div>
                  <div className="col-span-9 truncate text-sm flex items-center gap-1.5 pr-8">
                    <span className="font-semibold text-gray-900 dark:text-white shrink-0">{email.subject}</span>
                    <span className="text-gray-400 dark:text-gray-500 font-normal truncate">
                      — {email.body.replace(/<[^>]*>?/gm, '')}
                    </span>
                  </div>
                </div>

                {/* Right metadata: Attachments indicator & Date */}
                <div className="flex items-center gap-3 flex-shrink-0 text-xs text-gray-400 dark:text-gray-500 min-w-[70px] justify-end">
                  {email.attachments.length > 0 && <Paperclip size={14} className="opacity-80" />}
                  <span>{formatDate(email.date)}</span>
                </div>

                {/* Quick actions panel visible on row hover */}
                <div 
                  className="absolute right-4 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-lg p-1 shadow-sm"
                  onClick={e => e.stopPropagation()}
                >
                  <button 
                    onClick={() => deleteEmail(email.id)}
                    className="p-1 hover:text-red-500 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                  <button 
                    onClick={() => readEmail(email.id, !email.isRead)}
                    className="p-1 hover:text-gmail-blue hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                    title={email.isRead ? "Mark Unread" : "Mark Read"}
                  >
                    {email.isRead ? <Mail size={15} /> : <MailOpen size={15} />}
                  </button>
                  <button 
                    onClick={() => useEmailStore.getState().moveEmail(email.id, 'trash')}
                    className="p-1 hover:text-gmail-blue hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                    title="Archive"
                  >
                    <Archive size={15} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default EmailList;
