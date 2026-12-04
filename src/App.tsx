import React, { useState, useEffect, useCallback } from 'react';
import { PageLoader } from './components/PageLoader';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Hero } from './components/Hero';
import { ArticleCard } from './components/ArticleCard';
import { BLOG_POSTS } from './data/blogData';
import { ActiveTab, BlogPost } from './types';
import { BlogReader } from './components/BlogReader';
import { ArchitectureViewer } from './components/ArchitectureViewer';
import { IntentSimulator } from './components/IntentSimulator';
import { InstallerSection } from './components/InstallerSection';
import { AboutSection } from './components/AboutSection';
import { HostingSection } from './components/HostingSection';
import { StartupSection } from './components/StartupSection';
import { DocsSection } from './components/DocsSection';
import { Footer } from './components/Footer';
import { Search, X, ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('renkairo-intro-seen') !== '1';
    } catch {
      return false;
    }
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('renkairo-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const saved = localStorage.getItem('renkairo-theme');
      if (!saved) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Global keyboard shortcuts (Ctrl+K / Cmd+K for search, Escape to close)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('renkairo-theme', nextTheme);
  };

  const handleSelectTab = useCallback((tab: ActiveTab) => {
    setSelectedPost(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenInstaller = useCallback(() => {
    setSelectedPost(null);
    setActiveTab('install');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenPost = useCallback((post: BlogPost) => {
    setSelectedPost(post);
    setActiveTab('articles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredPosts = BLOG_POSTS.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen flex flex-col justify-between selection:bg-red-700 selection:text-white font-sans relative overflow-x-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#0a0b0e] text-slate-100' : 'bg-[#fcfbf9] text-slate-900'
      }`}
    >
      
      {/* GLOBAL FULL-VIEWPORT BACKGROUND IMAGE LAYER */}
      <div className="absolute top-0 left-0 right-0 h-[720px] pointer-events-none select-none z-0 overflow-hidden">
        {isDark ? (
          <img
            src="/images/wallpaper-dark.png"
            alt="RenKairo Dark Japanese Art"
            className="w-full h-full object-cover object-right opacity-100 transition-opacity duration-500"
          />
        ) : (
          <img
            src="/images/light-wallpaper.png"
            alt="RenKairo Bright Light Wallpaper"
            className="w-full h-full object-cover object-right opacity-100 filter brightness-100 contrast-105 transition-opacity duration-500"
          />
        )}

        {/* Text Readability Gradient Overlay */}
        <div
          className={`absolute inset-y-0 left-0 w-full sm:w-2/3 pointer-events-none ${
            isDark
              ? 'bg-gradient-to-r from-[#0a0b0e]/92 via-[#0a0b0e]/50 to-transparent'
              : 'bg-gradient-to-r from-[#fcfbf9] via-[#fcfbf9]/85 to-transparent'
          }`}
        />

        {/* Bottom Fade into Content */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-40 pointer-events-none ${
            isDark
              ? 'bg-gradient-to-b from-transparent to-[#0a0b0e]'
              : 'bg-gradient-to-b from-transparent to-[#fcfbf9]'
          }`}
        />
      </div>

      {/* Page Loading Animation */}
      {loading && <PageLoader onComplete={() => setLoading(false)} />}

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenInstaller={handleOpenInstaller}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Left Sidebar Rail */}
      <Sidebar
        activeSection={activeTab}
        setActiveSection={handleSelectTab}
        onOpenInstaller={handleOpenInstaller}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-12 relative z-10 sm:pl-16">
        
        {/* View Mode: Single Post Reader */}
        {selectedPost ? (
          <BlogReader
            initialPost={selectedPost}
            onSelectPost={(post) => {
              setSelectedPost(post);
              if (!post) setActiveTab('articles');
            }}
            onOpenInstaller={handleOpenInstaller}
          />
        ) : (
          <>
            {/* View Mode: Home View */}
            {activeTab === 'home' && (
              <div className="space-y-8">
                
                {/* Hero Banner Section */}
                <Hero
                  onStartBuilding={handleOpenInstaller}
                  onViewDocs={() => handleSelectTab('docs')}
                  theme={theme}
                />

                {/* Latest Articles Section Grid */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h2
                      className={`text-xl sm:text-2xl font-bold tracking-tight font-sans ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      Latest Engineering Articles
                    </h2>

                    <button
                      onClick={() => handleSelectTab('articles')}
                      className="text-xs font-mono font-bold text-red-600 hover:text-red-500 flex items-center gap-1.5 transition-colors"
                    >
                      <span>View all {BLOG_POSTS.length} posts</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* 4 Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {BLOG_POSTS.slice(0, 4).map((post) => (
                      <ArticleCard key={post.id} post={post} onReadMore={handleOpenPost} />
                    ))}
                  </div>
                </section>

                {/* Architecture & Intent Playground */}
                <ArchitectureViewer />
                <IntentSimulator />

                {/* Standalone Installer Download Section */}
                <div id="install-section">
                  <InstallerSection />
                </div>
              </div>
            )}

            {/* View Mode: Articles */}
            {activeTab === 'articles' && (
              <BlogReader
                initialPost={null}
                onSelectPost={(post) => setSelectedPost(post)}
                onOpenInstaller={handleOpenInstaller}
              />
            )}

            {/* View Mode: Architecture */}
            {activeTab === 'architecture' && <ArchitectureViewer />}

            {/* View Mode: Simulator */}
            {activeTab === 'simulator' && <IntentSimulator />}

            {/* View Mode: Install */}
            {activeTab === 'install' && <InstallerSection />}

            {/* View Mode: Hosting */}
            {activeTab === 'hosting' && <HostingSection />}

            {/* View Mode: About Company */}
            {activeTab === 'about' && (
              <AboutSection onOpenInstaller={handleOpenInstaller} setActiveTab={handleSelectTab} />
            )}

            {/* View Mode: Startup Story */}
            {activeTab === 'startup' && (
              <StartupSection onOpenInstaller={handleOpenInstaller} setActiveTab={handleSelectTab} />
            )}

            {/* View Mode: Documentation */}
            {activeTab === 'docs' && <DocsSection />}
          </>
        )}

      </main>

      {/* Search Modal */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`border rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl ${
              isDark ? 'bg-[#12151e] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-3">
              <div className="flex items-center gap-2 font-mono text-sm text-slate-900 dark:text-white font-semibold">
                <Search className="w-4 h-4 text-red-600" />
                <span>Search RenKairo Articles &amp; Guides</span>
              </div>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, RDTP, setup guide, Bubblewrap..."
              className={`w-full font-mono text-sm px-4 py-3 rounded-xl border outline-none ${
                isDark
                  ? 'bg-[#0a0b0e] text-slate-100 border-slate-800 focus:border-red-600'
                  : 'bg-slate-50 text-slate-900 border-slate-300 focus:border-red-600'
              }`}
            />

            <div className="max-h-80 overflow-y-auto space-y-2">
              {filteredPosts.length === 0 ? (
                <div className="p-6 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
                  No articles matched "{searchQuery}".
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => {
                      handleOpenPost(post);
                      setSearchOpen(false);
                    }}
                    className={`p-3.5 rounded-xl cursor-pointer border flex items-center justify-between gap-3 group ${
                      isDark
                        ? 'bg-[#0e1017] hover:bg-[#181c2b] border-slate-800'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm group-hover:text-red-600 text-slate-900 dark:text-white truncate">
                        {post.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {post.summary}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-red-600 shrink-0" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer onOpenInstaller={handleOpenInstaller} setActiveTab={handleSelectTab} />

    </div>
  );
};

export default App;
