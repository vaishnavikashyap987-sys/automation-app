import React, { useState, useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Minus, Maximize2, Minimize2, X, Paperclip, Image as ImageIcon, 
  Smile, HardDrive, Clock, Trash2, Send, ChevronDown, CheckCircle
} from 'lucide-react';
import { useEmailStore } from '../store/useEmailStore';
import RichTextEditor from './RichTextEditor';

const popularEmojis = [
  '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇',
  '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚',
  '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🥸',
  '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️',
  '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡',
  '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓',
  '🤗', '🤔', '🫣', '🤭', '🫢', '🤫', '🫠', '✍️', '👍', '👎',
  '👊', '✌️', '👌', '🤝', '🙌', '👏', '🙏', '❤️', '🔥', '🎉'
];

const mockDriveFiles = [
  { id: 'df-1', name: 'Q2 Marketing Roadmap.pdf', size: '2.4 MB', type: 'pdf' },
  { id: 'df-2', name: 'Email Campaign Design.png', size: '4.8 MB', type: 'image' },
  { id: 'df-3', name: 'User Contact List.xlsx', size: '1.2 MB', type: 'excel' },
  { id: 'df-4', name: 'Brand Assets Guidelines.zip', size: '15.6 MB', type: 'zip' },
  { id: 'df-5', name: 'Product Demo Video.mp4', size: '45.1 MB', type: 'video' }
];

