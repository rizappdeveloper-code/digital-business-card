import React, { useState } from 'react';
import { X, Plus, Trash2, Save, Image, Link as LinkIcon, User, Sparkles } from 'lucide-react';
import { ProfileData, SocialLink, ThemeConfig } from '../types';

interface EditProfileModalProps {
  profile: ProfileData;
  theme: ThemeConfig;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedProfile: ProfileData) => void;
}

const sampleAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  profile,
  theme,
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<ProfileData>({ ...profile });
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkBadge, setNewLinkBadge] = useState('');

  if (!isOpen) return null;

  const handleAddLink = () => {
    if (!newLinkTitle.trim() || !newLinkUrl.trim()) return;

    const newLink: SocialLink = {
      id: Date.now().toString(),
      title: newLinkTitle,
      url: newLinkUrl,
      iconName: 'Globe',
      badge: newLinkBadge.trim() || undefined,
      color: 'from-indigo-600 to-purple-600',
      clicks: 0,
    };

    setFormData({
      ...formData,
      links: [...formData.links, newLink],
    });

    setNewLinkTitle('');
    setNewLinkUrl('');
    setNewLinkBadge('');
  };

  const handleRemoveLink = (id: string) => {
    setFormData({
      ...formData,
      links: formData.links.filter(l => l.id !== id),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        id="edit-profile-modal"
        className={`w-full max-w-2xl my-8 rounded-2xl p-5 sm:p-8 border shadow-2xl relative transition-all ${theme.cardClass}`}
      >
        {/* Close Button */}
        <button
          id="close-edit-modal-btn"
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${theme.buttonClass}`}
          aria-label="Close edit profile"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`text-2xl font-bold ${theme.textPrimary}`}>
              Customize Bio Card
            </h2>
            <p className={`text-xs sm:text-sm ${theme.textSecondary}`}>
              Edit your name, photo, bio, status, and custom links in real-time
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Avatar Selection */}
          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${theme.textSecondary}`}>
              Profile Photo / Avatar
            </label>
            <div className="flex items-center gap-3 mb-3">
              <img
                src={formData.avatarUrl}
                alt="Current avatar preview"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-500/50 shadow-md shrink-0"
              />
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Image URL or choose preset below"
                  value={formData.avatarUrl}
                  onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme.buttonClass} ${theme.textPrimary}`}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[11px] font-medium ${theme.textSecondary}`}>Presets:</span>
              {sampleAvatars.map((url, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setFormData({ ...formData, avatarUrl: url })}
                  className="w-8 h-8 rounded-full overflow-hidden border border-slate-700 hover:ring-2 ring-indigo-400 transition-all"
                >
                  <img src={url} alt={`Avatar option ${idx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Name & Handle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${theme.textSecondary}`}>
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme.buttonClass} ${theme.textPrimary}`}
              />
            </div>
            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${theme.textSecondary}`}>
                Username / Handle
              </label>
              <input
                type="text"
                value={formData.handle}
                onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                required
                className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme.buttonClass} ${theme.textPrimary}`}
              />
            </div>
          </div>

          {/* Title & Bio */}
          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${theme.textSecondary}`}>
              Professional Title / Tagline
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 ${theme.buttonClass} ${theme.textPrimary}`}
            />
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${theme.textSecondary}`}>
              Bio Description
            </label>
            <textarea
              rows={2}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className={`w-full p-3.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none ${theme.buttonClass} ${theme.textPrimary}`}
            />
          </div>

          {/* Status Badge */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${theme.textSecondary}`}>
                Current Status Badge
              </label>
              <input
                type="text"
                value={formData.statusText}
                onChange={(e) => setFormData({ ...formData, statusText: e.target.value })}
                className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme.buttonClass} ${theme.textPrimary}`}
              />
            </div>
            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${theme.textSecondary}`}>
                Emoji
              </label>
              <input
                type="text"
                value={formData.statusEmoji}
                onChange={(e) => setFormData({ ...formData, statusEmoji: e.target.value })}
                className={`w-full px-3.5 py-2 rounded-xl text-sm border text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme.buttonClass} ${theme.textPrimary}`}
              />
            </div>
          </div>

          {/* Custom Links Management */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className={`text-xs font-semibold uppercase tracking-wider ${theme.textSecondary}`}>
                Custom Bio Links ({formData.links.length})
              </label>
            </div>

            {/* Link List */}
            <div className="space-y-2 mb-3 max-h-48 overflow-y-auto pr-1">
              {formData.links.map((link) => (
                <div
                  key={link.id}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${theme.buttonClass}`}
                >
                  <div className="truncate flex-1">
                    <p className={`text-xs font-bold truncate ${theme.textPrimary}`}>{link.title}</p>
                    <p className={`text-[11px] truncate ${theme.textSecondary}`}>{link.url}</p>
                  </div>
                  {link.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-medium">
                      {link.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveLink(link.id)}
                    className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/20 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add New Link Box */}
            <div className="p-3 rounded-xl border border-dashed border-slate-700 bg-slate-900/40 space-y-2">
              <p className={`text-xs font-medium text-slate-300 flex items-center gap-1`}>
                <Plus className="w-3.5 h-3.5 text-indigo-400" />
                Add New Social or Web Link
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Button Title (e.g., My Portfolio)"
                  value={newLinkTitle}
                  onChange={(e) => setNewLinkTitle(e.target.value)}
                  className="px-3 py-1.5 rounded-lg text-xs bg-slate-800 text-slate-100 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <input
                  type="text"
                  placeholder="URL (e.g., https://mywebsite.com)"
                  value={newLinkUrl}
                  onChange={(e) => setNewLinkUrl(e.target.value)}
                  className="px-3 py-1.5 rounded-lg text-xs bg-slate-800 text-slate-100 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Badge (Optional e.g. New, 50% Off)"
                  value={newLinkBadge}
                  onChange={(e) => setNewLinkBadge(e.target.value)}
                  className="px-3 py-1.5 rounded-lg text-xs bg-slate-800 text-slate-100 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 flex-1"
                />
                <button
                  type="button"
                  onClick={handleAddLink}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shrink-0"
                >
                  Add Link
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium ${theme.buttonClass}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 ${theme.accentClass}`}
            >
              <Save className="w-4 h-4" />
              Save Bio Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
