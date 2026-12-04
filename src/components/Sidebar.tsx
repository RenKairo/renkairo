import React from 'react';
import {
  Home,
  FileText,
  Layers,
  Code,
  Download,
  BookOpen,
  Building2,
  Github,
  Mail,
} from 'lucide-react';
import { ActiveTab } from '../types';
import { COMPANY_INFO } from '../data/blogData';

interface SidebarProps {
  activeSection: ActiveTab;
  setActiveSection: (sec: ActiveTab) => void;
  onOpenInstaller: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  setActiveSection,
  onOpenInstaller,
}) => {
  const navBtn = (id: ActiveTab, label: string, Icon: React.ElementType, onClick?: () => void) => {
    const active = activeSection === id;
    return (
      <button
        key={id}
        onClick={onClick || (() => setActiveSection(id))}
        title={label}
        aria-label={label}
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
          active
            ? 'bg-red-700 text-white shadow-md font-bold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800/60'
        }`}
      >
        <Icon className="w-5 h-5" />
      </button>
    );
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-16 bg-transparent hidden sm:flex flex-col justify-between items-center py-6 z-40 pointer-events-auto select-none border-r border-slate-200/50 dark:border-slate-800/50">
      
      {/* Top Main Navigation Rail */}
      <div className="flex flex-col items-center gap-3.5 pt-16">
        {navBtn('home', 'Home', Home)}
        {navBtn('articles', 'Technical Blog & Articles', FileText)}
        {navBtn('architecture', 'System Architecture', Layers)}
        {navBtn('simulator', 'Orchestration Simulator', Code)}
        {navBtn('install', 'Install RenKairo IDE v2.0.0', Download, onOpenInstaller)}
        {navBtn('docs', 'Developer Docs & SDK', BookOpen)}
        {navBtn('about', 'About RenKairo', Building2)}
      </div>

      {/* Bottom Links */}
      <div className="flex flex-col items-center gap-4 text-slate-600 dark:text-slate-300">
        <a
          href={COMPANY_INFO.githubOrg}
          target="_blank"
          rel="noopener noreferrer"
          title="RenKairo GitHub Organization"
          aria-label="RenKairo GitHub Organization"
          className="hover:text-red-600 dark:hover:text-white transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>

        <a
          href={`mailto:${COMPANY_INFO.email}`}
          title="Contact RenKairo Team"
          aria-label="Contact RenKairo Team"
          className="hover:text-red-600 dark:hover:text-white transition-colors"
        >
          <Mail className="w-5 h-5" />
        </a>
      </div>

    </aside>
  );
};
