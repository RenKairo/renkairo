import React, { useState } from 'react';
import { ExternalLink, Check } from 'lucide-react';
import { ToriiLogo } from './ToriiLogo';
import { ActiveTab } from '../types';
import { COMPANY_INFO } from '../data/blogData';

interface FooterProps {
  onOpenInstaller: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInstaller, setActiveTab }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3500);
    }
  };

  return (
    <footer className="bg-slate-100 dark:bg-[#0b0d12] border-t border-slate-200 dark:border-slate-800/80 pt-16 pb-12 text-slate-600 dark:text-slate-400 font-sans sm:pl-16 transition-colors relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Brand Column (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <button onClick={() => setActiveTab('home')} className="text-left">
              <ToriiLogo size="md" showBlogBadge={false} />
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          {/* Center Subscribe Form (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Stay updated</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Get engineering updates, RDTP releases, and Shiro patches.
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-white dark:bg-[#12151e] text-slate-900 dark:text-slate-200 text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-800 focus:border-red-600 outline-none flex-1 transition-all"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-red-700 hover:bg-red-600 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </form>
          </div>

          {/* Right Links Column (4 Cols) */}
          <div className="md:col-span-4 flex justify-start md:justify-end gap-10 sm:gap-12 text-xs font-medium">
            <div className="space-y-2.5">
              <div className="text-slate-900 dark:text-slate-200 font-semibold mb-2">Platform</div>
              <div>
                <button onClick={onOpenInstaller} className="hover:text-red-600 transition-colors">
                  Install IDE
                </button>
              </div>
              <div>
                <button onClick={() => setActiveTab('hosting')} className="hover:text-red-600 transition-colors">
                  Hosting
                </button>
              </div>
              <div>
                <button onClick={() => setActiveTab('architecture')} className="hover:text-red-600 transition-colors">
                  Architecture
                </button>
              </div>
              <div>
                <button onClick={() => setActiveTab('simulator')} className="hover:text-red-600 transition-colors">
                  Simulator
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-slate-900 dark:text-slate-200 font-semibold mb-2">Company &amp; Docs</div>
              <div>
                <button onClick={() => setActiveTab('about')} className="hover:text-red-600 transition-colors">
                  About Us
                </button>
              </div>
              <div>
                <button onClick={() => setActiveTab('startup')} className="hover:text-red-600 transition-colors">
                  Startup Story
                </button>
              </div>
              <div>
                <button onClick={() => setActiveTab('docs')} className="hover:text-red-600 transition-colors">
                  Developer Docs
                </button>
              </div>
              <div>
                <a
                  href={COMPANY_INFO.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-red-600 transition-colors inline-flex items-center gap-1"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 font-mono">
          <div>© 2026 {COMPANY_INFO.legalName}. All rights reserved.</div>
          <div className="text-slate-500 dark:text-slate-400">
            RenKairo Blog &amp; Official Release Hub • IDE {COMPANY_INFO.releaseTag}
          </div>
        </div>

      </div>
    </footer>
  );
};
