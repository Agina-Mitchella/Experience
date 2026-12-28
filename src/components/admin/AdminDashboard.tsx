import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock, Key, LogOut, Save, RotateCcw, Plus, Trash2, ChevronUp, ChevronDown,
  Layout, Eye, Download, Upload, CheckCircle2, ShieldAlert, Sparkles, ArrowLeft,
  FileText, Briefcase, GraduationCap, Code2, Globe, Heart, Calculator, Mail, HelpCircle, EyeOff, Copy,
  Award, Quote, Layers, RefreshCw, ExternalLink
} from 'lucide-react';
import { usePortfolioData, PortfolioDataState } from '../../context/PortfolioContext';
import { ImageUploader } from './ImageUploader';
import { EditorialPosterLayout } from '../EditorialPosterLayout';
import { firebaseConfig, databaseId } from '../../lib/firebase';

type AdminTab =
  | 'header'
  | 'hero'
  | 'about'
  | 'education'
  | 'experience'
  | 'caseStudies'
  | 'skills'
  | 'languages'
  | 'hobbies'
  | 'testimonials'
  | 'contact'
  | 'settings';

export interface AdminDashboardProps {
  onExit?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onExit }) => {
  const {
    data,
    updateSection,
    resetSection,
    resetAll,
    exportJSON,
    importJSON,
    syncToServer,
    reloadFromCodebase,
    isAuthenticated,
    login,
    logout,
    changePassword
  } = usePortfolioData();

  const [activeTab, setActiveTab] = useState<AdminTab>('hero');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [passChangedMsg, setPassChangedMsg] = useState(false);

  // Draft copy of active tab data for editing before saving
  const [draft, setDraft] = useState<any>(() => data[activeTab === 'contact' ? 'contactFooter' : activeTab]);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(true);
  const [jsonInput, setJsonInput] = useState('');
  const [jsonError, setJsonError] = useState('');

  // Auto-persist draft when switching tabs so user never loses work
  const handleTabChange = (newTab: AdminTab) => {
    if (activeTab !== 'settings' && draft) {
      const currentKey = activeTab === 'contact' ? 'contactFooter' : activeTab;
      updateSection(currentKey as keyof PortfolioDataState, draft);
      syncToServer({ ...data, [currentKey]: draft });
    }
    setActiveTab(newTab);
  };

  // Sync draft ONLY when active tab changes, preserving active edits from background syncs
  React.useEffect(() => {
    const key = activeTab === 'contact' ? 'contactFooter' : activeTab;
    if (data[key]) {
      setDraft(JSON.parse(JSON.stringify(data[key])));
    }
  }, [activeTab]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(passwordInput)) {
      setLoginError(false);
      setPasswordInput('');
    } else {
      setLoginError(true);
    }
  };

  const handleDownloadFile = () => {
    const jsonStr = exportJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolioData.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSyncToCodebase = async () => {
    setIsSyncing(true);
    setSaveSuccessMsg('Syncing changes to codebase...');
    try {
      const synced = await syncToServer(data);
      // Automatically prompt download so user has the JSON file for GitHub/Vercel
      handleDownloadFile();
      if (synced) {
        setSaveSuccessMsg('✦ Success! Synced to codebase (public/portfolioData.json & src/data/portfolioData.json) + Downloaded JSON file for GitHub/Vercel!');
      } else {
        setSaveSuccessMsg('✦ Saved to memory! Downloaded portfolioData.json file — commit this file to your GitHub repository to update Vercel.');
      }
    } catch (err) {
      handleDownloadFile();
      setSaveSuccessMsg('✦ Downloaded portfolioData.json file for GitHub/Vercel!');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSaveSuccessMsg(''), 6000);
    }
  };

  const handleSaveSection = async () => {
    const key = activeTab === 'contact' ? 'contactFooter' : activeTab;
    const updatedData = {
      ...data,
      [key]: draft
    };
    updateSection(key as keyof PortfolioDataState, draft);
    setSaveSuccessMsg('Saving section changes...');
    try {
      const synced = await syncToServer(updatedData);
      if (synced) {
        setSaveSuccessMsg('✦ Section saved and synced to codebase (public/portfolioData.json & src/data/portfolioData.json)!');
      } else {
        setSaveSuccessMsg('✦ Section saved to memory! Click "Sync All to Codebase File" to update files or download JSON for GitHub/Vercel.');
      }
    } catch (e) {
      setSaveSuccessMsg('✦ Section saved to memory!');
    }
    setTimeout(() => setSaveSuccessMsg(''), 5000);
  };

  const handleResetSection = () => {
    if (window.confirm('Reset this section to default portfolio values?')) {
      const key = activeTab === 'contact' ? 'contactFooter' : activeTab;
      resetSection(key as keyof PortfolioDataState);
      setSaveSuccessMsg('Section reset to default.');
      setTimeout(() => setSaveSuccessMsg(''), 3000);
    }
  };

  // Helper list array handlers for draft
  const moveItem = (arr: any[], index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= arr.length) return arr;
    const newArr = [...arr];
    const temp = newArr[index];
    newArr[index] = newArr[targetIdx];
    newArr[targetIdx] = temp;
    return newArr;
  };

  // Login Gate View
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#121814] text-[#F4F0EA] flex items-center justify-center p-4 font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md p-8 rounded-3xl bg-[#1A2C20] border border-[#E06D91]/30 shadow-2xl space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#E06D91] text-white mx-auto flex items-center justify-center shadow-lg">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-syne font-extrabold text-[#F4F0EA]">
              Portfolio Admin Portal
            </h1>
            <p className="text-xs font-mono text-slate-300">
              Enter password to edit live portfolio content
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 uppercase mb-1 font-bold">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter admin password..."
                  className="w-full px-4 py-3 rounded-xl bg-[#121814] border border-slate-700 text-[#F4F0EA] text-sm font-mono focus:border-[#E06D91] focus:outline-none"
                  autoFocus
                />
                <Key className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
              {loginError && (
                <p className="text-xs font-mono text-rose-400 mt-1.5 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Incorrect password. (Default is <code className="text-[#E06D91] font-bold">admin123</code>)</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] text-[#121814] font-syne font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Unlock Dashboard</span>
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800 text-center space-y-3">
            <p className="text-[11px] font-mono text-slate-400">
              Default password: <span className="text-[#E06D91] font-bold">admin123</span>
            </p>
            <div className="flex items-center justify-center gap-4 text-xs font-mono text-slate-400">
              <span>Shortcut: <code className="text-[#E06D91] bg-[#121814] px-1.5 py-0.5 rounded border border-white/10">Cmd/Ctrl + Shift + A</code></span>
            </div>
            <button
              type="button"
              onClick={() => {
                if (onExit) {
                  onExit();
                } else {
                  window.location.href = '/';
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#E06D91] font-mono transition-colors cursor-pointer pt-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Portfolio</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Admin Navigation Items
  const navTabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'header', label: 'Header & Brand', icon: <Layout className="w-4 h-4" /> },
    { id: 'hero', label: 'Hero Poster', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'about', label: 'About & Bio', icon: <FileText className="w-4 h-4" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'caseStudies', label: 'Case Studies (Works)', icon: <Layers className="w-4 h-4 text-[#E06D91]" /> },
    { id: 'skills', label: 'Technical Skills', icon: <Code2 className="w-4 h-4" /> },
    { id: 'languages', label: 'Languages', icon: <Globe className="w-4 h-4" /> },
    { id: 'hobbies', label: 'Hobbies & Crafts', icon: <Heart className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Social Proof & Endorsements', icon: <Award className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact & Footer', icon: <Mail className="w-4 h-4" /> },
    { id: 'settings', label: 'Import / Export / Settings', icon: <Download className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#121814] text-[#F4F0EA] font-sans flex flex-col">
      
      {/* Top Header Bar */}
      <header className="sticky top-0 z-50 bg-[#16221A] border-b border-[#E06D91]/30 px-4 sm:px-8 py-3 flex items-center justify-between gap-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#E06D91] text-white font-syne font-black flex items-center justify-center text-sm shadow-md">
            M.
          </div>
          <div>
            <h1 className="font-syne font-bold text-sm text-[#F4F0EA]">
              Portfolio Content Manager
            </h1>
            <p className="text-[10px] font-mono text-[#E06D91]">
              Private Portal ✦ Changes persist immediately
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Toggle Live Preview */}
          <button
            onClick={() => setShowLivePreview(!showLivePreview)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              showLivePreview
                ? 'bg-[#1A2C20] border-[#E06D91] text-[#E06D91]'
                : 'bg-[#121814] border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            {showLivePreview ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{showLivePreview ? 'Live Preview On' : 'Preview Off'}</span>
          </button>

          {/* Exit to Public Site */}
          <button
            onClick={() => {
              if (onExit) {
                onExit();
              } else {
                window.location.href = '/';
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Return to public portfolio"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#E06D91]" />
            <span className="hidden sm:inline">Exit to Site</span>
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            className="px-3 py-1.5 rounded-xl bg-rose-950/50 hover:bg-rose-900/80 border border-rose-800/50 text-rose-300 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Log out of admin"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Workspace (Sidebar + Form Editor + Optional Split Preview) */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar Nav */}
        <aside className="w-64 bg-[#16221A] border-r border-[#E06D91]/20 p-3 shrink-0 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-1">
            <div className="text-[10px] font-mono uppercase text-[#E06D91] px-3 py-2 font-bold tracking-widest">
              Site Sections
            </div>
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-syne font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#E06D91] text-white shadow-md font-bold'
                    : 'text-slate-300 hover:bg-white/5 hover:text-[#E06D91]'
                }`}
              >
                {tab.icon}
                <span className="truncate">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-2xl bg-[#121814] border border-[#E06D91]/30 text-[11px] font-mono text-slate-300 space-y-2 mt-6">
            <div className="text-[#E06D91] font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>GitHub & Vercel Sync</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-400">
              Edits automatically write to <code className="text-[#E06D91]">public/portfolioData.json</code> so changes persist when pushed to GitHub & deployed on Vercel.
            </p>
            <button
              onClick={handleSyncToCodebase}
              disabled={isSyncing}
              className="w-full mt-1.5 py-2 px-3 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] text-[#121814] text-[11px] font-syne font-extrabold flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSyncing ? 'Syncing...' : 'Sync All to Codebase File'}</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Form Editor Column */}
          <main className="flex-1 p-6 overflow-y-auto space-y-6 max-w-4xl">
            
            {/* Notification Toast */}
            <AnimatePresence>
              {saveSuccessMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-center justify-between gap-2 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{saveSuccessMsg}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header & Save Bar */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-2xl font-syne font-extrabold text-[#F4F0EA]">
                  {navTabs.find((t) => t.id === activeTab)?.label}
                </h2>
                <p className="text-xs font-mono text-slate-400">
                  Update text, URLs, items, and settings for this section
                </p>
              </div>

              {activeTab !== 'settings' && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetSection}
                    className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>

                  <button
                    onClick={handleSaveSection}
                    className="px-5 py-2 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] text-[#121814] font-syne font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all shadow-md active:scale-95"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              )}
            </div>

            {/* TAB 1: HEADER & BRAND */}
            {activeTab === 'header' && draft && (
              <div className="space-y-5 bg-[#16221A] p-6 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Brand Name / Logo Text
                  </label>
                  <input
                    type="text"
                    value={draft.name || ''}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Header Subtitle / Role Tagline
                  </label>
                  <input
                    type="text"
                    value={draft.tagline || ''}
                    onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Header CTA Button Text
                    </label>
                    <input
                      type="text"
                      value={draft.ctaButtonText || ''}
                      onChange={(e) => setDraft({ ...draft, ctaButtonText: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Header CTA Target Anchor (e.g. #contact)
                    </label>
                    <input
                      type="text"
                      value={draft.ctaLink || ''}
                      onChange={(e) => setDraft({ ...draft, ctaLink: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Nav Links List */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase text-[#E06D91]">
                      Navigation Links
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const current = draft.navLinks || [];
                        setDraft({
                          ...draft,
                          navLinks: [...current, { id: `nav-${Date.now()}`, label: 'New Link', href: '#contact' }]
                        });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#E06D91]/20 hover:bg-[#E06D91]/30 text-[#E06D91] text-[11px] font-mono flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Link</span>
                    </button>
                  </div>
                  {draft.navLinks?.map((nav: any, idx: number) => (
                    <div key={nav.id || idx} className="flex gap-2 items-center bg-[#121814] p-3 rounded-xl border border-slate-800">
                      <div className="w-6 text-[11px] font-mono text-slate-500 text-center font-bold">
                        {idx + 1}
                      </div>
                      <input
                        type="text"
                        placeholder="Label (e.g. Work)"
                        value={nav.label || ''}
                        onChange={(e) => {
                          const updated = [...draft.navLinks];
                          updated[idx].label = e.target.value;
                          setDraft({ ...draft, navLinks: updated });
                        }}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-[#18261d] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                      />
                      <input
                        type="text"
                        placeholder="Anchor or URL (e.g. #case-studies)"
                        value={nav.href || ''}
                        onChange={(e) => {
                          const updated = [...draft.navLinks];
                          updated[idx].href = e.target.value;
                          setDraft({ ...draft, navLinks: updated });
                        }}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-[#18261d] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updated = draft.navLinks.filter((_: any, i: number) => i !== idx);
                          setDraft({ ...draft, navLinks: updated });
                        }}
                        className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-950/30 rounded-lg transition-colors cursor-pointer"
                        title="Remove link"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: HERO POSTER */}
            {activeTab === 'hero' && draft && (
              <div className="space-y-5 bg-[#16221A] p-6 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Main Hero Title
                  </label>
                  <input
                    type="text"
                    value={draft.headline || ''}
                    onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Hero Subtitle / One-Line Statement
                  </label>
                  <textarea
                    rows={3}
                    value={draft.subline || ''}
                    onChange={(e) => setDraft({ ...draft, subline: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                  />
                </div>

                <ImageUploader
                  label="Portrait Image (Hero Poster)"
                  value={draft.heroImage || ''}
                  onChange={(val) => setDraft({ ...draft, heroImage: val })}
                  helpText="Upload a portrait photo or paste a URL for the hero poster."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Top Badge Text
                    </label>
                    <input
                      type="text"
                      value={draft.badgeText || ''}
                      onChange={(e) => setDraft({ ...draft, badgeText: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Location / Status Text
                    </label>
                    <input
                      type="text"
                      value={draft.locationText || ''}
                      onChange={(e) => setDraft({ ...draft, locationText: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Design Philosophy Quote
                  </label>
                  <textarea
                    rows={2}
                    value={draft.quoteText || ''}
                    onChange={(e) => setDraft({ ...draft, quoteText: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* TAB 3: ABOUT & BIO */}
            {activeTab === 'about' && draft && (
              <div className="space-y-5 bg-[#16221A] p-6 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Intro Heading
                  </label>
                  <input
                    type="text"
                    value={draft.introHeading || ''}
                    onChange={(e) => setDraft({ ...draft, introHeading: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Bio Paragraph
                  </label>
                  <textarea
                    rows={4}
                    value={draft.bioParagraph || ''}
                    onChange={(e) => setDraft({ ...draft, bioParagraph: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA] focus:border-[#E06D91] focus:outline-none"
                  />
                </div>

                <ImageUploader
                  label="Profile Photo Upload"
                  value={draft.profilePhoto || ''}
                  onChange={(val) => setDraft({ ...draft, profilePhoto: val })}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Availability Status
                    </label>
                    <input
                      type="text"
                      value={draft.availability || ''}
                      onChange={(e) => setDraft({ ...draft, availability: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={draft.location || ''}
                      onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={draft.email || ''}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={draft.phone || ''}
                      onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    WhatsApp Link / Number
                  </label>
                  <input
                    type="text"
                    value={draft.whatsappUrl || ''}
                    onChange={(e) => setDraft({ ...draft, whatsappUrl: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                  />
                </div>

                {/* Resume File & Document Link */}
                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase text-[#E06D91] flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-[#E06D91]" />
                      <span>Resume Document & Download Link</span>
                    </label>
                    {draft.resumeUrl && draft.resumeUrl !== '#' && (
                      <a
                        href={draft.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-mono text-[#E06D91] hover:underline flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" /> Test Resume Link
                      </a>
                    )}
                  </div>

                  <p className="text-xs font-mono text-slate-400">
                    Upload your custom PDF resume file directly or paste a Google Drive/Dropbox URL.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">
                        Upload PDF Resume File
                      </label>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 8 * 1024 * 1024) {
                              alert('File size exceeds 8MB limit. Please select a smaller PDF or use a Google Drive URL.');
                              return;
                            }
                            const reader = new FileReader();
                            reader.onload = () => {
                              setDraft({ ...draft, resumeUrl: reader.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-mono file:font-bold file:bg-[#E06D91] file:text-white hover:file:bg-[#c54e74] cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">
                        Or External Resume Link URL
                      </label>
                      <input
                        type="text"
                        placeholder="https://drive.google.com/... or data:..."
                        value={draft.resumeUrl || ''}
                        onChange={(e) => setDraft({ ...draft, resumeUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: EDUCATION & BACKGROUND */}
            {activeTab === 'education' && Array.isArray(draft) && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-mono text-slate-400">
                    Add, edit, or reorder your degrees and background certifications.
                  </p>
                  <button
                    onClick={() => {
                      const newItem = {
                        id: `edu-${Date.now()}`,
                        year: "2024 - 2025",
                        institution: "New Institution",
                        degree: "New Certification / Specialization",
                        description: "Description of studies..."
                      };
                      setDraft([...draft, newItem]);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Entry</span>
                  </button>
                </div>

                {draft.map((edu: any, idx: number) => (
                  <div key={edu.id || idx} className="bg-[#16221A] p-5 rounded-2xl border border-slate-800 space-y-3 relative group">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-xs font-mono font-bold text-[#E06D91]">
                        Education #{idx + 1}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setDraft(moveItem(draft, idx, 'up'))}
                          disabled={idx === 0}
                          className="p-1 rounded bg-[#121814] hover:bg-slate-800 disabled:opacity-30 text-slate-300"
                          title="Move Up"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDraft(moveItem(draft, idx, 'down'))}
                          disabled={idx === draft.length - 1}
                          className="p-1 rounded bg-[#121814] hover:bg-slate-800 disabled:opacity-30 text-slate-300"
                          title="Move Down"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            const filtered = draft.filter((_: any, i: number) => i !== idx);
                            setDraft(filtered);
                          }}
                          className="p-1 rounded bg-rose-950/60 hover:bg-rose-900 text-rose-300 ml-2"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Year Range</label>
                        <input
                          type="text"
                          value={edu.year}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[idx].year = e.target.value;
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[idx].institution = e.target.value;
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">Degree / Specialization Title</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => {
                          const updated = [...draft];
                          updated[idx].degree = e.target.value;
                          setDraft(updated);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={edu.description}
                        onChange={(e) => {
                          const updated = [...draft];
                          updated[idx].description = e.target.value;
                          setDraft(updated);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 5: EXPERIENCE */}
            {activeTab === 'experience' && Array.isArray(draft) && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-mono text-slate-400">
                    Add, edit, or reorder work experiences and roles.
                  </p>
                  <button
                    onClick={() => {
                      const newItem = {
                        id: `exp-${Date.now()}`,
                        year: "2025 - Present",
                        title: "Lead UX/UI Designer & Creative Developer",
                        role: "Senior Consultant",
                        organization: "Studio / Company Name",
                        description: "Key responsibilities and achievements in this role...",
                        highlights: ["Achieved 2x launch velocity", "Built scalable design tokens"]
                      };
                      setDraft([...draft, newItem]);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Role</span>
                  </button>
                </div>

                {draft.map((exp: any, idx: number) => (
                  <div key={exp.id || idx} className="bg-[#16221A] p-5 rounded-2xl border border-slate-800 space-y-3 relative">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-xs font-mono font-bold text-[#E06D91]">
                        Role #{idx + 1}: {exp.organization || 'Company'}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setDraft(moveItem(draft, idx, 'up'))}
                          disabled={idx === 0}
                          className="p-1 rounded bg-[#121814] disabled:opacity-30 text-slate-300"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDraft(moveItem(draft, idx, 'down'))}
                          disabled={idx === draft.length - 1}
                          className="p-1 rounded bg-[#121814] disabled:opacity-30 text-slate-300"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            const filtered = draft.filter((_: any, i: number) => i !== idx);
                            setDraft(filtered);
                          }}
                          className="p-1 rounded bg-rose-950/60 hover:bg-rose-900 text-rose-300 ml-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Date Range</label>
                        <input
                          type="text"
                          value={exp.year}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[idx].year = e.target.value;
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Organization / Company</label>
                        <input
                          type="text"
                          value={exp.organization}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[idx].organization = e.target.value;
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Role Title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[idx].role = e.target.value;
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">Headline / Role Summary</label>
                      <input
                        type="text"
                        value={exp.title}
                        onChange={(e) => {
                          const updated = [...draft];
                          updated[idx].title = e.target.value;
                          setDraft(updated);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">Detailed Description</label>
                      <textarea
                        rows={3}
                        value={exp.description}
                        onChange={(e) => {
                          const updated = [...draft];
                          updated[idx].description = e.target.value;
                          setDraft(updated);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB: CASE STUDIES (WORKS) */}
            {activeTab === 'caseStudies' && Array.isArray(draft) && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 bg-[#16221A] p-4 rounded-2xl border border-slate-800">
                  <div>
                    <h3 className="text-sm font-syne font-bold text-[#F4F0EA] flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#E06D91]" />
                      <span>Case Studies & In-Depth Projects</span>
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      Manage featured case studies, problem statements, metrics, and architecture deep dives.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm("Auto-mirror case studies from your Experience roles? This will create or sync case studies to directly mirror each organization in your Experience section.")) {
                          const expList = data.experience || [];
                          const sampleImages = [
                            "/images/project-sol-ecommerce.jpg",
                            "/images/project-chickmagnet.jpg",
                            "/images/project-westminister.jpg",
                            "/images/project-worklin.jpg"
                          ];

                          const mirrored = expList.map((exp: any, idx: number) => {
                            const existing = draft.find((cs: any) => 
                              (cs.client && exp.organization && cs.client.toLowerCase().includes(exp.organization.toLowerCase())) ||
                              (cs.client && exp.organization && exp.organization.toLowerCase().includes(cs.client.toLowerCase())) ||
                              cs.id === exp.id
                            );

                            if (existing) {
                              return {
                                ...existing,
                                client: exp.organization,
                                role: exp.role || exp.title || existing.role,
                                year: exp.year || existing.year,
                                subtitle: existing.subtitle || exp.description
                              };
                            }

                            return {
                              id: `cs-${exp.id || Date.now() + idx}`,
                              title: `${exp.organization} Product Platform`,
                              subtitle: exp.description || "End-to-end design system, intuitive user experience & production-grade engineering.",
                              client: exp.organization,
                              role: exp.role || exp.title || "UX/UI Designer & Creative Developer",
                              year: exp.year || "2024 - Present",
                              category: idx % 2 === 0 ? "UX/UI & Product" : "Design System",
                              featured: true,
                              heroImage: sampleImages[idx % sampleImages.length],
                              problem: `At ${exp.organization}, users required a modern, streamlined platform to increase task speed and eliminate cognitive friction.`,
                              userResearch: `Conducted in-depth user interviews and research audits, discovering key opportunities to streamline workflows and reduce churn.`,
                              designSolution: `Designed high-fidelity tokenized component systems in Figma, featuring clear visual hierarchies and responsive design.`,
                              engineeringArchitecture: `Built with React 19, TypeScript, and Tailwind CSS for instant load times and responsive performance.`,
                              impactMetrics: [
                                { label: "Conversion Lift", value: "+118%", trend: "up", description: "Increase in key user action completion" },
                                { label: "Time on Task", value: "-40%", trend: "down", description: "Reduced cognitive friction" },
                                { label: "Design Tokens", value: "120+", trend: "up", description: "Unified token system across web & mobile" },
                                { label: "Lighthouse Score", value: "99/100", trend: "up", description: "Sub-80ms render velocity" }
                              ],
                              designHighlights: [
                                "Conducted usability testing and design audits with key stakeholders.",
                                "Built accessible, high-contrast tokenized component libraries in Figma."
                              ],
                              engineeringHighlights: [
                                "Engineered modular React 19 & TypeScript frontend architecture.",
                                "Optimized bundle size and animation transitions for 60fps performance."
                              ],
                              tags: {
                                design: ["UX Research", "Figma Design Tokens", "Design System", "Information Architecture"],
                                engineering: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite"]
                              }
                            };
                          });

                          setDraft(mirrored);
                          setSaveSuccessMsg('✦ Case studies synced to mirror Experience section! Click "Save Changes" to apply.');
                          setTimeout(() => setSaveSuccessMsg(''), 5000);
                        }
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#8EA86B]/20 hover:bg-[#8EA86B]/30 border border-[#8EA86B]/40 text-[#8EA86B] font-syne font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>✦ Auto-Mirror from Experience</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const newCS = {
                          id: `cs-${Date.now()}`,
                          title: "New Case Study Project",
                          subtitle: "Brief description of the project objective",
                          client: "Client / Product Name",
                          role: "Growth & Digital Experience Designer",
                          year: "2026",
                          category: "Web & E-commerce",
                          featured: false,
                          heroImage: "/images/project-sol-ecommerce.jpg",
                          problem: "State the customer problem or business objective...",
                          userResearch: "Describe insights or research that informed the direction...",
                          designSolution: "Outline the creative, UX, and messaging execution...",
                          engineeringArchitecture: "Optional: note technical implementation details...",
                          impactMetrics: [],
                          designHighlights: ["High-contrast accessible dark/light design system", "Tokenized Figma component hierarchy"],
                          engineeringHighlights: ["Built with React 19 and TypeScript", "60 FPS hardware-accelerated animations"],
                          tags: {
                            design: ["UX Research", "Design Systems"],
                            engineering: ["React 19", "TypeScript", "Tailwind CSS"]
                          }
                        };
                        setDraft([...draft, newCS]);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Case Study</span>
                    </button>
                  </div>
                </div>

                {/* List of Case Studies */}
                {draft.map((cs: any, idx: number) => {
                  // Check if there is a matching experience item
                  const matchedExp = data.experience?.find((exp: any) => 
                    (cs.client && exp.organization && cs.client.toLowerCase().includes(exp.organization.toLowerCase())) ||
                    (cs.client && exp.organization && exp.organization.toLowerCase().includes(cs.client.toLowerCase()))
                  );

                  return (
                    <div key={cs.id || idx} className="bg-[#16221A] p-5 rounded-2xl border border-slate-800 space-y-4 relative">
                      {/* Header bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#E06D91]">
                            Case Study #{idx + 1}: {cs.title || 'Untitled'}
                          </span>
                          {matchedExp ? (
                            <span className="px-2 py-0.5 rounded-full bg-[#8EA86B]/20 border border-[#8EA86B]/40 text-[#8EA86B] text-[10px] font-mono flex items-center gap-1">
                              <span>✓ Mirrors: {matchedExp.organization}</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 text-[10px] font-mono">
                              Custom Project
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setDraft(moveItem(draft, idx, 'up'))}
                            disabled={idx === 0}
                            className="p-1 rounded bg-[#121814] disabled:opacity-30 text-slate-300 cursor-pointer"
                            title="Move Up"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDraft(moveItem(draft, idx, 'down'))}
                            disabled={idx === draft.length - 1}
                            className="p-1 rounded bg-[#121814] disabled:opacity-30 text-slate-300 cursor-pointer"
                            title="Move Down"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const filtered = draft.filter((_: any, i: number) => i !== idx);
                              setDraft(filtered);
                            }}
                            className="p-1 rounded bg-rose-950/60 hover:bg-rose-900 text-rose-300 ml-2 cursor-pointer"
                            title="Delete Case Study"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Quick autofill from Experience button */}
                      {data.experience && data.experience.length > 0 && (
                        <div className="p-2.5 rounded-xl bg-[#121814] border border-slate-800 flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-400">Quick fill from Experience:</span>
                          {data.experience.map((exp: any, eIdx: number) => (
                            <button
                              key={exp.id || eIdx}
                              type="button"
                              onClick={() => {
                                const updated = [...draft];
                                updated[idx].client = exp.organization;
                                updated[idx].role = exp.role || exp.title || updated[idx].role;
                                updated[idx].year = exp.year || updated[idx].year;
                                if (!updated[idx].title || updated[idx].title === "New Case Study Project") {
                                  updated[idx].title = `${exp.organization} Platform`;
                                }
                                if (exp.description && (!updated[idx].subtitle || updated[idx].subtitle === "Subtitle describing the transformation & architecture")) {
                                  updated[idx].subtitle = exp.description;
                                }
                                setDraft(updated);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-[#16221A] hover:bg-[#8EA86B]/20 hover:border-[#8EA86B]/40 border border-slate-700 text-[11px] font-mono text-slate-200 transition-colors cursor-pointer"
                            >
                              + {exp.organization} ({exp.year})
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Core Meta Fields */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Project Title</label>
                          <input
                            type="text"
                            value={cs.title || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].title = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            placeholder="e.g. SOL E-commerce"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Client / Company</label>
                          <input
                            type="text"
                            value={cs.client || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].client = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            placeholder="e.g. Studio Mitchella / Independent"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Category</label>
                          <select
                            value={cs.category || 'UX/UI & Product'}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].category = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                          >
                            <option value="AI Agent">AI Agent</option>
                            <option value="UX/UI & Product">UX/UI & Product</option>
                            <option value="Design System">Design System</option>
                            <option value="Mobile & Web App">Mobile & Web App</option>
                            <option value="E-Commerce CRO">E-Commerce CRO</option>
                            <option value="Brand & Visual">Brand & Visual</option>
                            <option value="Interactive WebGL">Interactive WebGL</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Your Role</label>
                          <input
                            type="text"
                            value={cs.role || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].role = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            placeholder="e.g. Consultant & Creative Developer"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Year / Period</label>
                          <input
                            type="text"
                            value={cs.year || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].year = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            placeholder="e.g. 2024 - Present"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Live View / Demo URL (optional)</label>
                          <input
                            type="text"
                            value={cs.prototypeUrl || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].prototypeUrl = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            placeholder="https://example.com/demo"
                          />
                        </div>

                        <div className="flex items-center gap-2 pt-5">
                          <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-[#F4F0EA]">
                            <input
                              type="checkbox"
                              checked={!!cs.featured}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].featured = e.target.checked;
                                setDraft(updated);
                              }}
                              className="rounded border-slate-700 text-[#E06D91] focus:ring-[#E06D91]"
                            />
                            <span>Featured on Portfolio</span>
                          </label>
                        </div>
                      </div>

                      {/* Subtitle */}
                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Subtitle / High-Level Headline</label>
                        <input
                          type="text"
                          value={cs.subtitle || ''}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[idx].subtitle = e.target.value;
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                          placeholder="e.g. High-Converting 0-to-1 SaaS Products, Web Architecture & Custom Design Tokens"
                        />
                      </div>

                      {/* Hero Image */}
                      <div>
                        <ImageUploader
                          label="Hero Cover Image"
                          value={cs.heroImage || ''}
                          onChange={(url) => {
                            const updated = [...draft];
                            updated[idx].heroImage = url;
                            setDraft(updated);
                          }}
                          placeholder="Paste image URL or upload cover file..."
                          helpText="Upload a high-res cover image (16:9 ratio recommended) or paste an image URL."
                        />

                        {/* Image Framing & Alignment Controls */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 bg-[#121814] p-3 rounded-xl border border-slate-800">
                          <div>
                            <label className="block text-[10px] font-mono text-slate-400 mb-1">Card Image Fit Mode</label>
                            <select
                              value={cs.imageFit || 'cover'}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].imageFit = e.target.value as 'cover' | 'contain' | 'auto';
                                setDraft(updated);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#16221A] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            >
                              <option value="cover">Cover / Full Frame (Recommended)</option>
                              <option value="contain">Contain / 100% Complete Graphic</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono text-slate-400 mb-1">Image Focal Focus</label>
                            <select
                              value={cs.imagePosition || 'top'}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].imagePosition = e.target.value as 'top' | 'center' | 'bottom';
                                setDraft(updated);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#16221A] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            >
                              <option value="top">Top (Focus on Header & UI bar)</option>
                              <option value="center">Center</option>
                              <option value="bottom">Bottom</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Deep Dive Case Study Content: Problem, Research, Solution, Engineering */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            1. Problem Statement & Discovery
                          </label>
                          <textarea
                            rows={3}
                            value={cs.problem || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].problem = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA]"
                            placeholder="What problem or user friction was the client trying to solve?"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            2. User Research & Methodology
                          </label>
                          <textarea
                            rows={3}
                            value={cs.userResearch || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].userResearch = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA]"
                            placeholder="What research, heatmaps, interviews, or heuristics informed your approach?"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            3. UX/UI Solution & Design Craft
                          </label>
                          <textarea
                            rows={3}
                            value={cs.designSolution || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].designSolution = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA]"
                            placeholder="How did your layout, typography, components, and design system solve the problem?"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            4. Engineering Architecture & Code Stack
                          </label>
                          <textarea
                            rows={3}
                            value={cs.engineeringArchitecture || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx].engineeringArchitecture = e.target.value;
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA]"
                            placeholder="Detail your frontend architecture, React components, state, and performance gains..."
                          />
                        </div>
                      </div>

                      {/* Case Study External Links */}
                      <div className="border-t border-slate-800 pt-3 space-y-3">
                        <label className="block text-[11px] font-mono text-slate-300 font-bold">
                          External Links & Live Resources (Corner Badges)
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                          <div>
                            <label className="block text-[10px] font-mono text-slate-400 mb-1">Live Project URL</label>
                            <input
                              type="text"
                              value={cs.projectUrl || cs.liveUrl || ''}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].projectUrl = e.target.value;
                                updated[idx].liveUrl = e.target.value;
                                setDraft(updated);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                              placeholder="https://..."
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono text-slate-400 mb-1">Interactive View / Prototype URL</label>
                            <input
                              type="text"
                              value={cs.prototypeUrl || ''}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].prototypeUrl = e.target.value;
                                setDraft(updated);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                              placeholder="https://figma.com/proto/..."
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono text-slate-400 mb-1">Figma Design File URL</label>
                            <input
                              type="text"
                              value={cs.figmaUrl || ''}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].figmaUrl = e.target.value;
                                setDraft(updated);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                              placeholder="https://figma.com/file/..."
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono text-slate-400 mb-1">GitHub / Code URL</label>
                            <input
                              type="text"
                              value={cs.githubUrl || ''}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].githubUrl = e.target.value;
                                setDraft(updated);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                              placeholder="https://github.com/..."
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono text-[#E06D91] mb-1 font-bold">Request Link / CTA URL (e.g. #contact)</label>
                            <input
                              type="text"
                              value={cs.requestUrl || ''}
                              onChange={(e) => {
                                const updated = [...draft];
                                updated[idx].requestUrl = e.target.value;
                                if (e.target.value) {
                                  updated[idx].isRequestOnly = true;
                                }
                                setDraft(updated);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#121814] border border-[#E06D91]/40 text-xs font-mono text-[#F4F0EA]"
                              placeholder="#contact or custom request URL"
                            />
                          </div>

                          <div className="flex items-center gap-2 pt-1">
                            <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-[#E06D91]">
                              <input
                                type="checkbox"
                                checked={!!cs.isRequestOnly}
                                onChange={(e) => {
                                  const updated = [...draft];
                                  updated[idx].isRequestOnly = e.target.checked;
                                  if (e.target.checked && !updated[idx].requestUrl) {
                                    updated[idx].requestUrl = '#contact';
                                  }
                                  setDraft(updated);
                                }}
                                className="rounded border-slate-700 text-[#E06D91] focus:ring-[#E06D91]"
                              />
                              <span>Set as "Request Link" CTA</span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Design & Engineering Tags */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-800 pt-3">
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            Design Tags (Comma-separated)
                          </label>
                          <input
                            type="text"
                            value={
                              Array.isArray(cs.tags?.design)
                                ? cs.tags.design.join(', ')
                                : (typeof cs.tags?.design === 'string' ? cs.tags.design : '')
                            }
                            onChange={(e) => {
                              const updated = [...draft];
                              if (!updated[idx].tags) updated[idx].tags = {};
                              updated[idx].tags.design = e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean);
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            placeholder="UX Research, Figma Tokens, Design System..."
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">
                            Engineering Tags (Comma-separated)
                          </label>
                          <input
                            type="text"
                            value={
                              Array.isArray(cs.tags?.engineering)
                                ? cs.tags.engineering.join(', ')
                                : (typeof cs.tags?.engineering === 'string' ? cs.tags.engineering : '')
                            }
                            onChange={(e) => {
                              const updated = [...draft];
                              if (!updated[idx].tags) updated[idx].tags = {};
                              updated[idx].tags.engineering = e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean);
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                            placeholder="React 19, TypeScript, Tailwind CSS v4..."
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 6: TECHNICAL SKILLS */}
            {activeTab === 'skills' && Array.isArray(draft) && (
              <div className="space-y-6">
                <p className="text-xs font-mono text-slate-400">
                  Organize technical skills into categories and manage tag pills.
                </p>

                {draft.map((cat: any, cIdx: number) => {
                  const tagsString = Array.isArray(cat?.tags)
                    ? cat.tags.join(', ')
                    : (Array.isArray(cat?.skills)
                      ? cat.skills.join(', ')
                      : (typeof cat?.tags === 'string' ? cat.tags : (typeof cat?.skills === 'string' ? cat.skills : '')));

                  const tagsArray: string[] = Array.isArray(cat?.tags)
                    ? cat.tags
                    : (Array.isArray(cat?.skills)
                      ? cat.skills
                      : (typeof cat?.tags === 'string'
                        ? cat.tags.split(',').map((s: string) => s.trim()).filter(Boolean)
                        : (typeof cat?.skills === 'string'
                          ? cat.skills.split(',').map((s: string) => s.trim()).filter(Boolean)
                          : [])));

                  return (
                    <div key={cat.id || cIdx} className="bg-[#16221A] p-5 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <input
                          type="text"
                          value={cat.categoryName || cat.category || ''}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[cIdx].categoryName = e.target.value;
                            setDraft(updated);
                          }}
                          className="px-3 py-1 rounded-lg bg-[#121814] border border-[#E06D91]/30 text-xs font-mono font-bold text-[#E06D91]"
                        />
                        <button
                          onClick={() => {
                            const filtered = draft.filter((_: any, i: number) => i !== cIdx);
                            setDraft(filtered);
                          }}
                          className="p-1 rounded bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs"
                        >
                          Remove Category
                        </button>
                      </div>

                      {/* Skill Tags List */}
                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-2">
                          Skill Tags (Comma-separated)
                        </label>
                        <input
                          type="text"
                          value={tagsString}
                          onChange={(e) => {
                            const tagsArr = e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean);
                            const updated = [...draft];
                            updated[cIdx].tags = tagsArr;
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                          placeholder="Figma, React 19, TypeScript, Tailwind CSS..."
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tagsArray.map((t: string, idx: number) => (
                          <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#121814] text-[#E06D91] text-[10px] font-mono">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <button
                  onClick={() => {
                    setDraft([
                      ...draft,
                      {
                        id: `cat-${Date.now()}`,
                        categoryName: "New Category",
                        tags: ["Tag 1", "Tag 2"]
                      }
                    ]);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Skill Category</span>
                </button>
              </div>
            )}

            {/* TAB 7: LANGUAGES */}
            {activeTab === 'languages' && Array.isArray(draft) && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-mono text-slate-400">
                    Manage spoken and written languages and fluency levels.
                  </p>
                  <button
                    onClick={() => {
                      setDraft([
                        ...draft,
                        { id: `lang-${Date.now()}`, name: "Language Name", level: "Fluent / Intermediate" }
                      ]);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Language</span>
                  </button>
                </div>

                {draft.map((lang: any, idx: number) => (
                  <div key={lang.id || idx} className="bg-[#16221A] p-4 rounded-2xl border border-slate-800 flex gap-3 items-center">
                    <input
                      type="text"
                      value={lang.name}
                      onChange={(e) => {
                        const updated = [...draft];
                        updated[idx].name = e.target.value;
                        setDraft(updated);
                      }}
                      placeholder="Language Name"
                      className="flex-1 px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                    <input
                      type="text"
                      value={lang.level}
                      onChange={(e) => {
                        const updated = [...draft];
                        updated[idx].level = e.target.value;
                        setDraft(updated);
                      }}
                      placeholder="Level (e.g. Fluent / Native)"
                      className="flex-1 px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                    <button
                      onClick={() => {
                        setDraft(draft.filter((_: any, i: number) => i !== idx));
                      }}
                      className="p-2 rounded-xl bg-rose-950/60 text-rose-300 hover:bg-rose-900 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 8: HOBBIES */}
            {activeTab === 'hobbies' && Array.isArray(draft) && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-mono text-slate-400">
                    Manage creative hobbies, crafts, and personal pursuits.
                  </p>
                  <button
                    onClick={() => {
                      setDraft([
                        ...draft,
                        { id: `hobby-${Date.now()}`, label: "New Craft / Hobby", note: "Description of pursuit..." }
                      ]);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Hobby</span>
                  </button>
                </div>

                {draft.map((hobby: any, idx: number) => (
                  <div key={hobby.id || idx} className="bg-[#16221A] p-4 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={hobby.label}
                        onChange={(e) => {
                          const updated = [...draft];
                          updated[idx].label = e.target.value;
                          setDraft(updated);
                        }}
                        placeholder="Hobby Name"
                        className="px-3 py-1.5 rounded-xl bg-[#121814] border border-[#E06D91]/30 text-xs font-mono font-bold text-[#E06D91]"
                      />
                      <button
                        onClick={() => setDraft(draft.filter((_: any, i: number) => i !== idx))}
                        className="p-1 rounded bg-rose-950/60 text-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <textarea
                      rows={2}
                      value={hobby.note}
                      onChange={(e) => {
                        const updated = [...draft];
                        updated[idx].note = e.target.value;
                        setDraft(updated);
                      }}
                      placeholder="Note / Details..."
                      className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA]"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* TAB 9: SOCIAL PROOF & TESTIMONIALS */}
            {activeTab === 'testimonials' && Array.isArray(draft) && (
              <div className="space-y-6">
                {/* Visibility Toggle Banner */}
                <div className="bg-[#16221A] p-5 rounded-2xl border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold uppercase text-slate-300">
                        Live Site Status:
                      </span>
                      {data.showTestimonials !== false ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-mono font-bold flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" /> Visible on Live Site
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[11px] font-mono font-bold flex items-center gap-1">
                          <EyeOff className="w-3.5 h-3.5" /> Hidden from Live Site
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-slate-400">
                      {data.showTestimonials !== false
                        ? 'Social Proof section is currently visible on the live website.'
                        : 'Social Proof section is currently hidden from the live website.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const nextState = data.showTestimonials === false ? true : false;
                      updateSection('showTestimonials', nextState);
                      setSaveSuccessMsg(nextState ? '✦ Social Proof section is now VISIBLE on live site!' : '✦ Social Proof section is now HIDDEN from live site!');
                      setTimeout(() => setSaveSuccessMsg(''), 3500);
                    }}
                    className={`px-4 py-2.5 rounded-xl font-syne font-bold text-xs cursor-pointer flex items-center gap-2 transition-all shadow-md self-start sm:self-auto ${
                      data.showTestimonials === false
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
                        : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {data.showTestimonials === false ? (
                      <>
                        <Eye className="w-4 h-4" />
                        <span>Unhide Social Proof Section</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span>Hide Social Proof Section</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-mono font-bold text-[#E06D91] uppercase flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#E06D91]" />
                      <span>Social Proof & Executive Endorsements</span>
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      Manage client quotes, executive testimonials, impact metrics, and avatar photos.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const newItem = {
                        id: 't-' + Date.now(),
                        quote: 'Add a verified testimonial quote here.',
                        author: 'Name',
                        role: 'Role',
                        company: 'Organization',
                        avatar: '',
                        impactMetric: '',
                        type: 'design-lead'
                      };
                      setDraft([...draft, newItem]);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs hover:bg-[#c54e74] transition-all flex items-center gap-1.5 cursor-pointer shadow-md self-start sm:self-auto"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Endorsement</span>
                  </button>
                </div>

                <div className="space-y-5">
                  {draft.map((item: any, idx: number) => (
                    <div key={item.id || idx} className="bg-[#16221A] p-5 rounded-2xl border border-slate-800 space-y-4 shadow-lg">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-[#E06D91]/20 text-[#E06D91] text-xs font-mono font-bold flex items-center justify-center">
                            #{idx + 1}
                          </span>
                          <span className="text-xs font-mono font-bold text-[#F4F0EA]">
                            {item.author || 'Endorsement'} {item.company ? `(${item.company})` : ''}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setDraft(moveItem(draft, idx, 'up'))}
                            disabled={idx === 0}
                            className="p-1.5 rounded-lg bg-[#121814] text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                            title="Move Up"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDraft(moveItem(draft, idx, 'down'))}
                            disabled={idx === draft.length - 1}
                            className="p-1.5 rounded-lg bg-[#121814] text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                            title="Move Down"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm('Delete this endorsement?')) {
                                const updated = draft.filter((_: any, i: number) => i !== idx);
                                setDraft(updated);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 cursor-pointer"
                            title="Delete Endorsement"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Author Name</label>
                          <input
                            type="text"
                            value={item.author || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx] = { ...updated[idx], author: e.target.value };
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Role / Title</label>
                          <input
                            type="text"
                            value={item.role || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx] = { ...updated[idx], role: e.target.value };
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Company</label>
                          <input
                            type="text"
                            value={item.company || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx] = { ...updated[idx], company: e.target.value };
                              setDraft(updated);
                            }}
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Impact Metric Badge</label>
                          <input
                            type="text"
                            value={item.impactMetric || ''}
                            onChange={(e) => {
                              const updated = [...draft];
                              updated[idx] = { ...updated[idx], impactMetric: e.target.value };
                              setDraft(updated);
                            }}
                            placeholder="+118% Trial Conversions"
                            className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#E06D91]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Quote / Endorsement Text</label>
                        <textarea
                          rows={3}
                          value={item.quote || ''}
                          onChange={(e) => {
                            const updated = [...draft];
                            updated[idx] = { ...updated[idx], quote: e.target.value };
                            setDraft(updated);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-sans text-[#F4F0EA] leading-relaxed"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Avatar Photo</label>
                        <ImageUploader
                          value={item.avatar || ''}
                          onChange={(newUrl) => {
                            const updated = [...draft];
                            updated[idx] = { ...updated[idx], avatar: newUrl };
                            setDraft(updated);
                          }}
                          label="Upload Avatar Photo"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 10: CONTACT & FOOTER */}
            {activeTab === 'contact' && draft && (
              <div className="space-y-5 bg-[#16221A] p-6 rounded-2xl border border-slate-800">
                <div className="space-y-4 pb-4 border-b border-slate-800">
                  <div className="text-xs font-mono font-bold uppercase text-[#E06D91]">
                    Contact Portal Section Text
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Contact Section Headline
                    </label>
                    <input
                      type="text"
                      value={draft.headline || ''}
                      onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
                      placeholder="e.g. Let's Build Something Exceptional Together"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Contact Section Subtitle
                    </label>
                    <textarea
                      rows={2}
                      value={draft.subline || ''}
                      onChange={(e) => setDraft({ ...draft, subline: e.target.value })}
                      placeholder="e.g. Whether you're hiring for a Senior Role, scaling a Design System, or building a 0-to-1 Product MVP."
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={draft.email || ''}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={draft.phone || ''}
                      onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      WhatsApp Number / Link
                    </label>
                    <input
                      type="text"
                      value={draft.whatsapp || draft.whatsappUrl || ''}
                      onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value, whatsappUrl: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                      Location / Timezone
                    </label>
                    <input
                      type="text"
                      value={draft.location || ''}
                      onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                      placeholder="e.g. Nairobi, Kenya & Remote Worldwide"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Availability Status
                  </label>
                  <input
                    type="text"
                    value={draft.availability || ''}
                    onChange={(e) => setDraft({ ...draft, availability: e.target.value })}
                    placeholder="e.g. Available for Select Projects & Full-Time Roles"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                  />
                </div>

                {/* Dynamic Social Media Profiles Manager */}
                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-[#E06D91] flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        <span>Social Media & Public Profiles</span>
                      </label>
                      <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                        Add, customize, reorder, or delete your social profile links shown in footer and contact sections.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const currentList = Array.isArray(draft.socialLinks) && draft.socialLinks.length > 0
                          ? draft.socialLinks
                          : (draft.socials
                            ? Object.entries(draft.socials)
                                .filter(([_, u]) => Boolean(u && u !== '#'))
                                .map(([k, u], i) => ({
                                  id: `soc-${k}-${i}`,
                                  name: k.toLowerCase() === 'twitter' ? 'X / Twitter' : (k.toLowerCase() === 'github' ? 'GitHub' : k.charAt(0).toUpperCase() + k.slice(1)),
                                  url: String(u)
                                }))
                            : [
                                { id: 'soc-github', name: 'GitHub', url: 'https://github.com/mitchella-agina' },
                                { id: 'soc-linkedin', name: 'LinkedIn', url: 'https://linkedin.com/in/mitchella-agina' }
                              ]
                          );
                        const newLink = {
                          id: `soc-${Date.now()}`,
                          name: 'Custom Platform',
                          url: 'https://'
                        };
                        const updated = [...currentList, newLink];
                        const updatedSocialsObj: Record<string, string> = {};
                        updated.forEach((s: any) => {
                          const k = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                          if (k) updatedSocialsObj[k] = s.url;
                        });
                        setDraft({
                          ...draft,
                          socialLinks: updated,
                          socials: updatedSocialsObj
                        });
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] text-[#121814] font-syne font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer self-start sm:self-auto"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+ Add Social Link</span>
                    </button>
                  </div>

                  {/* Quick-Add Presets */}
                  <div className="p-3 rounded-xl bg-[#121814] border border-slate-800 space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                      Quick Add Platform Preset:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { name: 'GitHub', url: 'https://github.com/' },
                        { name: 'LinkedIn', url: 'https://linkedin.com/in/' },
                        { name: 'Instagram', url: 'https://instagram.com/' },
                        { name: 'X / Twitter', url: 'https://x.com/' },
                        { name: 'Figma', url: 'https://figma.com/@' },
                        { name: 'Dribbble', url: 'https://dribbble.com/' },
                        { name: 'Behance', url: 'https://behance.net/' },
                        { name: 'YouTube', url: 'https://youtube.com/@' },
                        { name: 'Medium', url: 'https://medium.com/@' },
                        { name: 'Discord', url: 'https://discord.gg/' },
                        { name: 'Threads', url: 'https://threads.net/@' },
                        { name: 'Substack', url: 'https://substack.com/' },
                        { name: 'Portfolio / Website', url: 'https://' }
                      ].map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => {
                            const currentList = Array.isArray(draft.socialLinks) && draft.socialLinks.length > 0
                              ? draft.socialLinks
                              : (draft.socials
                                ? Object.entries(draft.socials)
                                    .filter(([_, u]) => Boolean(u && u !== '#'))
                                    .map(([k, u], i) => ({
                                      id: `soc-${k}-${i}`,
                                      name: k.toLowerCase() === 'twitter' ? 'X / Twitter' : (k.toLowerCase() === 'github' ? 'GitHub' : k.charAt(0).toUpperCase() + k.slice(1)),
                                      url: String(u)
                                    }))
                                : []
                              );
                            const newLink = {
                              id: `soc-${Date.now()}`,
                              name: preset.name,
                              url: preset.url
                            };
                            const updated = [...currentList, newLink];
                            const updatedSocialsObj: Record<string, string> = {};
                            updated.forEach((s: any) => {
                              const k = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                              if (k) updatedSocialsObj[k] = s.url;
                            });
                            setDraft({
                              ...draft,
                              socialLinks: updated,
                              socials: updatedSocialsObj
                            });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#16221A] hover:bg-[#1f3125] border border-slate-700 hover:border-[#E06D91]/50 text-slate-300 hover:text-[#E06D91] text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Plus className="w-2.5 h-2.5 text-[#E06D91]" />
                          <span>{preset.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic List of Social Items */}
                  {(() => {
                    const socialLinksList = Array.isArray(draft.socialLinks) && draft.socialLinks.length > 0
                      ? draft.socialLinks
                      : (draft.socials
                        ? Object.entries(draft.socials)
                            .filter(([_, u]) => Boolean(u && u !== '#'))
                            .map(([k, u], i) => ({
                              id: `soc-${k}-${i}`,
                              name: k.toLowerCase() === 'twitter' ? 'X / Twitter' : (k.toLowerCase() === 'github' ? 'GitHub' : k.charAt(0).toUpperCase() + k.slice(1)),
                              url: String(u)
                            }))
                        : [
                            { id: 'soc-github', name: 'GitHub', url: 'https://github.com/mitchella-agina' },
                            { id: 'soc-linkedin', name: 'LinkedIn', url: 'https://linkedin.com/in/mitchella-agina' }
                          ]
                      );

                    if (socialLinksList.length === 0) {
                      return (
                        <div className="p-6 rounded-2xl bg-[#121814] border border-dashed border-slate-800 text-center space-y-2">
                          <p className="text-xs font-mono text-slate-400">No social media links added yet.</p>
                          <p className="text-[11px] font-mono text-slate-500">Click "+ Add Social Link" or choose a preset above to add one.</p>
                        </div>
                      );
                    }

                    return (
                      <div className="space-y-3">
                        {socialLinksList.map((item: any, sIdx: number) => (
                          <div
                            key={item.id || sIdx}
                            className="p-4 rounded-2xl bg-[#16221A] border border-slate-800 space-y-3 relative group"
                          >
                            <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                              <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded-full bg-[#121814] border border-[#E06D91]/40 text-[#E06D91] font-mono text-[10px] flex items-center justify-center font-bold">
                                  {sIdx + 1}
                                </span>
                                <span className="text-xs font-syne font-bold text-[#F4F0EA]">
                                  {item.name || 'Untitled Social Link'}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5">
                                {/* Test URL link */}
                                {item.url && item.url !== '#' && (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-1.5 rounded-lg bg-[#121814] hover:bg-white/10 text-slate-300 hover:text-[#E06D91] text-xs transition-colors flex items-center gap-1 font-mono"
                                    title="Open link in new tab"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    <span className="hidden sm:inline text-[10px]">Test</span>
                                  </a>
                                )}

                                {/* Move Up */}
                                <button
                                  type="button"
                                  disabled={sIdx === 0}
                                  onClick={() => {
                                    if (sIdx === 0) return;
                                    const updated = [...socialLinksList];
                                    const temp = updated[sIdx];
                                    updated[sIdx] = updated[sIdx - 1];
                                    updated[sIdx - 1] = temp;
                                    const updatedSocialsObj: Record<string, string> = {};
                                    updated.forEach((s: any) => {
                                      const k = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                                      if (k) updatedSocialsObj[k] = s.url;
                                    });
                                    setDraft({
                                      ...draft,
                                      socialLinks: updated,
                                      socials: updatedSocialsObj
                                    });
                                  }}
                                  className="p-1.5 rounded-lg bg-[#121814] hover:bg-white/10 text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                  title="Move Up"
                                >
                                  <ChevronUp className="w-3.5 h-3.5" />
                                </button>

                                {/* Move Down */}
                                <button
                                  type="button"
                                  disabled={sIdx === socialLinksList.length - 1}
                                  onClick={() => {
                                    if (sIdx === socialLinksList.length - 1) return;
                                    const updated = [...socialLinksList];
                                    const temp = updated[sIdx];
                                    updated[sIdx] = updated[sIdx + 1];
                                    updated[sIdx + 1] = temp;
                                    const updatedSocialsObj: Record<string, string> = {};
                                    updated.forEach((s: any) => {
                                      const k = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                                      if (k) updatedSocialsObj[k] = s.url;
                                    });
                                    setDraft({
                                      ...draft,
                                      socialLinks: updated,
                                      socials: updatedSocialsObj
                                    });
                                  }}
                                  className="p-1.5 rounded-lg bg-[#121814] hover:bg-white/10 text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                  title="Move Down"
                                >
                                  <ChevronDown className="w-3.5 h-3.5" />
                                </button>

                                {/* Delete Social Media Link */}
                                <button
                                  type="button"
                                  onClick={() => {
                                    const updated = socialLinksList.filter((_: any, i: number) => i !== sIdx);
                                    const updatedSocialsObj: Record<string, string> = {};
                                    updated.forEach((s: any) => {
                                      const k = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                                      if (k) updatedSocialsObj[k] = s.url;
                                    });
                                    setDraft({
                                      ...draft,
                                      socialLinks: updated,
                                      socials: updatedSocialsObj
                                    });
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-800/50 text-rose-300 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
                                  title="Delete this social profile"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="sm:col-span-1">
                                <label className="block text-[11px] font-mono text-slate-400 mb-1">
                                  Platform / Name
                                </label>
                                <input
                                  type="text"
                                  value={item.name || ''}
                                  onChange={(e) => {
                                    const updated = [...socialLinksList];
                                    updated[sIdx] = { ...updated[sIdx], name: e.target.value };
                                    const updatedSocialsObj: Record<string, string> = {};
                                    updated.forEach((s: any) => {
                                      const k = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                                      if (k) updatedSocialsObj[k] = s.url;
                                    });
                                    setDraft({
                                      ...draft,
                                      socialLinks: updated,
                                      socials: updatedSocialsObj
                                    });
                                  }}
                                  placeholder="e.g. GitHub, LinkedIn, Instagram"
                                  className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                                />
                              </div>

                              <div className="sm:col-span-2">
                                <label className="block text-[11px] font-mono text-slate-400 mb-1">
                                  Profile / Page URL
                                </label>
                                <input
                                  type="text"
                                  value={item.url || ''}
                                  onChange={(e) => {
                                    const updated = [...socialLinksList];
                                    updated[sIdx] = { ...updated[sIdx], url: e.target.value };
                                    const updatedSocialsObj: Record<string, string> = {};
                                    updated.forEach((s: any) => {
                                      const k = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                                      if (k) updatedSocialsObj[k] = s.url;
                                    });
                                    setDraft({
                                      ...draft,
                                      socialLinks: updated,
                                      socials: updatedSocialsObj
                                    });
                                  }}
                                  placeholder="https://..."
                                  className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1">
                    Footer Copyright Text
                  </label>
                  <input
                    type="text"
                    value={draft.copyrightText || ''}
                    onChange={(e) => setDraft({ ...draft, copyrightText: e.target.value })}
                    placeholder="e.g. © 2026 Mitchella Agina ✦ UX/UI Designer & Creative Developer"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono text-[#F4F0EA]"
                  />
                </div>
              </div>
            )}

            {/* TAB 11: SETTINGS / IMPORT / EXPORT */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                
                {/* Admin Access & Privacy Guide */}
                <div className="bg-[#16221A] p-6 rounded-2xl border border-sky-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono font-bold text-sky-400 uppercase flex items-center gap-2">
                      <Lock className="w-4 h-4 text-sky-400" />
                      <span>Admin Access & Privacy (Separate from Site)</span>
                    </h3>
                    <span className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[10px] font-mono font-bold">
                      Hidden from Public
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-300 leading-relaxed">
                    The Admin Portal is completely detached and hidden from public visitors. No visible buttons or links appear on the portfolio site.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                    <div className="bg-[#121814] p-3 rounded-xl border border-white/10 space-y-1">
                      <span className="text-[#E06D91] font-bold block">1. Dedicated Direct URL:</span>
                      <p className="text-slate-300 text-[11px]">Navigate directly to <code className="text-[#E06D91] bg-black/40 px-1 py-0.5 rounded">/admin</code> in your browser address bar.</p>
                    </div>
                    <div className="bg-[#121814] p-3 rounded-xl border border-white/10 space-y-1">
                      <span className="text-[#E06D91] font-bold block">2. Secret Keyboard Shortcut:</span>
                      <p className="text-slate-300 text-[11px]">Press <code className="text-[#E06D91] bg-black/40 px-1 py-0.5 rounded">Cmd + Shift + A</code> (Mac) or <code className="text-[#E06D91] bg-black/40 px-1 py-0.5 rounded">Ctrl + Shift + A</code> anywhere on the site.</p>
                    </div>
                  </div>
                </div>

                {/* Change Admin Password */}
                <div className="bg-[#16221A] p-6 rounded-2xl border border-slate-800 space-y-4">
                  <h3 className="text-sm font-mono font-bold text-[#E06D91] uppercase flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    <span>Change Admin Password</span>
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password..."
                      className="flex-1 px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-xs font-mono"
                    />
                    <button
                      onClick={() => {
                        if (newPassword.trim()) {
                          changePassword(newPassword.trim());
                          setNewPassword('');
                          setPassChangedMsg(true);
                          setTimeout(() => setPassChangedMsg(false), 3000);
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs cursor-pointer"
                    >
                      Update Password
                    </button>
                  </div>
                  {passChangedMsg && (
                    <p className="text-xs font-mono text-emerald-400">✦ Password updated successfully!</p>
                  )}
                </div>

                {/* Firebase Firestore Cloud Database Sync & Vercel Config */}
                <div className="bg-[#16221A] p-6 rounded-2xl border border-emerald-500/40 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono font-bold text-emerald-400 uppercase flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Cloud Database Status: Connected & Live (Firebase Firestore)</span>
                    </h3>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold">
                      Real-Time Sync Active
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-300 leading-relaxed">
                    Your admin edits write directly to <strong>Firebase Firestore Cloud Database</strong> and are fetched dynamically at runtime on page load. Any change you save here instantly reflects on live deployments with <strong>zero rebuilds</strong> required!
                  </p>

                  <div className="bg-[#121814] p-4 rounded-xl border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-mono text-[#E06D91] font-bold">
                        ✦ Vercel Environment Variables (Copy & Paste into Vercel Project Settings)
                      </p>
                      <button
                        onClick={() => {
                          const envText = `VITE_FIREBASE_API_KEY=${firebaseConfig.apiKey}\nVITE_FIREBASE_AUTH_DOMAIN=${firebaseConfig.authDomain}\nVITE_FIREBASE_PROJECT_ID=${firebaseConfig.projectId}\nVITE_FIREBASE_STORAGE_BUCKET=${firebaseConfig.storageBucket}\nVITE_FIREBASE_MESSAGING_SENDER_ID=${firebaseConfig.messagingSenderId}\nVITE_FIREBASE_APP_ID=${firebaseConfig.appId}\nVITE_FIREBASE_DATABASE_ID=${databaseId}`;
                          navigator.clipboard.writeText(envText);
                          setSaveSuccessMsg('✦ Copied Vercel Environment Variables to clipboard!');
                          setTimeout(() => setSaveSuccessMsg(''), 4000);
                        }}
                        className="px-3 py-1 rounded-lg bg-[#E06D91] hover:bg-[#c54e74] text-[#121814] font-syne font-bold text-[11px] cursor-pointer flex items-center gap-1 transition-all"
                      >
                        <Copy className="w-3 h-3" />
                        <span>Copy All Env Vars</span>
                      </button>
                    </div>

                    <div className="space-y-1 text-[11px] font-mono bg-[#0A0E0B] p-3 rounded-lg border border-slate-800 text-slate-300 overflow-x-auto">
                      <div><span className="text-[#E06D91]">VITE_FIREBASE_API_KEY</span> = {firebaseConfig.apiKey}</div>
                      <div><span className="text-[#E06D91]">VITE_FIREBASE_AUTH_DOMAIN</span> = {firebaseConfig.authDomain}</div>
                      <div><span className="text-[#E06D91]">VITE_FIREBASE_PROJECT_ID</span> = {firebaseConfig.projectId}</div>
                      <div><span className="text-[#E06D91]">VITE_FIREBASE_STORAGE_BUCKET</span> = {firebaseConfig.storageBucket}</div>
                      <div><span className="text-[#E06D91]">VITE_FIREBASE_MESSAGING_SENDER_ID</span> = {firebaseConfig.messagingSenderId}</div>
                      <div><span className="text-[#E06D91]">VITE_FIREBASE_APP_ID</span> = {firebaseConfig.appId}</div>
                      <div><span className="text-[#E06D91]">VITE_FIREBASE_DATABASE_ID</span> = {databaseId}</div>
                    </div>
                  </div>
                </div>

                {/* GitHub & Vercel Codebase Sync */}
                <div className="bg-[#16221A] p-6 rounded-2xl border border-[#E06D91]/40 space-y-4">
                  <h3 className="text-sm font-mono font-bold text-[#E06D91] uppercase flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>GitHub Codebase File Sync</span>
                  </h3>
                  <p className="text-xs font-mono text-slate-300 leading-relaxed">
                    When you click "Sync All to Codebase File", changes are saved directly into <code className="text-[#E06D91] bg-[#121814] px-1.5 py-0.5 rounded border border-white/10">public/portfolioData.json</code> and <code className="text-[#E06D91] bg-[#121814] px-1.5 py-0.5 rounded border border-white/10">src/data/portfolioData.json</code>. You can also download the JSON file for manual commit.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      onClick={handleSyncToCodebase}
                      disabled={isSyncing}
                      className="px-5 py-2.5 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] text-[#121814] font-syne font-extrabold text-xs uppercase cursor-pointer flex items-center gap-2 shadow-md active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isSyncing ? 'Syncing...' : 'Sync All to Codebase File'}</span>
                    </button>

                    <button
                      onClick={async () => {
                        const ok = await reloadFromCodebase();
                        if (ok) {
                          setSaveSuccessMsg('Reloaded fresh data from portfolioData.json!');
                          setTimeout(() => setSaveSuccessMsg(''), 4000);
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-xs cursor-pointer flex items-center gap-2 transition-all active:scale-95"
                    >
                      <Globe className="w-4 h-4 text-emerald-400" />
                      <span>Reload / Reset Cache From Codebase File</span>
                    </button>

                    <button
                      onClick={handleDownloadFile}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-mono text-xs cursor-pointer flex items-center gap-2 transition-colors border border-white/10"
                    >
                      <Download className="w-4 h-4 text-[#E06D91]" />
                      <span>Download portfolioData.json File</span>
                    </button>
                  </div>
                </div>

                {/* Backup & Export JSON */}
                <div className="bg-[#16221A] p-6 rounded-2xl border border-slate-800 space-y-4">
                  <h3 className="text-sm font-mono font-bold text-[#E06D91] uppercase flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>Backup / Export Portfolio Data JSON</span>
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    Copy or download your full portfolio state as JSON to save a backup or transfer to another browser.
                  </p>
                  <textarea
                    readOnly
                    rows={6}
                    value={exportJSON()}
                    className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-800 text-[11px] font-mono text-slate-300"
                  />
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(exportJSON());
                        setSaveSuccessMsg('Portfolio JSON copied to clipboard!');
                        setTimeout(() => setSaveSuccessMsg(''), 3000);
                      }}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-mono text-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-[#E06D91]" />
                      <span>Copy JSON to Clipboard</span>
                    </button>
                    <button
                      onClick={handleDownloadFile}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-mono text-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-[#E06D91]" />
                      <span>Download JSON File</span>
                    </button>
                  </div>
                </div>

                {/* Import JSON */}
                <div className="bg-[#16221A] p-6 rounded-2xl border border-slate-800 space-y-4">
                  <h3 className="text-sm font-mono font-bold text-[#E06D91] uppercase flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    <span>Import Data from JSON</span>
                  </h3>
                  <textarea
                    rows={4}
                    value={jsonInput}
                    onChange={(e) => {
                      setJsonInput(e.target.value);
                      setJsonError('');
                    }}
                    placeholder="Paste portfolio JSON here..."
                    className="w-full px-3 py-2 rounded-xl bg-[#121814] border border-slate-700 text-[11px] font-mono text-slate-200"
                  />
                  {jsonError && <p className="text-xs font-mono text-rose-400">{jsonError}</p>}
                  <button
                    onClick={() => {
                      if (importJSON(jsonInput)) {
                        setJsonInput('');
                        setSaveSuccessMsg('Portfolio data imported successfully!');
                        setTimeout(() => setSaveSuccessMsg(''), 3000);
                      } else {
                        setJsonError('Invalid JSON format.');
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-[#E06D91] text-white font-syne font-bold text-xs cursor-pointer"
                  >
                    Import Portfolio JSON
                  </button>
                </div>

                {/* Reset All */}
                <div className="bg-rose-950/20 border border-rose-800/40 p-6 rounded-2xl space-y-3">
                  <h3 className="text-sm font-mono font-bold text-rose-400 uppercase">
                    Reset Portfolio to Initial Factory Defaults
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    This will clear all saved edits in browser storage and revert the entire portfolio back to default content.
                  </p>
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to reset ALL portfolio content to default?')) {
                        resetAll();
                        setSaveSuccessMsg('Portfolio completely reset to default.');
                        setTimeout(() => setSaveSuccessMsg(''), 3000);
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-rose-900 hover:bg-rose-800 text-rose-100 text-xs font-mono font-bold cursor-pointer flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Entire Site to Defaults</span>
                  </button>
                </div>

              </div>
            )}

          </main>

          {/* Live Preview Pane (Interactive Split View) */}
          {showLivePreview && (
            <aside className="w-1/2 hidden xl:block border-l border-[#E06D91]/20 bg-[#213628] overflow-y-auto relative">
              <div className="sticky top-0 z-20 bg-[#121814]/90 border-b border-[#E06D91]/30 px-4 py-2.5 backdrop-blur-md flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-mono font-bold text-[#E06D91]">Live Interactive Site Preview</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400">Updates instantly</span>
              </div>

              {/* Rendered Live Site */}
              <div className="pointer-events-auto origin-top transform scale-95">
                <EditorialPosterLayout
                  onLensChange={() => {}}
                  onSelectCaseStudy={() => {}}
                  onOpenCalculator={() => {}}
                  onOpenAi={() => {}}
                  onOpenResume={() => {}}
                  onOpenBooking={() => {}}
                />
              </div>
            </aside>
          )}

        </div>

      </div>

    </div>
  );
};
