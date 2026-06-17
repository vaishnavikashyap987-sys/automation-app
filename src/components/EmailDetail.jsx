import React, { useState } from 'react';
import { useEmailStore } from '../store/useEmailStore';
import { 
  ArrowLeft, Star, AlertOctagon, Trash2, Mail, Folder, Paperclip, 
  CornerUpLeft, CornerUpRight, Download, Send, Check
} from 'lucide-react';

const EmailDetail = ({ email, onBack }) => {
  const { starEmail, importantEmail, deleteEmail, readEmail, moveEmail, addEmail } = useEmailStore();
  const signatures = useEmailStore(state => state.settings.signatures);

  // Quick reply state
  const [quickReplyOpen, setQuickReplyOpen] = useState(false);
  const [quickReplyBody, setQuickReplyBody] = useState('');
  const [downloadingFile, setDownloadingFile] = useState(null);

  const defaultSignature = signatures.find(s => s.isDefault);

  const handleToggleStar = () => starEmail(email.id);
  const handleToggleImportant = () => importantEmail(email.id);
  
  const handleDelete = () => {
    deleteEmail(email.id);
    onBack();
  };

  const handleMarkUnread = () => {
    readEmail(email.id, false);
    onBack();
  };

  const handleDownload = (fileName) => {
    setDownloadingFile(fileName);
    setTimeout(() => {
      setDownloadingFile(null);
      alert(`Successfully downloaded file: ${fileName}`);
    }, 1200);
  };

  const handleSendQuickReply = () => {
    if (!quickReplyBody) return;
    
    // Append signature if available
    let fullBody = quickReplyBody;
    if (defaultSignature) {
      fullBody += `<br/><br/>${defaultSignature.content}`;
    }

    const replyObj = {
      id: `msg-${Date.now()}`,
      senderName: 'Me',
      senderEmail: 'user@gmail.com',
      recipient: email.senderEmail,
      cc: [],
      bcc: [],
      subject: email.subject.startsWith('Re:') ? email.subject : `Re: ${email.subject}`,
      body: fullBody,
      date: new Date().toISOString(),
      isStarred: false,
      isImportant: false,
      isRead: true,
      folder: 'sent',
      attachments: []
    };

    addEmail(replyObj);
    setQuickReplyBody('');
    setQuickReplyOpen(false);
    alert('Reply sent successfully!');
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
      {/* Header action bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition text-gray-600 dark:text-gray-300"
            title="Back to List"
          >
            <ArrowLeft size={16} />
          </button>
          
          <span className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1"></span>

          <button 
            onClick={handleDelete}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded hover:text-red-500 transition text-gray-500"
            title="Delete Email"
          >
            <Trash2 size={16} />
          </button>
          
          <button 
            onClick={handleMarkUnread}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded hover:text-gmail-blue transition text-gray-500"
            title="Mark as Unread"
          >
            <Mail size={16} />
          </button>

          <span className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1"></span>

          <button 
            onClick={handleToggleStar}
            className={`p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded transition ${email.isStarred ? 'text-gmail-yellow' : 'text-gray-500'}`}
            title="Star"
          >
            <Star size={16} className={email.isStarred ? 'fill-gmail-yellow' : ''} />
          </button>

          <button 
            onClick={handleToggleImportant}
            className={`p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded transition ${email.isImportant ? 'text-gmail-yellow' : 'text-gray-500'}`}
            title="Mark Important"
          >
            <AlertOctagon size={16} className={email.isImportant ? 'fill-gmail-yellow' : ''} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <select 
            onChange={(e) => {
              moveEmail(email.id, e.target.value);
              alert(`Moved email to ${e.target.value}`);
              onBack();
            }}
            className="bg-transparent border dark:border-gray-700 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-gmail-blue text-xs text-gray-600 dark:text-gray-300"
            defaultValue=""
          >
            <option value="" disabled>Move to...</option>
            <option value="inbox">Inbox</option>
            <option value="important">Important</option>
            <option value="spam">Spam</option>
            <option value="trash">Trash</option>
          </select>
        </div>
      </div>

      {/* Detail Pane Content */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Subject header */}
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {email.subject}
          </h2>
        </div>

        {/* Sender details */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gmail-blue/15 text-gmail-blue font-bold flex items-center justify-center text-base">
              {email.senderName.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {email.senderName} <span className="text-xs text-gray-500 dark:text-gray-400 font-normal">&lt;{email.senderEmail}&gt;</span>
              </span>
              <span className="text-xs text-gray-500">to {email.recipient}</span>
            </div>
          </div>
          <span className="text-xs text-gray-500">
            {new Date(email.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
          </span>
        </div>

        {/* HTML Email Body Container */}
        <div 
          className="prose prose-sm dark:prose-invert max-w-none text-sm text-gray-800 dark:text-gray-200 min-h-[160px]"
          dangerouslySetInnerHTML={{ __html: email.body }}
        ></div>

        {/* Attachments rendering */}
        {email.attachments && email.attachments.length > 0 && (
          <div className="mt-8 border-t dark:border-gray-700 pt-4">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
              <Paperclip size={14} /> Attachments ({email.attachments.length})
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
              {email.attachments.map((file, idx) => (
                <div key={idx} className="border dark:border-gray-700 rounded-lg p-3 bg-gray-50 dark:bg-gray-900 flex flex-col justify-between h-24">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">{file.name}</span>
                    <span className="text-[10px] text-gray-500">{(file.size / 1024).toFixed(0)} KB</span>
                  </div>
                  <button 
                    onClick={() => handleDownload(file.name)}
                    disabled={downloadingFile === file.name}
                    className="self-end text-xs text-gmail-blue font-semibold hover:underline flex items-center gap-1 disabled:opacity-50"
                  >
                    {downloadingFile === file.name ? (
                      <>Simulating...</>
                    ) : (
                      <><Download size={12} /> Download</>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick inline Reply Form */}
        <div className="mt-8 border-t dark:border-gray-700 pt-6">
          {!quickReplyOpen ? (
            <div className="flex gap-2">
              <button 
                onClick={() => setQuickReplyOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 border dark:border-gray-700 text-sm font-semibold rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
              >
                <CornerUpLeft size={16} /> Reply
              </button>
              <button 
                onClick={() => {
                  useEmailStore.getState().updateCompose({
                    to: email.senderEmail,
                    subject: email.subject.startsWith('Fwd:') ? email.subject : `Fwd: ${email.subject}`,
                    body: `<br/><br/>---------- Forwarded message ----------<br/>From: ${email.senderName} &lt;${email.senderEmail}&gt;<br/>Subject: ${email.subject}<br/>Date: ${email.date}<br/><br/>${email.body}`
                  });
                  useEmailStore.getState().setComposeOpen(true);
                }}
                className="flex items-center gap-1.5 px-4 py-2 border dark:border-gray-700 text-sm font-semibold rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
              >
                <CornerUpRight size={16} /> Forward
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 bg-gray-50 dark:bg-gray-900 border dark:border-gray-700 p-4 rounded-xl">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Replying to <strong>{email.senderEmail}</strong></span>
                <button 
                  onClick={() => setQuickReplyOpen(false)}
                  className="hover:underline"
                >
                  Discard
                </button>
              </div>
              <textarea 
                rows={4}
                value={quickReplyBody}
                onChange={e => setQuickReplyBody(e.target.value)}
                placeholder="Write your response here..."
                className="w-full text-sm p-3 border dark:border-gray-700 bg-white dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-gmail-blue"
              />
              <div className="flex justify-between items-center">
                <button 
                  onClick={handleSendQuickReply}
                  className="flex items-center gap-1.5 px-4 py-2 bg-gmail-blue hover:bg-blue-600 text-white rounded-lg text-sm font-semibold focus:outline-none shadow"
                >
                  <Send size={14} /> Send Reply
                </button>
                {defaultSignature && (
                  <span className="text-[10px] text-gray-400">Default signature will append</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailDetail;
