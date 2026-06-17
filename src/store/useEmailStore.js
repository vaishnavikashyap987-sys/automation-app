import { create } from 'zustand';

// Pre-populate with robust mock emails
const initialEmails = [
  {
    id: 'msg-1',
    senderName: 'Google Workspace Team',
    senderEmail: 'workspace-noreply@google.com',
    recipient: 'user@gmail.com',
    cc: [],
    bcc: [],
    subject: 'Get started with Google Workspace',
    body: `<h3>Welcome to your new workspace!</h3>
           <p>Here are 3 tips to get you started:</p>
           <ul>
             <li>Set up your profile picture and signature.</li>
             <li>Install Gmail on your mobile device.</li>
             <li>Import your existing contacts.</li>
           </ul>
           <p>Best regards,<br/>The Google Workspace Team</p>`,
    date: new Date(Date.now() - 3600000 * 2).toISOString(),
    isStarred: true,
    isImportant: true,
    isRead: false,
    folder: 'inbox',
    attachments: []
  },
  {
    id: 'msg-2',
    senderName: 'Github',
    senderEmail: 'noreply@github.com',
    recipient: 'user@gmail.com',
    cc: [],
    bcc: [],
    subject: '[GitHub] Security Alert: New login detected',
    body: `<p>We noticed a login to your account from a new IP address: <strong>192.168.1.102</strong>.</p>
           <p>If this was you, no action is needed. If you do not recognize this login, please change your password immediately.</p>
           <p>Sincerely,<br/>GitHub Security</p>`,
    date: new Date(Date.now() - 3600000 * 8).toISOString(),
    isStarred: false,
    isImportant: true,
    isRead: true,
    folder: 'inbox',
    attachments: []
  },
  {
    id: 'msg-3',
    senderName: 'Brevo Support',
    senderEmail: 'support@brevo.com',
    recipient: 'user@gmail.com',
    cc: [],
    bcc: [],
    subject: 'Your monthly campaign report is ready',
    body: `<p>Hi there,</p>
           <p>Your marketing campaigns performed exceptionally well this month! Here is a summary of the statistics:</p>
           <ul>
             <li><strong>Emails Sent:</strong> 45,200</li>
             <li><strong>Open Rate:</strong> 24.8%</li>
             <li><strong>Click-Through Rate:</strong> 3.6%</li>
           </ul>
           <p>Review the full report inside your console.</p>`,
    date: new Date(Date.now() - 3600000 * 24).toISOString(),
    isStarred: false,
    isImportant: false,
    isRead: false,
    folder: 'inbox',
    attachments: [
      { name: 'monthly_report_june.pdf', size: 1048576, type: 'application/pdf' }
    ]
  },
  {
    id: 'msg-4',
    senderName: 'Airbnb Customer Service',
    senderEmail: 'noreply@airbnb.com',
    recipient: 'user@gmail.com',
    cc: [],
    bcc: [],
    subject: 'Your reservation in Paris is confirmed!',
    body: `<p>Pack your bags! Your stay at "Charming Studio near Eiffel Tower" is confirmed from June 20 to June 25.</p>
           <p>Host: Marie. Check-in instructions are attached.</p>`,
    date: new Date(Date.now() - 3600000 * 48).toISOString(),
    isStarred: true,
    isImportant: false,
    isRead: true,
    folder: 'inbox',
    attachments: [
      { name: 'checkin_guide.docx', size: 524288, type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
    ]
  },
  {
    id: 'msg-5',
    senderName: 'Figma Team',
    senderEmail: 'info@figma.com',
    recipient: 'user@gmail.com',
    cc: [],
    bcc: [],
    subject: 'New comments on "Marketing UI mockups"',
    body: `<p>Alex commented on your design file:</p>
           <blockquote>"Looks amazing! Let's update the sidebar accent to light green to give it a fresh look."</blockquote>
           <p><a href="#">Click here to reply in Figma</a></p>`,
    date: new Date(Date.now() - 3600000 * 72).toISOString(),
    isStarred: false,
    isImportant: false,
    isRead: true,
    folder: 'inbox',
    attachments: []
  },
  {
    id: 'msg-6',
    senderName: 'Spam Offer',
    senderEmail: 'win-free-cash@spambot.net',
    recipient: 'user@gmail.com',
    cc: [],
    bcc: [],
    subject: '!!! CONGRATULATIONS !!! You won $10,000,000',
    body: `<p>Dear lucky winner,</p>
           <p>Click this link to claim your cash inheritance immediately. No fees required!</p>`,
    date: new Date(Date.now() - 3600000 * 96).toISOString(),
    isStarred: false,
    isImportant: false,
    isRead: true,
    folder: 'spam',
    attachments: []
  }
];

export const useEmailStore = create((set, get) => {
  // Load initial store settings from localStorage
  const savedSettings = JSON.parse(localStorage.getItem('gmail_settings') || '{}');
  const defaultSettings = {
    theme: savedSettings.theme || 'light',
    density: savedSettings.density || 'comfortable',
    signatures: savedSettings.signatures || [
      { id: 'sig-1', name: 'Standard Signature', content: '<p>Regards,<br/><strong>Jon Behr</strong><br/>UAV Specialist</p>', isDefault: true }
    ],
    notifications: savedSettings.notifications !== undefined ? savedSettings.notifications : true
  };

  // Load emails from localStorage or use initialEmails
  const savedEmails = JSON.parse(localStorage.getItem('gmail_emails') || 'null');
  const emails = savedEmails || initialEmails;

  return {
    emails,
    composeState: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      draftId: null,
      to: '',
      cc: '',
      bcc: '',
      showCc: false,
      showBcc: false,
      subject: '',
      body: '',
      attachments: [],
      scheduledAt: null
    },
    settings: defaultSettings,

    // Emails Actions
    setEmails: (newEmails) => {
      set({ emails: newEmails });
      localStorage.setItem('gmail_emails', JSON.stringify(newEmails));
    },

    addEmail: (email) => {
      const updated = [email, ...get().emails];
      get().setEmails(updated);
    },

    updateEmail: (id, updates) => {
      const updated = get().emails.map(e => e.id === id ? { ...e, ...updates } : e);
      get().setEmails(updated);
    },

    deleteEmail: (id) => {
      const target = get().emails.find(e => e.id === id);
      if (!target) return;

      if (target.folder === 'trash') {
        // Permanent delete
        const updated = get().emails.filter(e => e.id !== id);
        get().setEmails(updated);
      } else {
        // Move to trash
        get().updateEmail(id, { folder: 'trash' });
      }
    },

    restoreEmail: (id) => {
      get().updateEmail(id, { folder: 'inbox' });
    },

    starEmail: (id) => {
      const target = get().emails.find(e => e.id === id);
      if (target) {
        get().updateEmail(id, { isStarred: !target.isStarred });
      }
    },

    importantEmail: (id) => {
      const target = get().emails.find(e => e.id === id);
      if (target) {
        get().updateEmail(id, { isImportant: !target.isImportant });
      }
    },

    readEmail: (id, isRead) => {
      get().updateEmail(id, { isRead });
    },

    moveEmail: (id, folder) => {
      get().updateEmail(id, { folder });
    },

    // Compose Actions
    setComposeOpen: (isOpen) => {
      set(state => ({ composeState: { ...state.composeState, isOpen } }));
      if (!isOpen) {
        // Reset compose fields on close unless it's minimized
        if (!get().composeState.isMinimized) {
          get().resetCompose();
        }
      }
    },

    setComposeMinimized: (isMinimized) => {
      set(state => ({ composeState: { ...state.composeState, isMinimized } }));
    },

    setComposeMaximized: (isMaximized) => {
      set(state => ({ composeState: { ...state.composeState, isMaximized } }));
    },

    updateCompose: (fields) => {
      set(state => ({ composeState: { ...state.composeState, ...fields } }));
    },

    resetCompose: () => {
      set({
        composeState: {
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
          draftId: null,
          to: '',
          cc: '',
          bcc: '',
          showCc: false,
          showBcc: false,
          subject: '',
          body: '',
          attachments: [],
          scheduledAt: null
        }
      });
    },

    // Save Draft
    saveDraft: () => {
      const { draftId, to, cc, bcc, subject, body, attachments } = get().composeState;
      
      // Don't save empty drafts
      if (!to && !subject && !body && attachments.length === 0) return;

      const id = draftId || `draft-${Date.now()}`;
      const existingDraft = get().emails.find(e => e.id === id);

      const draftObj = {
        id,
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
        folder: 'drafts',
        attachments
      };

      if (existingDraft) {
        get().updateEmail(id, draftObj);
      } else {
        get().addEmail(draftObj);
        set(state => ({ composeState: { ...state.composeState, draftId: id } }));
      }
    },

    deleteDraft: (id) => {
      const updated = get().emails.filter(e => e.id !== id);
      get().setEmails(updated);
    },

    // Settings actions
    updateSettings: (fields) => {
      set(state => {
        const updated = { ...state.settings, ...fields };
        localStorage.setItem('gmail_settings', JSON.stringify(updated));
        
        // Update body dark class
        if (fields.theme) {
          if (fields.theme === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
        return { settings: updated };
      });
    },

    addSignature: (name, content) => {
      set(state => {
        const newSig = { id: `sig-${Date.now()}`, name, content, isDefault: state.settings.signatures.length === 0 };
        const signatures = [...state.settings.signatures, newSig];
        const settings = { ...state.settings, signatures };
        localStorage.setItem('gmail_settings', JSON.stringify(settings));
        return { settings };
      });
    },

    updateSignature: (id, name, content) => {
      set(state => {
        const signatures = state.settings.signatures.map(s => s.id === id ? { ...s, name, content } : s);
        const settings = { ...state.settings, signatures };
        localStorage.setItem('gmail_settings', JSON.stringify(settings));
        return { settings };
      });
    },

    deleteSignature: (id) => {
      set(state => {
        const signatures = state.settings.signatures.filter(s => s.id !== id);
        // Make the first one default if we deleted a default one
        if (signatures.length > 0 && !signatures.some(s => s.isDefault)) {
          signatures[0].isDefault = true;
        }
        const settings = { ...state.settings, signatures };
        localStorage.setItem('gmail_settings', JSON.stringify(settings));
        return { settings };
      });
    },

    setDefaultSignature: (id) => {
      set(state => {
        const signatures = state.settings.signatures.map(s => ({ ...s, isDefault: s.id === id }));
        const settings = { ...state.settings, signatures };
        localStorage.setItem('gmail_settings', JSON.stringify(settings));
        return { settings };
      });
    }
  };
});
