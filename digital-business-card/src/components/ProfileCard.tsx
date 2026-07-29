import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Globe, 
  Youtube, 
  Calendar, 
  MessageSquare, 
  Share2, 
  Edit3, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  ExternalLink,
  BookOpen,
  Rocket
} from 'lucide-react';
import { ProfileData, SocialLink, ThemeConfig, ThemeKey } from '../types';

interface ProfileCardProps {
  profile: ProfileData;
  theme: ThemeConfig;
  onOpenContact: () => void;
  onOpenEdit: () => void;
  onOpenShare: () => void;
  onOpenGuide: () => void;
  onLinkClick: (linkId: string) => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  profile,
  theme,
  onOpenContact,
  onOpenEdit,
  onOpenShare,
  onOpenGuide,
  onLinkClick,
}) => {
  const [clickedToast, setClickedToast] = useState<string | null>(null);

  const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'github': return <Github className="w-5 h-5" />;
      case 'linkedin': return <Linkedin className="w-5 h-5" />;
      case 'twitter': return <Twitter className="w-5 h-5" />;
      case 'youtube': return <Youtube className="w-5 h-5" />;
      case 'calendar': return <Calendar className="w-5 h-5" />;
      case 'globe': default: return <Globe className="w-5 h-5" />;
    }
  };

  const handleLinkItemClick = (e: React.MouseEvent, link: SocialLink) => {
    onLinkClick(link.id);
    setClickedToast(`Opened ${link.title}`);
    setTimeout(() => setClickedToast(null), 2500);
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-6">
      {/* Deploy to Vercel Guide Floating Notice Bar */}
      <div 
        id="deploy-guide-banner"
        onClick={onOpenGuide}
        className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border border-amber-500/40 text-amber-200 flex items-center justify-between gap-3 cursor-pointer hover:border-amber-400 transition-all shadow-lg group"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/30 text-amber-300 group-hover:scale-110 transition-transform">
            <Rocket className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              Beginner Micro-Step Deployment Guide
              <span className="text-[10px] px-2 py-0.2 rounded-full bg-amber-400/20 text-amber-200">New</span>
            </p>
            <p className="text-[11px] text-amber-200/80">
              How to export code & launch live on Vercel/GitHub in 3 minutes ➔
            </p>
          </div>
        </div>
        <BookOpen className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform shrink-0" />
      </div>

      {/* Main Linktree Bio Card */}
      <div 
        id="main-profile-card"
        className={`w-full rounded-3xl p-6 sm:p-8 border shadow-2xl transition-all duration-300 relative overflow-hidden ${theme.cardClass}`}
      >
        {/* Background Subtle Accent Glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

        {/* Top Action Bar (Edit & Share) */}
        <div className="flex items-center justify-between mb-6">
          <button
            id="open-edit-profile-btn"
            onClick={onOpenEdit}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${theme.buttonClass}`}
            title="Edit profile info"
          >
            <Edit3 className="w-3.5 h-3.5 text-indigo-400" />
            Customize Card
          </button>

          <button
            id="open-share-card-btn"
            onClick={onOpenShare}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${theme.buttonClass}`}
            title="Share card link"
          >
            <Share2 className="w-3.5 h-3.5 text-indigo-400" />
            Share / QR
          </button>
        </div>

        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-6">
          {/* Avatar Container with status badge */}
          <div className="relative mb-4 group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-xl group-hover:scale-105 transition-transform duration-300">
              <img
                id="profile-avatar-img"
                src={profile.avatarUrl}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover border-2 border-slate-900"
              />
            </div>
            {profile.statusText && (
              <div 
                id="status-emoji-badge"
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/90 text-white text-xs font-medium border border-indigo-500/40 shadow-lg flex items-center gap-1 whitespace-nowrap"
              >
                <span>{profile.statusEmoji || '⚡'}</span>
                <span className="text-[11px] font-semibold text-slate-200">{profile.statusText}</span>
              </div>
            )}
          </div>

          {/* Name & Title */}
          <div className="mt-2 space-y-1">
            <div className="flex items-center justify-center gap-2">
              <h1 id="profile-name" className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${theme.textPrimary}`}>
                {profile.name}
              </h1>
              {profile.verified && (
                <CheckCircle2 className="w-5 h-5 text-indigo-400 fill-indigo-400/20 shrink-0" title="Verified Creator" />
              )}
            </div>

            <p id="profile-handle" className={`text-xs font-mono font-medium ${theme.textSecondary}`}>
              {profile.handle}
            </p>

            <p id="profile-title" className={`text-sm font-semibold text-indigo-400 pt-1`}>
              {profile.title}
            </p>
          </div>

          {/* Bio text */}
          <p id="profile-bio" className={`text-xs sm:text-sm mt-3 max-w-md leading-relaxed ${theme.textSecondary}`}>
            {profile.bio}
          </p>

          {profile.location && (
            <div className={`mt-2 flex items-center gap-1 text-xs ${theme.textSecondary}`}>
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>{profile.location}</span>
            </div>
          )}

          {/* Primary Action Button ("Contact Me") */}
          <div className="w-full mt-6">
            <button
              id="main-contact-me-btn"
              onClick={onOpenContact}
              className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-xl transition-all duration-300 transform active:scale-[0.98] ${theme.accentClass}`}
            >
              <MessageSquare className="w-4 h-4" />
              Contact Me
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/20 ml-1">
                Pop-up
              </span>
            </button>
          </div>
        </div>

        {/* Link List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className={`text-xs font-bold uppercase tracking-wider ${theme.textSecondary}`}>
              Connect & Links
            </p>
            <span className={`text-[10px] font-mono ${theme.textSecondary}`}>
              {profile.links.length} Active
            </span>
          </div>

          <div className="space-y-2.5">
            {profile.links.map((link) => (
              <a
                key={link.id}
                id={`social-link-${link.id}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleLinkItemClick(e, link)}
                className={`group p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg ${theme.buttonClass}`}
              >
                <div className="flex items-center gap-3.5 overflow-hidden">
                  <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 group-hover:scale-110 transition-transform shrink-0">
                    {getIcon(link.iconName)}
                  </div>
                  <div className="truncate text-left">
                    <p className={`text-sm font-bold truncate group-hover:text-indigo-300 transition-colors ${theme.textPrimary}`}>
                      {link.title}
                    </p>
                    <p className={`text-[11px] font-mono truncate opacity-70 ${theme.textSecondary}`}>
                      {link.url.replace(/^https?:\/\//, '')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {link.badge && (
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {link.badge}
                    </span>
                  )}
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Click Toast Feedback */}
        {clickedToast && (
          <div className="mt-4 p-2.5 rounded-xl bg-indigo-600 text-white text-xs text-center font-medium shadow-lg animate-fade-in flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            {clickedToast}
          </div>
        )}

        {/* Footer info */}
        <div className="mt-8 pt-4 border-t border-slate-800/80 text-center">
          <p className={`text-[11px] ${theme.textSecondary}`}>
            Created with AI Studio • Ready for instant deployment to Vercel
          </p>
        </div>
      </div>
    </div>
  );
};