const ComposeWindow = () => {
  const { 
    composeState, setComposeOpen, setComposeMinimized, 
    setComposeMaximized, updateCompose, resetCompose, saveDraft, addEmail
  } = useEmailStore();

  const { 
    isOpen, isMinimized, isMaximized, draftId, to, cc, bcc, 
    showCc, showBcc, subject, body, attachments, scheduledAt 
  } = composeState;

  // Modals inside Compose
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showDriveModal, setShowDriveModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Local state for schedule values
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('09:00');
  const [scheduleTz, setScheduleTz] = useState('UTC');

  // Local state for file uploads (simulating progress)
  const [uploadingFiles, setUploadingFiles] = useState({});

  // Auto-save draft interval every 5 seconds
  useEffect(() => {
    if (!isOpen || isMinimized) return;
    
    const interval = setInterval(() => {
      saveDraft();
    }, 5000);

    return () => clearInterval(interval);
  }, [isOpen, isMinimized, to, cc, bcc, subject, body, attachments]);

  // Dropzone setup
  const onDrop = (acceptedFiles) => {
    acceptedFiles.forEach(file => {
      const fileId = `${file.name}-${Date.now()}`;
      
      // Start upload progress simulation
      setUploadingFiles(prev => ({ ...prev, [fileId]: { name: file.name, progress: 10 } }));
      
      let progress = 10;
      const progressInterval = setInterval(() => {
        progress += 30;
        if (progress >= 100) {
          clearInterval(progressInterval);
          // Add to attachments once uploaded
          const newAttachment = {
            name: file.name,
            size: file.size,
            type: file.type
          };
          updateCompose({ attachments: [...attachments, newAttachment] });
          setUploadingFiles(prev => {
            const next = { ...prev };
            delete next[fileId];
            return next;
          });
        } else {
          setUploadingFiles(prev => ({ ...prev, [fileId]: { name: file.name, progress } }));
        }
      }, 300);
    });
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    noClick: true, // Prevent dropzone overlay clicking from overriding inputs
  });

  if (!isOpen) return null;

  const handleClose = () => {
    const hasContent = to || cc || bcc || subject || body || attachments.length > 0;
    if (hasContent && !draftId) {
      if (window.confirm('Save changes to drafts?')) {
        saveDraft();
      }
    }
    resetCompose();
  };

  const handleSend = () => {
    if (!to) {
      alert('Please specify at least one recipient.');
      return;
    }

    const emailObj = {
      id: `msg-${Date.now()}`,
      senderName: 'Me',
      senderEmail: 'user@gmail.com',
      recipient: to,
      cc: cc ? cc.split(',').map(s => s.trim()) : [],
      bcc: bcc ? bcc.split(',').map(s => s.trim()) : [],
      subject: subject || '(No Subject)',
      body: body || '',
      date: new Date().toISOString(),
      isStarred: false,
      isImportant: false,
      isRead: true,
      folder: scheduledAt ? 'scheduled' : 'sent',
      attachments,
      scheduledAt
    };

    addEmail(emailObj);

    // If it was a draft, delete it from emails
    if (draftId) {
      useEmailStore.getState().deleteDraft(draftId);
    }

    resetCompose();
    alert(scheduledAt ? `Email scheduled to send at ${scheduledAt}` : 'Email sent successfully!');
  };

  const insertEmoji = (emoji) => {
    updateCompose({ body: body + emoji });
    setShowEmojiPicker(false);
  };

  const attachFromDrive = (file) => {
    const newAttach = {
      name: file.name,
      size: 1024 * 1024 * 2.5, // 2.5MB simulation
      type: file.type === 'pdf' ? 'application/pdf' : 'application/octet-stream'
    };
    updateCompose({ attachments: [...attachments, newAttach] });
    setShowDriveModal(false);
  };

  const handleScheduleSendSubmit = (e) => {
    e.preventDefault();
    if (!scheduleDate) return;
    const datetime = `${scheduleDate} ${scheduleTime} (${scheduleTz})`;
    updateCompose({ scheduledAt: datetime });
    setShowScheduleModal(false);
    handleSend();
  };

  // Keyboard shortcut listener inside compose
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      handleClose();
    }
  };

  const removeAttachment = (index) => {
    const next = [...attachments];
    next.splice(index, 1);
    updateCompose({ attachments: next });
  };

  return (
    <div 
      {...getRootProps()}
      onKeyDown={handleKeyDown}
      className={`fixed z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 shadow-2xl transition-all duration-300 flex flex-col 
        ${isMinimized 
          ? 'bottom-0 right-12 w-[320px] h-[40px] rounded-t-lg' 
          : isMaximized 
            ? 'top-4 bottom-4 left-4 right-4 rounded-xl' 
            : 'bottom-0 right-12 w-[540px] h-[550px] rounded-t-xl'
        }`}
    >
      <input {...getInputProps()} />

      {/* Header bar */}
      <div className="flex items-center justify-between px-3 py-2.5 bg-gray-900 text-white rounded-t-xl cursor-pointer" onClick={() => isMinimized && setComposeMinimized(false)}>
        <span className="text-sm font-semibold select-none">
          {subject ? subject : 'New Message'}
        </span>
        <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
          <button onClick={() => setComposeMinimized(!isMinimized)} className="p-1 hover:bg-gray-800 rounded">
            <Minus size={14} />
          </button>
          <button onClick={() => setComposeMaximized(!isMaximized)} className="p-1 hover:bg-gray-800 rounded">
            {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
          <button onClick={handleClose} className="p-1 hover:bg-gray-800 rounded">
            <X size={14} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <div className="flex-1 flex flex-col overflow-hidden p-3 gap-2">
          {isDragActive && (
            <div className="absolute inset-0 bg-gmail-blue/10 border-2 border-dashed border-gmail-blue flex items-center justify-center z-40 rounded-b-xl">
              <p className="text-gmail-blue font-semibold">Drop files here to attach</p>
            </div>
          )}

          {/* Recipients fields */}
          <div className="flex flex-col border-b border-gray-200 dark:border-gray-700 text-sm">
            <div className="flex items-center py-1.5">
              <span className="text-gray-500 dark:text-gray-400 w-10">To</span>
              <input 
                type="text" 
                value={to} 
                onChange={e => updateCompose({ to: e.target.value })}
                className="flex-1 bg-transparent focus:outline-none dark:text-white"
                placeholder="recipients"
              />
              <div className="flex gap-2 text-xs text-gray-500">
                {!showCc && <button onClick={() => updateCompose({ showCc: true })} className="hover:underline">Cc</button>}
                {!showBcc && <button onClick={() => updateCompose({ showBcc: true })} className="hover:underline">Bcc</button>}
              </div>
            </div>
            {showCc && (
              <div className="flex items-center py-1.5 border-t border-gray-100 dark:border-gray-700">
                <span className="text-gray-500 dark:text-gray-400 w-10">Cc</span>
                <input 
                  type="text" 
                  value={cc} 
                  onChange={e => updateCompose({ cc: e.target.value })}
                  className="flex-1 bg-transparent focus:outline-none dark:text-white"
                />
              </div>
            )}
            {showBcc && (
              <div className="flex items-center py-1.5 border-t border-gray-100 dark:border-gray-700">
                <span className="text-gray-500 dark:text-gray-400 w-10">Bcc</span>
                <input 
                  type="text" 
                  value={bcc} 
                  onChange={e => updateCompose({ bcc: e.target.value })}
                  className="flex-1 bg-transparent focus:outline-none dark:text-white"
                />
              </div>
            )}
          </div>

          {/* Subject */}
          <div className="flex items-center py-1.5 border-b border-gray-200 dark:border-gray-700 text-sm">
            <input 
              type="text" 
              placeholder="Subject"
              value={subject} 
              onChange={e => updateCompose({ subject: e.target.value })}
              className="flex-1 bg-transparent focus:outline-none font-medium dark:text-white"
            />
          </div>

          {/* TipTap Rich Text Editor */}
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
            <RichTextEditor 
              content={body} 
              onChange={val => updateCompose({ body: val })} 
            />
          </div>

          {/* Upload simulation logs & Attachments */}
          {(attachments.length > 0 || Object.keys(uploadingFiles).length > 0) && (
            <div className="max-h-24 overflow-y-auto border-t border-gray-200 dark:border-gray-700 py-1.5 flex flex-wrap gap-1.5">
              {/* Uploads in progress */}
              {Object.entries(uploadingFiles).map(([id, file]) => (
                <div key={id} className="text-xs bg-gray-100 dark:bg-gray-700 border rounded-full px-3 py-1 flex items-center gap-2 max-w-xs truncate">
                  <span className="truncate">{file.name}</span>
                  <div className="w-12 bg-gray-200 h-1 rounded-full overflow-hidden">
                    <div className="bg-gmail-blue h-full" style={{ width: `${file.progress}%` }}></div>
                  </div>
                </div>
              ))}
              {/* Finished attachments */}
              {attachments.map((file, idx) => (
                <div key={idx} className="text-xs bg-gmail-hoverBg dark:bg-gmail-darkActiveBg border border-gmail-blue/20 rounded-full px-3 py-1 flex items-center gap-2 max-w-xs truncate text-gray-800 dark:text-gray-200">
                  <span className="truncate">{file.name} ({(file.size / 1024).toFixed(0)} KB)</span>
                  <button onClick={() => removeAttachment(idx)} className="hover:text-red-500">
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className="flex rounded-md overflow-hidden bg-gmail-blue hover:bg-blue-600 shadow">
                <button 
                  onClick={handleSend}
                  className="px-4 py-2 text-white font-medium text-sm flex items-center gap-1.5 focus:outline-none"
                >
                  <Send size={14} /> Send
                </button>
                <button 
                  onClick={() => setShowScheduleModal(true)}
                  className="px-2 py-2 text-white border-l border-white/20 hover:bg-blue-700 focus:outline-none"
                  title="Schedule Send"
                >
                  <Clock size={14} />
                </button>
              </div>

              {/* Toolbar file attachments / drive buttons */}
              <button 
                type="button" 
                onClick={() => {
                  const inputEl = document.querySelector('input[type="file"]');
                  if (inputEl) inputEl.click();
                }}
                className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                title="Attach Files"
              >
                <Paperclip size={16} />
              </button>

              <button 
                type="button" 
                onClick={() => {
                  const url = window.prompt('Enter image URL:');
                  if (url) {
                    updateCompose({ body: body + `<img src="${url}" style="max-width:100%" />` });
                  }
                }}
                className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                title="Insert Image"
              >
                <ImageIcon size={16} />
              </button>

              <div className="relative">
                <button 
                  type="button" 
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                  title="Insert Emoji"
                >
                  <Smile size={16} />
                </button>
                {showEmojiPicker && (
                  <div className="absolute bottom-12 left-0 z-50 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-2 w-64 max-h-48 overflow-y-auto">
                    <div className="grid grid-cols-8 gap-1">
                      {popularEmojis.map(emoji => (
                        <button 
                          key={emoji} 
                          onClick={() => insertEmoji(emoji)}
                          className="hover:bg-gray-100 dark:hover:bg-gray-800 p-1 text-base rounded"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button 
                type="button" 
                onClick={() => setShowDriveModal(true)}
                className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                title="Google Drive Files"
              >
                <HardDrive size={16} />
              </button>
            </div>

            <button 
              onClick={handleClose}
              className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full"
              title="Delete Draft"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Mock Drive Storage Modal */}
      {showDriveModal && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center px-4 py-3 border-b dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <HardDrive size={18} className="text-gmail-blue" />
                Google Drive Storage
              </h3>
              <button onClick={() => setShowDriveModal(false)} className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded-full">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Select file to attach</span>
              <div className="divide-y divide-gray-100 dark:divide-gray-700 max-h-60 overflow-y-auto">
                {mockDriveFiles.map(file => (
                  <button 
                    key={file.id} 
                    onClick={() => attachFromDrive(file)}
                    className="w-full text-left py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-700 flex justify-between items-center rounded"
                  >
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">{file.name}</span>
                    <span className="text-xs text-gray-500">{file.size}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Send Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleScheduleSendSubmit} className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-sm w-full border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center px-4 py-3 border-b dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Clock size={18} className="text-gmail-blue" />
                Schedule Send
              </h3>
              <button type="button" onClick={() => setShowScheduleModal(false)} className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded-full">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Select Date</label>
                <input 
                  type="date" 
                  required
                  value={scheduleDate}
                  onChange={e => setScheduleDate(e.target.value)}
                  className="border dark:border-gray-700 bg-transparent dark:text-white p-2 rounded focus:outline-none focus:ring-1 focus:ring-gmail-blue"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Select Time</label>
                <input 
                  type="time" 
                  required
                  value={scheduleTime}
                  onChange={e => setScheduleTime(e.target.value)}
                  className="border dark:border-gray-700 bg-transparent dark:text-white p-2 rounded focus:outline-none focus:ring-1 focus:ring-gmail-blue"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Timezone</label>
                <select 
                  value={scheduleTz}
                  onChange={e => setScheduleTz(e.target.value)}
                  className="border dark:border-gray-700 bg-transparent dark:text-white p-2 rounded focus:outline-none focus:ring-1 focus:ring-gmail-blue"
                >
                  <option value="UTC">UTC</option>
                  <option value="GMT">GMT</option>
                  <option value="EST">EST</option>
                  <option value="IST">IST</option>
                </select>
              </div>
            </div>
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-700 flex justify-end gap-2 rounded-b-xl">
              <button 
                type="button" 
                onClick={() => setShowScheduleModal(false)}
                className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded font-semibold"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-3 py-1.5 text-xs bg-gmail-blue hover:bg-blue-600 text-white rounded font-semibold"
              >
                Schedule Send
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ComposeWindow;
