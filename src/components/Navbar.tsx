import React, { useState } from 'react';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
import { ToriiLogo } from './ToriiLogo';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenInstaller: () => void;
  onOpenSearch: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'install', label: 'Install' },
  { id: 'hosting', label: 'Hosting' },
  { id: 'about', label: 'About' },
  { id: 'startup', label: 'Startup' },
  { id: 'docs', label: 'Docs' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenInstaller,
  onOpenSearch,
  theme,
  toggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleNavClick = (id: ActiveTab) => {
    setMobileMenuOpen(false);
    if (id === 'install') {
      onOpenInstaller();
    } else {
      onSelectTab(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 sm:pl-16 backdrop-blur-md border-b transition-colors select-none ${
        isDark
          ? 'bg-[#0a0b0e]/80 border-slate-800/70 text-slate-200'
          : 'bg-[#fcfbf9]/85 border-slate-200/80 text-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center focus:outline-none"
          aria-label="RenKairo Home"
        >
          <ToriiLogo size="md" showBlogBadge={false} />
        </button>

        {/* Desktop Links Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-mono text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const isInstall = item.id === 'install';
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? isInstall
                      ? 'text-red-600 font-bold'
                      : isDark
                      ? 'text-white font-bold'
                      : 'text-slate-950 font-bold'
                    : isInstall
                    ? isDark
                      ? 'text-red-400 hover:text-red-300'
                      : 'text-red-600 hover:text-red-700'
                    : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-red-600" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className={`px-2.5 py-2 rounded-lg transition-colors flex items-center gap-2 border ${
              isDark
                ? 'text-slate-300 hover:text-white bg-[#12151e]/80 hover:bg-[#181c28] border-slate-800'
                : 'text-slate-700 hover:text-slate-950 bg-white/80 hover:bg-slate-100 border-slate-200'
            }`}
            title="Search Articles & Docs (Ctrl+K)"
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline text-[11px] font-mono text-slate-400">Ctrl+K</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors flex items-center gap-1.5 font-mono text-xs border ${
              isDark
                ? 'text-amber-400 hover:text-amber-300 bg-[#12151e]/80 hover:bg-[#181c28] border-slate-800'
                : 'text-slate-900 hover:text-slate-950 bg-white/80 hover:bg-slate-100 border-slate-200'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-800" />}
            <span className="hidden lg:inline text-[11px] font-semibold">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-lg border transition-colors ${
              isDark
                ? 'text-slate-200 border-slate-800 bg-[#12151e]'
                : 'text-slate-800 border-slate-200 bg-white'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t px-4 py-4 space-y-2 font-mono text-sm ${
            isDark ? 'bg-[#0a0b0e] border-slate-800' : 'bg-[#fcfbf9] border-slate-200'
          }`}
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              ...NAV_ITEMS,
              { id: 'articles' as ActiveTab, label: 'Articles' },
              { id: 'architecture' as ActiveTab, label: 'Architecture' },
              { id: 'simulator' as ActiveTab, label: 'Simulator' },
            ].map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                    isActive
                      ? 'bg-red-600/10 border-red-600 text-red-600 font-bold'
                      : isDark
                      ? 'bg-[#12151e] border-slate-800 text-slate-200'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
