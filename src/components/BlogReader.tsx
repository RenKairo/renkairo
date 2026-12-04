import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, User, Search, Copy, Check, ArrowRight, ChevronLeft, Download } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { BlogPost } from '../types';

interface BlogReaderProps {
  initialPost?: BlogPost | null;
  onSelectPost?: (post: BlogPost | null) => void;
  onOpenInstaller?: () => void;
}

const formatInlineMarkdown = (text: string): React.ReactNode[] => {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-slate-900 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="bg-slate-100 dark:bg-slate-800/80 text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded font-mono text-xs border border-slate-200 dark:border-slate-700/60 font-semibold"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
};

const renderArticleContent = (content: string) => {
  const blocks = content.trim().split(/\r?\n\r?\n+/);

  return blocks.map((block, bIdx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={bIdx} className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-3 font-mono">
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith('#### ')) {
      return (
        <h4 key={bIdx} className="text-lg font-semibold text-red-600 dark:text-red-500 mt-6 mb-2">
          {trimmed.slice(5)}
        </h4>
      );
    }

    const lines = trimmed.split(/\r?\n/);
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return (
        <ul key={bIdx} className="space-y-2.5 my-4 pl-1">
          {lines.map((l, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <span className="text-red-600 font-bold mt-1">•</span>
              <span>{formatInlineMarkdown(l.trim().slice(2))}</span>
            </li>
          ))}
        </ul>
      );
    }

    if (lines.every((l) => /^\d+\.\s/.test(l.trim()))) {
      return (
        <ol key={bIdx} className="space-y-2.5 my-4 pl-1">
          {lines.map((l, i) => {
            const stripped = l.trim().replace(/^\d+\.\s/, '');
            return (
              <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-mono text-xs font-bold text-red-600 mt-1 shrink-0">{i + 1}.</span>
                <span>{formatInlineMarkdown(stripped)}</span>
              </li>
            );
          })}
        </ol>
      );
    }

    return (
      <p key={bIdx} className="my-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        {formatInlineMarkdown(trimmed)}
      </p>
    );
  });
};

export const BlogReader: React.FC<BlogReaderProps> = ({
  initialPost = null,
  onSelectPost,
  onOpenInstaller,
}) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(initialPost);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  useEffect(() => {
    setSelectedPost(initialPost);
  }, [initialPost]);

  const handleChoosePost = (post: BlogPost | null) => {
    setSelectedPost(post);
    if (onSelectPost) onSelectPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = ['All', 'RENKAIRO', 'INSTALL', 'RDTP', 'HOSTING', 'STARTUP'];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  const copySnippet = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="blog-section" className="py-14 lg:py-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Single Post View */}
        {selectedPost ? (
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Back Button */}
            <button
              onClick={() => handleChoosePost(null)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white dark:bg-[#12151e] text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-red-600 border border-slate-200 dark:border-slate-800 transition-all shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to All Technical Articles</span>
            </button>

            {/* Post Header */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="px-3 py-1 rounded-full bg-red-600/10 text-red-600 border border-red-600/30 font-semibold">
                  {selectedPost.category}
                </span>
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedPost.readTime}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 dark:text-slate-400">{selectedPost.date}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                {selectedPost.title}
              </h1>

              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                {selectedPost.subtitle}
              </p>

              {/* Author Card */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-600 font-bold font-mono">
                    {selectedPost.author.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{selectedPost.author.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{selectedPost.author.role}</div>
                  </div>
                </div>

                {selectedPost.id === 'post-2' && onOpenInstaller && (
                  <button
                    onClick={onOpenInstaller}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-700 hover:bg-red-600 text-white text-xs font-mono font-bold transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Open Installer Wizard</span>
                  </button>
                )}
              </div>
            </div>

            {/* Code Snippet Box */}
            {selectedPost.codeSnippet && (
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-900 px-4 py-2 rounded-t-xl border border-slate-200 dark:border-slate-800 border-b-0 font-mono text-xs text-slate-700 dark:text-slate-400 font-semibold">
                  <span>{selectedPost.codeSnippet.filename}</span>
                  <button
                    onClick={() => copySnippet(selectedPost.codeSnippet!.code)}
                    className="flex items-center gap-1.5 hover:text-red-600 transition-colors"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-red-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="bg-slate-50 dark:bg-[#0a0b0e] p-5 rounded-b-xl border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-200 overflow-x-auto leading-relaxed">
                  <code>{selectedPost.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            {/* Main Article Body */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
              {renderArticleContent(selectedPost.content)}
            </div>

            {/* Article Footer Tags */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase font-semibold">
                Article Topics &amp; Technologies:
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedPost.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-300 font-medium"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* Grid View of Articles */
          <div className="space-y-10">
            
            {/* Header & Filter Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 text-xs font-mono font-bold uppercase">
                  <BookOpen className="w-4 h-4" />
                  <span>RenKairo Engineering Journal</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Deep Technical <span className="text-red-600">Articles &amp; Specifications</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl">
                  Architectural breakdowns covering Electron 44 IDE internals, RDTP zero-wait dataset streaming, Bubblewrap sandboxes, and Shiro orchestration.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[280px]">
                <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles or tags..."
                  className="w-full bg-white dark:bg-[#0a0b0e] text-slate-900 dark:text-slate-200 font-mono text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 focus:border-red-600 outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-red-600/10 text-red-600 border border-red-600/30 shadow-sm'
                      : 'bg-white dark:bg-[#12151e] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Articles Card Grid */}
            {filteredPosts.length === 0 ? (
              <div className="p-12 text-center bg-white dark:bg-[#12151e] rounded-2xl border border-slate-200 dark:border-slate-800 text-sm font-mono text-slate-500 dark:text-slate-400">
                No matching engineering articles found for "{searchQuery}".
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => handleChoosePost(post)}
                    className="bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-red-600/40 cursor-pointer space-y-6 flex flex-col justify-between transition-all group shadow-sm hover:shadow-md"
                  >
                    <div className="space-y-4">
                      {/* Category & Read Time */}
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="px-3 py-1 rounded-md bg-red-600/10 text-red-600 border border-red-600/30 font-semibold">
                          {post.category}
                        </span>
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1 font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-red-600 transition-colors leading-snug">
                        {post.title}
                      </h3>

                      {/* Summary */}
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>
                    </div>

                    {/* Footer Info */}
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 font-medium">
                        <User className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                        <span>{post.author.name}</span>
                      </div>
                      <span className="text-red-600 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                        Read Technical Spec <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
};
