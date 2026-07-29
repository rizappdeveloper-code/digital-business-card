import React, { useState } from 'react';
import { X, Copy, Check, QrCode, Share2, ExternalLink, Sparkles } from 'lucide-react';
import { ProfileData, ThemeConfig } from '../types';

interface ShareModalProps {
  profile: ProfileData;
  theme: ThemeConfig;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ profile, theme, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const profileUrl = window.location.href;

  const handleCopy = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        id="share-modal"
        className={`w-full max-w-md rounded-2xl p-6 border shadow-2xl relative text-center transition-all ${theme.cardClass}`}
      >
        {/* Close Button */}
        <button
          id="close-share-modal-btn"
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${theme.buttonClass}`}
          aria-label="Close share modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col items-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mb-3">
            <Share2 className="w-6 h-6" />
          </div>
          <h2 className={`text-xl font-bold ${theme.textPrimary}`}>
            Share {profile.name}'s Card
          </h2>
          <p className={`text-xs ${theme.textSecondary}`}>
            Scan QR code or copy direct profile link
          </p>
        </div>

        {/* QR Code Canvas Representation */}
        <div className="p-4 rounded-2xl bg-white text-slate-900 inline-block shadow-lg mb-5 mx-auto border border-slate-200">
          <div className="w-40 h-40 bg-slate-900 rounded-xl p-2.5 flex flex-col items-center justify-between relative overflow-hidden">
            {/* Visual SVG QR pattern */}
            <div className="grid grid-cols-6 gap-1.5 w-full h-full p-1">
              {[...Array(36)].map((_, i) => (
                <div
                  key={i}
                  className={`rounded-sm transition-all ${
                    (i % 2 === 0 || i % 5 === 0 || i < 6 || i > 30)
                      ? 'bg-white'
                      : 'bg-indigo-500/80'
                  }`}
                />
              ))}
            </div>
            {/* Center Avatar Badge */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-indigo-600 p-0.5 shadow-md">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
          <p className="text-[10px] font-mono font-bold text-slate-600 mt-2 uppercase tracking-wider">
            {profile.handle} • SCAN TO VIEW
          </p>
        </div>

        {/* Copy Link Input */}
        <div className="space-y-3 mb-4">
          <div className={`p-2 pl-3.5 rounded-xl border flex items-center justify-between gap-2 ${theme.buttonClass}`}>
            <span className={`text-xs font-mono truncate text-left ${theme.textSecondary}`}>
              {profileUrl}
            </span>
            <button
              id="copy-card-link-btn"
              onClick={handleCopy}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 ${
                copied ? 'bg-emerald-500 text-slate-950' : theme.accentClass
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick Tips */}
        <p className={`text-[11px] ${theme.textSecondary} flex items-center justify-center gap-1`}>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Pro Tip: Paste this link into your Instagram Bio or LinkedIn profile!
        </p>
      </div>
    </div>
  );
};
