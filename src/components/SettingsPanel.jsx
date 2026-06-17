import React, { useState } from 'react';
import { useEmailStore } from '../store/useEmailStore';
import { Moon, Sun, Layout, Trash2, Plus, Edit, Check } from 'lucide-react';

const SettingsPanel = () => {
  const { settings, updateSettings, addSignature, updateSignature, deleteSignature, setDefaultSignature } = useEmailStore();
  const { theme, density, signatures, notifications } = settings;

  const [newSigName, setNewSigName] = useState('');
  const [newSigContent, setNewSigContent] = useState('');
  const [isAddingSig, setIsAddingSig] = useState(false);
  const [editingSigId, setEditingSigId] = useState(null);

  const handleAddSig = (e) => {
    e.preventDefault();
    if (!newSigName || !newSigContent) return;
    if (editingSigId) {
      updateSignature(editingSigId, newSigName, newSigContent);
      setEditingSigId(null);
    } else {
      addSignature(newSigName, newSigContent);
    }
    setNewSigName('');
    setNewSigContent('');
    setIsAddingSig(false);
  };

  const handleEditSig = (sig) => {
    setEditingSigId(sig.id);
    setNewSigName(sig.name);
    setNewSigContent(sig.content);
    setIsAddingSig(true);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 max-w-4xl mx-auto flex flex-col gap-8 bg-gray-50 dark:bg-gray-900 rounded-xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-800">
          Dashboard Settings
        </h2>
      </div>

      {/* Theme Picker */}
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Theme Preference</h3>
        <p className="text-xs text-gray-500">Toggle between Light and Dark interface modes.</p>
        <div className="flex gap-4 mt-2">
          <button 
            onClick={() => updateSettings({ theme: 'light' })}
            className={`flex items-center gap-2 px-5 py-3 border rounded-xl text-sm font-medium transition-all ${theme === 'light' ? 'border-gmail-blue bg-gmail-hoverBg text-gmail-blue shadow-sm' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}
          >
            <Sun size={18} /> Light Mode
          </button>
          <button 
            onClick={() => updateSettings({ theme: 'dark' })}
            className={`flex items-center gap-2 px-5 py-3 border rounded-xl text-sm font-medium transition-all ${theme === 'dark' ? 'border-gmail-blue bg-gmail-darkActiveBg text-white shadow-sm' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}
          >
            <Moon size={18} /> Dark Mode
          </button>
        </div>
      </div>

      {/* Display Density */}
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Inbox Display Density</h3>
        <p className="text-xs text-gray-500">Choose how compact email listings should appear.</p>
        <div className="flex gap-4 mt-2">
          <button 
            onClick={() => updateSettings({ density: 'comfortable' })}
            className={`flex items-center gap-2 px-5 py-3 border rounded-xl text-sm font-medium transition-all ${density === 'comfortable' ? 'border-gmail-blue bg-gmail-hoverBg text-gmail-blue shadow-sm' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}
          >
            <Layout size={18} /> Comfortable View
          </button>
          <button 
            onClick={() => updateSettings({ density: 'compact' })}
            className={`flex items-center gap-2 px-5 py-3 border rounded-xl text-sm font-medium transition-all ${density === 'compact' ? 'border-gmail-blue bg-gmail-hoverBg text-gmail-blue shadow-sm' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}
          >
            <Layout size={18} className="rotate-90" /> Compact View
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Alert Notifications</h3>
        <label className="flex items-center gap-3 mt-2 cursor-pointer select-none">
          <input 
            type="checkbox" 
            checked={notifications} 
            onChange={(e) => updateSettings({ notifications: e.target.checked })}
            className="w-4 h-4 rounded text-gmail-blue focus:ring-gmail-blue border-gray-300 dark:border-gray-700 focus:outline-none"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">Enable desktop alerts for incoming messages</span>
        </label>
      </div>

      {/* Signature Management */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Email Signatures</h3>
            <p className="text-xs text-gray-500">Signatures automatically append to the bottom of compose windows.</p>
          </div>
          {!isAddingSig && (
            <button 
              onClick={() => { setIsAddingSig(true); setEditingSigId(null); }}
              className="flex items-center gap-1 px-3 py-1.5 bg-gmail-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-600 focus:outline-none"
            >
              <Plus size={14} /> Add New
            </button>
          )}
        </div>

        {isAddingSig && (
          <form onSubmit={handleAddSig} className="bg-white dark:bg-gray-800 p-4 border dark:border-gray-700 rounded-xl flex flex-col gap-3">
            <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">{editingSigId ? 'Edit Signature' : 'New Signature'}</h4>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Signature Name</label>
              <input 
                type="text" 
                value={newSigName} 
                onChange={(e) => setNewSigName(e.target.value)}
                placeholder="e.g. Work Signature"
                required
                className="border dark:border-gray-700 bg-transparent text-sm dark:text-white p-2 rounded focus:outline-none focus:ring-1 focus:ring-gmail-blue"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Signature Body (HTML / Text)</label>
              <textarea 
                value={newSigContent} 
                onChange={(e) => setNewSigContent(e.target.value)}
                placeholder="Regards,<br/>Jon Behr"
                required
                rows={3}
                className="border dark:border-gray-700 bg-transparent text-sm dark:text-white p-2 rounded focus:outline-none focus:ring-1 focus:ring-gmail-blue"
              />
            </div>
            <div className="flex gap-2 justify-end mt-1">
              <button 
                type="button" 
                onClick={() => { setIsAddingSig(false); setEditingSigId(null); setNewSigName(''); setNewSigContent(''); }}
                className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-3 py-1.5 text-xs bg-gmail-blue hover:bg-blue-600 text-white rounded font-semibold"
              >
                Save Signature
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-col gap-2">
          {signatures.length === 0 ? (
            <div className="text-center py-6 text-sm text-gray-500 border border-dashed rounded-xl dark:border-gray-700">
              No signatures created yet.
            </div>
          ) : (
            <div className="grid gap-3">
              {signatures.map(sig => (
                <div key={sig.id} className="bg-white dark:bg-gray-800 p-4 border dark:border-gray-700 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{sig.name}</span>
                      {sig.isDefault && (
                        <span className="text-[10px] bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Check size={8} /> Default
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 truncate max-w-lg" dangerouslySetInnerHTML={{ __html: sig.content }}></div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!sig.isDefault && (
                      <button 
                        onClick={() => setDefaultSignature(sig.id)}
                        className="text-xs text-gmail-blue hover:underline font-semibold"
                      >
                        Set Default
                      </button>
                    )}
                    <button 
                      onClick={() => handleEditSig(sig)}
                      className="p-1.5 text-gray-500 hover:text-gmail-blue hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      title="Edit"
                    >
                      <Edit size={14} />
                    </button>
                    <button 
                      onClick={() => deleteSignature(sig.id)}
                      className="p-1.5 text-gray-500 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
