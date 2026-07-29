import React, { useState } from 'react';
import { X, Send, Mail, Phone, MapPin, CheckCircle2, Sparkles, MessageSquare } from 'lucide-react';
import { ProfileData, ThemeConfig } from '../types';

interface ContactModalProps {
  profile: ProfileData;
  theme: ThemeConfig;
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ profile, theme, isOpen, onClose }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);
  const [showAlertMessage, setShowAlertMessage] = useState(false);

  if (!isOpen) return null;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      setMessage('');
      setSenderName('');
      setSenderEmail('');
      onClose();
    }, 2500);
  };

  const triggerQuickHelloAlert = () => {
    setShowAlertMessage(true);
    setTimeout(() => setShowAlertMessage(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div 
        id="contact-modal" 
        className={`w-full max-w-lg rounded-2xl p-6 sm:p-8 border shadow-2xl relative transition-all duration-300 ${theme.cardClass}`}
      >
        {/* Close Button */}
        <button
          id="close-contact-modal-btn"
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${theme.buttonClass}`}
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`text-2xl font-bold ${theme.textPrimary}`}>
              Contact {profile.name}
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>
              Send a direct note or get in touch via email
            </p>
          </div>
        </div>

        {/* Quick Pop-up Alert Demo Banner */}
        {showAlertMessage && (
          <div 
            id="quick-hello-alert-banner"
            className="mb-5 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center gap-3 animate-bounce"
          >
            <Sparkles className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <p className="font-bold text-sm">Hello from {profile.name}! 👋</p>
              <p className="text-xs text-emerald-200/80">
                "Thanks for stopping by my Digital Business Card! Let's connect!"
              </p>
            </div>
          </div>
        )}

        {/* Quick Hello Trigger Button */}
        <div className="mb-6">
          <button
            id="trigger-hello-alert-btn"
            onClick={triggerQuickHelloAlert}
            className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            Click for Instant 'Hello' Alert Pop-Up
          </button>
        </div>

        {/* Direct Contact Options */}
        <div className="space-y-3 mb-6">
          {/* Email */}
          <div className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${theme.buttonClass}`}>
            <div className="flex items-center gap-3 overflow-hidden">
              <Mail className="w-5 h-5 text-indigo-400 shrink-0" />
              <div className="truncate">
                <p className={`text-xs ${theme.textSecondary}`}>Direct Email</p>
                <p className={`text-sm font-medium truncate ${theme.textPrimary}`}>{profile.email}</p>
              </div>
            </div>
            <button
              id="copy-email-btn"
              onClick={() => handleCopy(profile.email, 'email')}
              className="px-3 py-1.5 text-xs rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 font-medium shrink-0 transition-colors"
            >
              {copiedField === 'email' ? 'Copied!' : 'Copy'}
            </button>
          </div>

          {/* Phone */}
          {profile.phone && (
            <div className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${theme.buttonClass}`}>
              <div className="flex items-center gap-3 overflow-hidden">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="truncate">
                  <p className={`text-xs ${theme.textSecondary}`}>Phone / WhatsApp</p>
                  <p className={`text-sm font-medium truncate ${theme.textPrimary}`}>{profile.phone}</p>
                </div>
              </div>
              <button
                id="copy-phone-btn"
                onClick={() => handleCopy(profile.phone, 'phone')}
                className="px-3 py-1.5 text-xs rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-medium shrink-0 transition-colors"
              >
                {copiedField === 'phone' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          )}

          {/* Location */}
          {profile.location && (
            <div className={`p-3 rounded-xl border flex items-center gap-3 ${theme.buttonClass}`}>
              <MapPin className="w-5 h-5 text-rose-400 shrink-0" />
              <div>
                <p className={`text-xs ${theme.textSecondary}`}>Location</p>
                <p className={`text-sm font-medium ${theme.textPrimary}`}>{profile.location}</p>
              </div>
            </div>
          )}
        </div>

        {/* Message Form */}
        {sentSuccess ? (
          <div 
            id="message-sent-banner" 
            className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-center space-y-2 animate-scale-up"
          >
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Message Delivered!</h3>
            <p className="text-xs text-emerald-200">
              Thanks {senderName || 'there'}! Your message has been sent to {profile.name}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSend} className="space-y-3">
            <p className={`text-xs font-semibold uppercase tracking-wider ${theme.textSecondary}`}>
              Or Send a Quick Message
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                id="contact-sender-name"
                type="text"
                placeholder="Your Name"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                required
                className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme.buttonClass} ${theme.textPrimary}`}
              />
              <input
                id="contact-sender-email"
                type="email"
                placeholder="Your Email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                required
                className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${theme.buttonClass} ${theme.textPrimary}`}
              />
            </div>
            <textarea
              id="contact-sender-message"
              rows={3}
              placeholder="Say hello or share a project idea..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className={`w-full p-3.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none ${theme.buttonClass} ${theme.textPrimary}`}
            />
            <button
              id="submit-contact-message-btn"
              type="submit"
              className={`w-full py-3 px-4 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all ${theme.accentClass}`}
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
