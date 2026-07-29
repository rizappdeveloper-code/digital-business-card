import React, { useState, useEffect } from 'react';
import { initialProfile, themes } from './data/defaultProfile';
import { ProfileData, ThemeKey } from './types';
import { ProfileCard } from './components/ProfileCard';
import { ContactModal } from './components/ContactModal';
import { EditProfileModal } from './components/EditProfileModal';
import { ShareModal } from './components/ShareModal';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { ThemeSelector } from './components/ThemeSelector';
import { Sparkles, BookOpen, Layers } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    const saved = localStorage.getItem('digital_business_card_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved profile:', e);
      }
    }
    return initialProfile;
  });

  const [currentTheme, setCurrentTheme] = useState<ThemeKey>(() => {
    return (profile.theme as ThemeKey) || 'slate';
  });

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Save to LocalStorage whenever profile changes
  useEffect(() => {
    localStorage.setItem('digital_business_card_profile', JSON.stringify(profile));
  }, [profile]);

  const themeConfig = themes[currentTheme] || themes.slate;

  const handleSelectTheme = (key: ThemeKey) => {
    setCurrentTheme(key);
    setProfile(prev => ({ ...prev, theme: key }));
  };

  const handleSaveProfile = (updatedProfile: ProfileData) => {
    setProfile(updatedProfile);
  };

  const handleLinkClick = (linkId: string) => {
    setProfile(prev => ({
      ...prev,
      links: prev.links.map(l => l.id === linkId ? { ...l, clicks: l.clicks + 1 } : l)
    }));
  };

  return (
    <div className={`min-h-screen py-8 px-4 transition-colors duration-500 flex flex-col justify-between ${themeConfig.bgClass}`}>
      {/* Top Header Bar */}
      <header className="w-full max-w-xl mx-auto mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
            🎴
          </div>
          <div>
            <h1 className={`text-sm font-bold tracking-tight ${themeConfig.textPrimary}`}>
              Digital Business Card
            </h1>
            <p className={`text-[10px] font-mono ${themeConfig.textSecondary}`}>
              Linktree-Style Bio App
            </p>
          </div>
        </div>

        <button
          id="header-open-guide-btn"
          onClick={() => setIsGuideOpen(true)}
          className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Micro-Step Guide
        </button>
      </header>

      {/* Main Profile Card Container */}
      <main className="w-full flex-1 flex flex-col items-center justify-center space-y-6">
        <ProfileCard
          profile={profile}
          theme={themeConfig}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenEdit={() => setIsEditOpen(true)}
          onOpenShare={() => setIsShareOpen(true)}
          onOpenGuide={() => setIsGuideOpen(true)}
          onLinkClick={handleLinkClick}
        />

        {/* Theme Selector Widget */}
        <div className="w-full max-w-xl">
          <ThemeSelector
            currentTheme={currentTheme}
            onSelectTheme={handleSelectTheme}
            theme={themeConfig}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-xl mx-auto mt-8 pt-4 text-center border-t border-slate-800/60">
        <p className={`text-xs ${themeConfig.textSecondary}`}>
          App 1: The "Digital Business Card" • Built with React & Tailwind CSS
        </p>
      </footer>

      {/* Modals */}
      <ContactModal
        profile={profile}
        theme={themeConfig}
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <EditProfileModal
        profile={profile}
        theme={themeConfig}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveProfile}
      />

      <ShareModal
        profile={profile}
        theme={themeConfig}
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />

      <DeploymentGuideModal
        theme={themeConfig}
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}

