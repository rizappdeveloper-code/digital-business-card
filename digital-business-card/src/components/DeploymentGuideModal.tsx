import React, { useState } from 'react';
import { 
  X, 
  Github, 
  Globe, 
  Download, 
  CheckCircle2, 
  ArrowRight, 
  Copy, 
  ExternalLink, 
  Layers, 
  Sparkles,
  HelpCircle,
  Smartphone
} from 'lucide-react';
import { ThemeConfig } from '../types';

interface DeploymentGuideModalProps {
  theme: ThemeConfig;
  isOpen: boolean;
  onClose: () => void;
}

export const DeploymentGuideModal: React.FC<DeploymentGuideModalProps> = ({ theme, isOpen, onClose }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const steps = [
    {
      num: 1,
      title: "1. Download Your Code",
      subtitle: "Get the project files onto your computer in 1 click",
      icon: Download,
      badge: "30 Seconds"
    },
    {
      num: 2,
      title: "2. Upload to GitHub",
      subtitle: "Save your project online in a free code repository",
      icon: Github,
      badge: "1 Minute"
    },
    {
      num: 3,
      title: "3. Deploy on Vercel",
      subtitle: "Turn your GitHub code into a live website link",
      icon: Globe,
      badge: "1 Minute"
    },
    {
      num: 4,
      title: "4. Share Your Link!",
      subtitle: "Add your new custom link to Instagram, X, or LinkedIn",
      icon: Smartphone,
      badge: "Done! 🎉"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        id="deployment-guide-modal"
        className={`w-full max-w-3xl my-8 rounded-2xl p-5 sm:p-8 border shadow-2xl relative transition-all ${theme.cardClass}`}
      >
        {/* Close Button */}
        <button
          id="close-guide-modal-btn"
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${theme.buttonClass}`}
          aria-label="Close deployment guide"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                Beginner Friendly Guide
              </span>
            </div>
            <h2 className={`text-2xl font-bold ${theme.textPrimary}`}>
              How to Move Your Card to the Internet
            </h2>
            <p className={`text-xs sm:text-sm ${theme.textSecondary}`}>
              Step-by-step micro-guide for non-coders to host this app on Vercel & GitHub for free!
            </p>
          </div>
        </div>

        {/* Step Indicator Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          {steps.map((step) => {
            const StepIcon = step.icon;
            const isActive = activeStep === step.num;
            return (
              <button
                key={step.num}
                id={`guide-step-tab-${step.num}`}
                onClick={() => setActiveStep(step.num)}
                className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden ${
                  isActive 
                    ? 'bg-amber-500/20 border-amber-500/60 ring-2 ring-amber-500/30 shadow-lg' 
                    : `${theme.buttonClass}`
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold ${isActive ? 'text-amber-400' : theme.textSecondary}`}>
                    Step {step.num}
                  </span>
                  <StepIcon className={`w-4 h-4 ${isActive ? 'text-amber-400' : theme.textSecondary}`} />
                </div>
                <p className={`text-xs font-semibold truncate ${isActive ? theme.textPrimary : theme.textSecondary}`}>
                  {step.title.split('. ')[1]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Step Content Container */}
        <div className={`p-5 sm:p-6 rounded-xl border mb-6 ${theme.buttonClass}`}>
          {/* Step 1 */}
          {activeStep === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b pb-3 border-amber-500/20">
                <h3 className={`text-lg font-bold flex items-center gap-2 ${theme.textPrimary}`}>
                  <Download className="w-5 h-5 text-amber-400" />
                  Step 1: Export Project Code from AI Studio
                </h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                  Duration: ~30s
                </span>
              </div>

              <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                First, we need to save all your project files from AI Studio onto your computer.
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Click the Settings / Export Menu
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Look at the top-right corner of AI Studio interface. Click the <strong>Settings (⚙️)</strong> icon or <strong>Export</strong> menu.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Select "Export Code (ZIP)"
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Click <strong>Download ZIP</strong>. This will save a file named <code>digital-business-card.zip</code> into your computer's <em>Downloads</em> folder.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Unzip the Folder
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Double-click the downloaded <code>.zip</code> file to extract it so you have a regular folder full of code files!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {activeStep === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b pb-3 border-amber-500/20">
                <h3 className={`text-lg font-bold flex items-center gap-2 ${theme.textPrimary}`}>
                  <Github className="w-5 h-5 text-amber-400" />
                  Step 2: Create a Free GitHub Repository
                </h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                  Duration: ~1 min
                </span>
              </div>

              <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                GitHub stores your code safely on the web so hosting services like Vercel can read it.
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Log into GitHub
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Go to <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline inline-flex items-center gap-1">github.com <ExternalLink className="w-3 h-3" /></a>. Create a free account or sign in.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Click "+ New Repository"
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Click the big green <strong>"+"</strong> button in the top right header, then click <strong>New repository</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="w-full">
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Name Your Repository
                    </p>
                    <p className={`text-xs mb-2 ${theme.textSecondary}`}>
                      Type <code>digital-business-card</code> under <strong>Repository name</strong>. Leave it as <strong>Public</strong>.
                    </p>
                    <div className="p-2 rounded bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <code className="text-xs text-amber-300 font-mono">digital-business-card</code>
                      <button
                        onClick={() => handleCopy('digital-business-card', 'repo')}
                        className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300 hover:text-white flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedCode === 'repo' ? 'Copied' : 'Copy Name'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    4
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Upload Your Files
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      On the new repository page, click the link that says <strong>"uploading an existing file"</strong>. Drag and drop all unzipped files from Step 1, then click <strong>Commit changes</strong>!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {activeStep === 3 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b pb-3 border-amber-500/20">
                <h3 className={`text-lg font-bold flex items-center gap-2 ${theme.textPrimary}`}>
                  <Globe className="w-5 h-5 text-amber-400" />
                  Step 3: Deploy Free on Vercel
                </h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                  Duration: ~1 min
                </span>
              </div>

              <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                Vercel is a free hosting provider that turns your GitHub code into a fast live link!
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Sign Up on Vercel with GitHub
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Visit <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline inline-flex items-center gap-1">vercel.com <ExternalLink className="w-3 h-3" /></a> and click <strong>"Continue with GitHub"</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Import Repository
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Click <strong>Add New... ➔ Project</strong>. Select your <code>digital-business-card</code> repository from the list and click <strong>Import</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-black/40 border border-slate-700 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${theme.textPrimary}`}>
                      Click "Deploy"
                    </p>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Vercel automatically detects Vite + React! No special configuration needed. Just click the big blue <strong>Deploy</strong> button.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {activeStep === 4 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b pb-3 border-amber-500/20">
                <h3 className={`text-lg font-bold flex items-center gap-2 ${theme.textPrimary}`}>
                  <Smartphone className="w-5 h-5 text-amber-400" />
                  Step 4: You Are Live on the Internet! 🎉
                </h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                  Success!
                </span>
              </div>

              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm space-y-2">
                <p className="font-bold flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" />
                  Congratulations! Your Digital Business Card is online!
                </p>
                <p>
                  Vercel will give you a free domain URL like: <br />
                  <code className="text-white font-mono bg-black/50 px-2 py-0.5 rounded text-xs mt-1 inline-block">
                    https://digital-business-card.vercel.app
                  </code>
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <p className={`text-xs font-semibold uppercase tracking-wider ${theme.textSecondary}`}>
                  Where to share your card link:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="p-3 rounded-lg bg-black/40 border border-slate-700 text-center">
                    <p className="text-xs font-bold text-rose-400">Instagram</p>
                    <p className="text-[10px] text-slate-400">Bio Link</p>
                  </div>
                  <div className="p-3 rounded-lg bg-black/40 border border-slate-700 text-center">
                    <p className="text-xs font-bold text-sky-400">Twitter / X</p>
                    <p className="text-[10px] text-slate-400">Profile URL</p>
                  </div>
                  <div className="p-3 rounded-lg bg-black/40 border border-slate-700 text-center">
                    <p className="text-xs font-bold text-blue-400">LinkedIn</p>
                    <p className="text-[10px] text-slate-400">Contact Info</p>
                  </div>
                  <div className="p-3 rounded-lg bg-black/40 border border-slate-700 text-center">
                    <p className="text-xs font-bold text-purple-400">Email</p>
                    <p className="text-[10px] text-slate-400">Signature</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Navigation Buttons */}
        <div className="flex items-center justify-between gap-3">
          <button
            id="guide-prev-btn"
            disabled={activeStep === 1}
            onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeStep === 1 ? 'opacity-40 cursor-not-allowed' : theme.buttonClass
            }`}
          >
            Previous Step
          </button>

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeStep === i ? 'w-6 bg-amber-400' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>

          {activeStep < 4 ? (
            <button
              id="guide-next-btn"
              onClick={() => setActiveStep(prev => Math.min(4, prev + 1))}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 ${theme.accentClass}`}
            >
              Next Step
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="guide-finish-btn"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2 shadow-lg shadow-emerald-600/30"
            >
              <CheckCircle2 className="w-4 h-4" />
              Got It! Close Guide
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
