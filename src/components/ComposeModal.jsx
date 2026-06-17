import React, { useState } from 'react';
import './ComposeModal.css';

/**
 * ComposeModal - a Gmail‑style compose window.
 * Props:
 *   isOpen   (boolean) – controls visibility
 *   onClose  (function) – called when the modal is dismissed
 */
const ComposeModal = ({ isOpen, onClose }) => {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const handleSend = () => {
    // Placeholder: In a real app this would post to an email service.
    console.log('Sending email', { to, subject, body });
    // Reset fields and close
    setTo('');
    setSubject('');
    setBody('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="compose-modal-overlay" onClick={onClose}>
      <div className="compose-modal" onClick={e => e.stopPropagation()}>
        <div className="compose-header">
          <h3>Compose Mail</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="compose-body">
          <div className="form-group">
            <label>To:</label>
            <input
              type="email"
              className="form-control"
              placeholder="recipient@example.com"
              value={to}
              onChange={e => setTo(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Subject:</label>
            <input
              type="text"
              className="form-control"
              placeholder="Subject"
              value={subject}
              onChange={e => setSubject(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Message:</label>
            <textarea
              className="form-control form-control-textarea"
              placeholder="Write your email…"
              value={body}
              onChange={e => setBody(e.target.value)}
            />
          </div>
        </div>
        <div className="compose-footer">
          <button className="send-btn" onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default ComposeModal;
