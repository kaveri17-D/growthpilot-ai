// app/(dashboard)/content/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, FileText, Zap, Sparkles, Clock, 
  Eye, ArrowRight, BookOpen, MessageCircle 
} from 'lucide-react';
import { ContentCalendarItem, BlogIdea, SocialPost } from '@/types';

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function ContentPage() {
  const [calendar, setCalendar] = useState<ContentCalendarItem[]>([]);
  const [blogs, setBlogs] = useState<BlogIdea[]>([]);
  const [drafts, setDrafts] = useState<SocialPost[]>([]);
  const [activeTab, setActiveTab] = useState<'calendar' | 'drafts' | 'blogs' | 'strategies'>('calendar');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedPost, setSelectedPost] = useState<ContentCalendarItem | null>(null);
  
  const [strategies, setStrategies] = useState({
    followerGrowth: 'Optimize bios with search keywords like "Tadoba Safari Booking". Publish 3 reels weekly featuring tiger tracking naturalists and client testimonials.',
    dmLeadCapture: 'Integrate Meta DMs to answer immediately. Offer an instant lead magnet: "Tadoba Permit Calendar Guide PDF" in exchange for email/phone details.',
    commentEngagement: 'Reply within 10 minutes to comments asking "cost" or "bookings" using automated triggers linked directly to the CRM qualifier.'
  });

  // Load initial content calendar on mount
  useEffect(() => {
    async function loadInitialData() {
      try {
        const response = await fetch('/api/content/calendar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ websiteId: 'web-5555-6666-7777-8888' })
        });
        const data = await response.json();
        if (data.calendar) setCalendar(data.calendar);
        if (data.blogIdeas) setBlogs(data.blogIdeas);
        if (data.socialPosts) setDrafts(data.socialPosts);
        if (data.followerGrowthStrategy) {
          setStrategies({
            followerGrowth: data.followerGrowthStrategy,
            dmLeadCapture: data.dmLeadCaptureStrategy,
            commentEngagement: data.commentEngagementStrategy
          });
        }
      } catch (err) {
        console.error('Error loading initial content calendar:', err);
      }
    }
    loadInitialData();
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/content/calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ websiteId: 'web-5555-6666-7777-8888' }),
      });
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to generate content calendar');
      }
      setCalendar(data.calendar);
      setBlogs(data.blogIdeas);
      setDrafts(data.socialPosts);
      setStrategies({
        followerGrowth: data.followerGrowthStrategy,
        dmLeadCapture: data.dmLeadCaptureStrategy,
        commentEngagement: data.commentEngagementStrategy
      });
    } catch (err: any) {
      setError(err.message || 'An error occurred during content calendar generation.');
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleDraft = async (draftId: string) => {
    // Simulate scheduling a draft
    setDrafts(prev => prev.map(d => d.id === draftId ? { ...d, status: 'scheduled', scheduled_date: '2026-06-28', scheduled_time: '10:00 AM' } : d));
    alert('Post successfully scheduled for June 28, 2026!');
  };

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
            § MODULE 05 · CONTENT PIPELINE
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
            CONTENT <span className="text-primary italic font-light">GENERATOR</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mt-3">
            Deploy automated campaign assets. Plan social channels, predict viral engagements, and schedule client-acquisition content.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="self-start sm:self-center bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-3.5 px-6 flex items-center gap-2 hover:opacity-90 active:translate-y-[1px] cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          {loading ? 'GENERATING PLAN...' : 'GENERATE 30-DAY CAMPAIGN'}
        </button>
      </div>

      {error && (
        <div className="p-4 border border-destructive/30 bg-destructive/10 text-destructive text-xs font-mono">
          [!] ERROR: {error}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-border flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTab('calendar')}
          className={`px-4 py-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'calendar'
              ? 'border-primary text-primary font-bold'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          📅 30-Day Social Calendar
        </button>
        <button
          onClick={() => setActiveTab('drafts')}
          className={`px-4 py-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'drafts'
              ? 'border-primary text-primary font-bold'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          ✨ AI Post Drafts
        </button>
        <button
          onClick={() => setActiveTab('blogs')}
          className={`px-4 py-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'blogs'
              ? 'border-primary text-primary font-bold'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          ✍️ SEO Blog Ideas
        </button>
        <button
          onClick={() => setActiveTab('strategies')}
          className={`px-4 py-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'strategies'
              ? 'border-primary text-primary font-bold'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          🚀 Follower & DM Strategy
        </button>
      </div>

      {/* Tab Panels */}
      {calendar.length > 0 ? (
        <div className="animate-in fade-in duration-300">
          
          {/* TAB 1: 30-DAY CALENDAR GRID */}
          {activeTab === 'calendar' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {calendar.map((item) => {
                  const isInstagram = item.platform === 'instagram';
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedPost(item)}
                      className="border border-border p-4 bg-card hover:border-primary transition-all cursor-pointer flex flex-col justify-between min-h-[140px] relative group"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-mono text-muted-foreground">DAY {item.day_number}</span>
                          {isInstagram ? (
                            <Instagram className="w-3.5 h-3.5 text-amber-500" />
                          ) : (
                            <Facebook className="w-3.5 h-3.5 text-indigo-400" />
                          )}
                        </div>
                        <h4 className="text-xs font-bold line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                          {item.post_topic}
                        </h4>
                      </div>
                      
                      <div className="flex justify-between items-center mt-3 pt-2 border-t border-border/40 text-[9px] font-mono">
                        <span className="uppercase text-stone-500">{item.type}</span>
                        <span className="text-stone-400 flex items-center gap-0.5">
                          <Clock className="w-2.5 h-2.5" />
                          {item.best_posting_time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: AI DRAFTS & REACH PREDICTIONS */}
          {activeTab === 'drafts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {drafts.map((post) => (
                <div key={post.id} className="border border-border p-6 bg-card space-y-4 relative flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-24 h-[1px] bg-primary/40" />
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-muted-foreground uppercase">DRAFT CAMPAIGN</span>
                      <span className={`inline-flex items-center gap-1 text-[10px] font-mono border px-2 py-0.5 uppercase ${
                        post.status === 'scheduled' 
                          ? 'border-emerald-500/20 bg-emerald-950/20 text-emerald-400' 
                          : 'border-amber-500/20 bg-amber-950/20 text-amber-400'
                      }`}>
                        {post.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-black tracking-tight leading-snug">{post.headline}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-3">{post.caption}</p>
                    
                    <div className="p-3 bg-secondary/60 border border-border text-[11px] font-mono text-stone-300">
                      <span className="block text-[9px] text-muted-foreground uppercase mb-1">VISUAL BRIEFING:</span>
                      {post.visual_idea}
                    </div>

                    {/* Reach Prediction Engine Display */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-border/40 font-mono text-xs">
                      <div>
                        <span className="block text-[9px] text-muted-foreground uppercase">EST. REACH</span>
                        <span className="font-bold text-foreground">
                          {post.predictedReach || 2800}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-muted-foreground uppercase">ENGAGEMENT</span>
                        <span className="font-bold text-foreground">
                          {post.predictedEngagement || 190}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-muted-foreground uppercase">TRENDING AUDIO</span>
                        <span className="font-bold text-amber-400 truncate block">
                          {post.audioSuggestion || 'Jungle Echoes'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    {post.status !== 'scheduled' ? (
                      <button
                        onClick={() => handleScheduleDraft(post.id)}
                        className="flex-1 bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-2.5 hover:opacity-90 transition-all cursor-pointer text-center"
                      >
                        SCHEDULE POST
                      </button>
                    ) : (
                      <div className="flex-1 border border-emerald-500/20 bg-emerald-950/10 text-emerald-400 font-mono text-xs uppercase py-2.5 text-center">
                        SCHEDULED FOR {post.scheduled_date} @ {post.scheduled_time}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: SEO BLOG CAMPAIGNS */}
          {activeTab === 'blogs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogs.map((blog) => (
                <div key={blog.id} className="border border-border p-6 bg-card space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-muted-foreground">
                    <span>§ BLOG OUTLINE</span>
                    <span className="border border-primary/20 text-primary px-1.5 py-0.5">KEYWORD: {blog.target_keyword}</span>
                  </div>
                  <h3 className="text-lg font-black tracking-tight leading-snug">{blog.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{blog.summary}</p>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: FOLLOWER & DM LEAD CONVERSIONS */}
          {activeTab === 'strategies' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Follower */}
              <div className="border border-border p-6 bg-card space-y-3">
                <Instagram className="w-6 h-6 text-amber-500" />
                <h3 className="text-sm font-black tracking-widest uppercase">FOLLOWER ACQUISITION</h3>
                <p className="text-xs leading-relaxed text-stone-400">{strategies.followerGrowth}</p>
              </div>

              {/* DM Lead Capture */}
              <div className="border border-border p-6 bg-card space-y-3">
                <MessageCircle className="w-6 h-6 text-indigo-400" />
                <h3 className="text-sm font-black tracking-widest uppercase">DM LEAD FUNNELING</h3>
                <p className="text-xs leading-relaxed text-stone-400">{strategies.dmLeadCapture}</p>
              </div>

              {/* Comment engagement */}
              <div className="border border-border p-6 bg-card space-y-3">
                <Sparkles className="w-6 h-6 text-emerald-400" />
                <h3 className="text-sm font-black tracking-widest uppercase">COMMENT AUTOMATION</h3>
                <p className="text-xs leading-relaxed text-stone-400">{strategies.commentEngagement}</p>
              </div>

            </div>
          )}

        </div>
      ) : (
        <div className="border border-border p-12 text-center bg-card">
          <CalendarIcon className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-mono text-muted-foreground">No content campaigns or calendars initialized.</p>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-4 bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-3 px-6 hover:opacity-90 active:translate-y-[1px] cursor-pointer"
          >
            {loading ? 'GENERATING PIPELINES...' : 'COMPILE CONTENT CALENDAR'}
          </button>
        </div>
      )}

      {/* DETAIL VIEW MODAL */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80" onClick={() => setSelectedPost(null)} />
          <div className="relative bg-card border border-border w-full max-w-lg p-6 space-y-4 animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center border-b border-border pb-3">
              <span className="font-mono text-xs uppercase text-primary">Day {selectedPost.day_number} · Campaign Detail</span>
              <button onClick={() => setSelectedPost(null)} className="p-1 border border-border hover:bg-muted text-xs font-mono">CLOSE</button>
            </div>

            <div className="space-y-4">
              <div>
                <span className="block text-[9px] font-mono text-muted-foreground uppercase">PLATFORM CHANNEL</span>
                <span className="text-xs font-bold uppercase flex items-center gap-1.5 text-foreground mt-0.5">
                  {selectedPost.platform === 'instagram' ? <Instagram className="w-4 h-4 text-amber-500" /> : <Facebook className="w-4 h-4 text-indigo-400" />}
                  {selectedPost.platform} ({selectedPost.type})
                </span>
              </div>

              <div>
                <span className="block text-[9px] font-mono text-muted-foreground uppercase">CAMPAIGN TOPIC</span>
                <p className="text-sm font-bold text-foreground mt-0.5">{selectedPost.post_topic}</p>
              </div>

              <div>
                <span className="block text-[9px] font-mono text-muted-foreground uppercase">CAPTION COPY</span>
                <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line mt-1 p-3 bg-secondary/40 border border-border/60">
                  {selectedPost.caption}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[9px] font-mono text-muted-foreground uppercase">CALL TO ACTION (CTA)</span>
                  <span className="text-xs font-medium text-foreground">{selectedPost.cta}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-mono text-muted-foreground uppercase">OPTIMUM TIMING</span>
                  <span className="text-xs font-medium text-foreground flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                    {selectedPost.best_posting_time}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-[9px] font-mono text-muted-foreground uppercase mb-1">HASHTAG ARRAY</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedPost.hashtags?.map((tag, i) => (
                    <span key={i} className="text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 px-1.5 py-0.5">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
