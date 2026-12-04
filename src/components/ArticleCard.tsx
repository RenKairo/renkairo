import React from 'react';
import { ArrowRight, Radio } from 'lucide-react';
import { BlogPost } from '../types';

interface ArticleCardProps {
  post: BlogPost;
  onReadMore: (post: BlogPost) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ post, onReadMore }) => {
  return (
    <div
      onClick={() => onReadMore(post)}
      className="bg-white dark:bg-[#12151e] rounded-2xl border border-slate-200 dark:border-slate-800/80 overflow-hidden card-matte-lift cursor-pointer flex flex-col justify-between group shadow-sm hover:shadow-md transition-all"
    >
      
      {/* Top Banner Artwork Image */}
      <div className="h-44 bg-slate-100 dark:bg-[#0a0b0e] relative overflow-hidden flex items-center justify-center border-b border-slate-200 dark:border-slate-800/80">
        
        {/* Post 1: White Sumi-e Watercolor Torii Gate */}
        {post.id === 'post-1' && (
          <div className="w-full h-full relative bg-[#f7f5f0]">
            <img
              src="/images/wallpaper-light.png"
              alt={post.title}
              className="w-full h-full object-cover object-top filter contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#12151e] via-transparent to-transparent" />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-white/90 text-red-700 text-[10px] font-mono font-bold border border-red-200 shadow-sm">
              Hybrid IDE
            </div>
          </div>
        )}

        {/* Post 2: Terminal Installation Mockup */}
        {post.id === 'post-2' && (
          <div className="w-full h-full p-4 bg-[#0a0c10] font-mono text-[11px] text-slate-300 space-y-1 relative">
            <div className="flex items-center gap-1.5 pb-2 text-slate-500 border-b border-slate-800">
              <div className="w-2 h-2 rounded-full bg-red-500/80" />
              <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
              <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
              <span className="ml-auto text-[10px] text-slate-500">v2.0.0 Setup</span>
            </div>
            <div className="text-red-500 font-bold">$ .\install-renkairo.ps1</div>
            <div className="text-slate-400">&gt; Verifying SHA-256...</div>
            <div className="text-slate-400">&gt; Installing Electron 44 IDE</div>
            <div className="text-slate-400">&gt; Binding RDTP TCP :50051</div>
            <div className="text-emerald-400 font-bold">&gt; Verified &amp; Ready</div>
            <img
              src="/images/torii-gate.svg"
              alt="Torii"
              className="w-14 h-14 absolute right-3 bottom-2 opacity-30"
            />
          </div>
        )}

        {/* Post 3: RDTP Live Streaming Card */}
        {post.id === 'post-3' && (
          <div className="w-full h-full p-4 bg-[#0d1018] font-mono text-[11px] text-slate-300 space-y-1.5 relative flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] text-red-400 font-bold">
              <span className="flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                RDTP :50051
              </span>
              <span className="text-emerald-400">0.00s WAIT</span>
            </div>
            <div className="space-y-1">
              <div className="text-slate-200 font-bold">for batch in load_batches():</div>
              <div className="text-slate-400 pl-3">[CRC32 OK] Batch #01 -&gt; GPU</div>
              <div className="text-slate-400 pl-3">[CREDIT_ACK] Prefetch #02</div>
            </div>
            <div className="text-[10px] text-slate-500 border-t border-slate-800 pt-1.5">
              Theorem 1: T_gpu &gt;= T_net
            </div>
          </div>
        )}

        {/* Post 4: Pagoda Temple Hosting */}
        {post.id === 'post-4' && (
          <div className="w-full h-full relative">
            <img
              src="/images/wallpaper-pagoda.jpg"
              alt={post.title}
              className="w-full h-full object-cover object-center filter brightness-95 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#12151e] via-transparent to-transparent" />
          </div>
        )}

        {/* Fallback / Post 5: Pagoda Blossom / Startup Story */}
        {post.id !== 'post-1' && post.id !== 'post-2' && post.id !== 'post-3' && post.id !== 'post-4' && (
          <div className="w-full h-full relative">
            <img
              src="/images/wallpaper-sakura.png"
              alt={post.title}
              className="w-full h-full object-cover object-center filter brightness-95 contrast-115"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#12151e] via-transparent to-transparent" />
          </div>
        )}

      </div>

      {/* Card Content Details */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          
          {/* Metadata Badge Row */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-red-600/10 text-red-600 dark:text-red-500 border border-red-600/30">
              {post.category}
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-500 dark:text-slate-400">{post.readTime}</span>
          </div>

          {/* Title */}
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors leading-snug">
            {post.title}
          </h3>

          {/* Summary */}
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
            {post.summary}
          </p>

        </div>

        {/* Read More Link */}
        <div className="pt-2 flex items-center gap-1.5 text-xs font-mono text-red-600 dark:text-red-500 font-bold group-hover:translate-x-1 transition-transform">
          <span>Read article</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>

      </div>

    </div>
  );
};
