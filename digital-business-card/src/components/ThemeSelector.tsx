import React from 'react';
import { Palette, Check } from 'lucide-react';
import { ThemeKey, ThemeConfig } from '../types';
import { themes } from '../data/defaultProfile';

interface ThemeSelectorProps {
  currentTheme: ThemeKey;
  onSelectTheme: (key: ThemeKey) => void;
  theme: ThemeConfig;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentTheme,
  onSelectTheme,
  theme,
}) => {
  return (
    <div className={`p-4 rounded-2xl border ${theme.buttonClass} shadow-xl backdrop-blur-md`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-indigo-400" />
          <h3 className={`text-xs font-bold uppercase tracking-wider ${theme.textPrimary}`}>
            Choose Theme Style
          </h3>
        </div>
        <span className={`text-[10px] ${theme.textSecondary}`}>
          {themes[currentTheme].name}
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {(Object.keys(themes) as ThemeKey[]).map((key) => {
          const t = themes[key];
          const isSelected = currentTheme === key;
          return (
            <button
              key={key}
              id={`theme-option-${key}`}
              onClick={() => onSelectTheme(key)}
              className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-between gap-1.5 relative overflow-hidden group ${
                isSelected 
                  ? 'border-indigo-400 ring-2 ring-indigo-500/40 scale-[1.03] shadow-md' 
                  : 'border-slate-700/60 hover:border-slate-500'
              }`}
            >
              <div className="w-full h-3 rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-inner" />
              <span className={`text-[10px] font-semibold truncate w-full ${isSelected ? 'text-indigo-300' : theme.textSecondary}`}>
                {t.name.split(' ')[0]}
              </span>
              {isSelected && (
                <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-indigo-500 text-white flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
