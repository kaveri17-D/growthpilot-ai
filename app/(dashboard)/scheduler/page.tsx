// app/(dashboard)/scheduler/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, Clock, Plus, Edit3, 
  Terminal, CheckCircle2, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { SocialPost } from '@/types';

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

export default function SchedulerPage() {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '[System] Meta publishing daemon initialized...',
    '[System] Listening for scheduled triggers...'
  ]);

  // Form states
  const [formPlatform, setFormPlatform] = useState<'instagram' | 'facebook'>('instagram');
  const [formHeadline, setFormHeadline] = useState('');
  const [formVisualIdea, setFormVisualIdea] = useState('');
  const [formCaption, setFormCaption] = useState('');
  const [formCta, setFormCta] = useState('');
  const [formStatus, setFormStatus] = useState<'draft' | 'scheduled' | 'published'>('scheduled');
  const [formDate, setFormDate] = useState('2026-06-25');
  const [formTime, setFormTime] = useState('09:00 AM');
  const [formImage, setFormImage] = useState('https://images.unsplash.com/photo-1602491453979-54a3a4a6cc39?auto=format&fit=crop&q=80&w=800');

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch('/api/scheduler');
        const data = await response.json();
        if (data.posts) {
          setPosts(data.posts);
        }
      } catch (err) {
        console.error('Error loading scheduled posts:', err);
      }
    }
    loadPosts();
  }, []);

  const logConsole = (msg: string) => {
    setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleOpenNewPost = (dateStr: string) => {
    setSelectedPost(null);
    setFormPlatform('instagram');
    setFormHeadline('');
    setFormVisualIdea('');
    setFormCaption('');
    setFormCta('');
    setFormStatus('scheduled');
    setFormDate(dateStr);
    setFormTime('09:00 AM');
    setFormImage('https://images.unsplash.com/photo-1602491453979-54a3a4a6cc39?auto=format&fit=crop&q=80&w=800');
    setIsModalOpen(true);
  };

  const handleOpenEditPost = (post: SocialPost) => {
    setSelectedPost(post);
    setFormPlatform(post.platform as 'instagram' | 'facebook');
    setFormHeadline(post.headline || '');
    setFormVisualIdea(post.visual_idea || '');
    setFormCaption(post.caption || '');
    setFormCta(post.cta || '');
    setFormStatus(post.status);
    setFormDate(post.scheduled_date || '2026-06-25');
    setFormTime(post.scheduled_time || '09:00 AM');
    setFormImage(post.image_url || '');
    setIsModalOpen(true);
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      id: selectedPost?.id,
      website_id: 'web-5555-6666-7777-8888',
      platform: formPlatform,
      headline: formHeadline,
      visual_idea: formVisualIdea,
      caption: formCaption,
      cta: formCta,
      status: formStatus,
      scheduled_date: formDate,
      scheduled_time: formTime,
      image_url: formImage
    };

    try {
      logConsole(`Saving post: "${formHeadline}"`);
      const response = await fetch('/api/scheduler', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ post: payload })
      });
      const data = await response.json();
      
      if (data.success) {
        // Refresh posts list
        const refreshed = await fetch('/api/scheduler');
        const refreshedData = await refreshed.json();
        if (refreshedData.posts) {
          setPosts(refreshedData.posts);
        }
        
        logConsole(`Post status set to: ${formStatus}`);
        if (formStatus === 'published' && data.metaSimulation) {
          logConsole(`[MetaAPI API] SUCCESS: Published to feed! Post ID: ${data.metaSimulation.metaPostId}`);
        }
        setIsModalOpen(false);
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      logConsole(`ERROR: ${err.message}`);
    }
  };

  // Generate June 2026 Calendar Grid (June 2026 starts on a Monday, 30 days)
  const renderCalendarDays = () => {
    const days = [];
    const year = 2026;
    const month = 5; // 0-indexed, so June is 5
    
    // Total days in June is 30
    // June 1, 2026 falls on a Monday. Let's make Monday column 1.
    // Standard layout starting Sunday: Sunday is column 0, Monday is column 1.
    // June 1 is Monday, so day offset is 1 empty slot.
    for (let empty = 0; empty < 1; empty++) {
      days.push(<div key={`empty-${empty}`} className="min-h-[100px] border border-border/40 bg-secondary/10" />);
    }

    for (let day = 1; day <= 30; day++) {
      const dateStr = `2026-06-${day.toString().padStart(2, '0')}`;
      const dayPosts = posts.filter(p => p.scheduled_date === dateStr);

      days.push(
        <div
          key={`day-${day}`}
          className="min-h-[110px] border border-border bg-card p-2 flex flex-col justify-between group hover:bg-secondary/40 transition-all"
        >
          <div className="flex justify-between items-center">
            <span className="font-mono text-xs font-bold text-muted-foreground group-hover:text-primary">{day}</span>
            <button
              onClick={() => handleOpenNewPost(dateStr)}
              className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-muted text-primary cursor-pointer transition-opacity"
              title="Add post to this day"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          
          <div className="space-y-1.5 flex-1 mt-2 overflow-y-auto max-h-[80px]">
            {dayPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => handleOpenEditPost(post)}
                className={`p-1 border text-[10px] font-sans font-medium flex items-center gap-1 cursor-pointer truncate ${
                  post.platform === 'instagram'
                    ? 'border-amber-500/20 bg-amber-950/10 text-amber-500 hover:bg-amber-950/20'
                    : 'border-indigo-500/20 bg-indigo-950/10 text-indigo-400 hover:bg-indigo-950/20'
                }`}
              >
                {post.platform === 'instagram' ? <Instagram className="w-3 h-3 shrink-0" /> : <Facebook className="w-3 h-3 shrink-0" />}
                <span className="truncate">{post.headline || 'Untitled Post'}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return days;
  };

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
          § MODULE 06 · METRIC CODES & SCHEDULING
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
          SOCIAL <span className="text-primary italic font-light">SCHEDULER</span>
        </h1>
        <p className="text-muted-foreground text-sm max-w-xl mt-3">
          Manage calendar posts. Trigger automated visual briefings and analyze live Meta API publishing log streams.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Calendar Grid Section */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-center border border-border p-4 bg-card font-mono text-xs uppercase">
            <div className="flex items-center gap-1 text-primary font-bold">
              <CalendarIcon className="w-4 h-4" />
              JUNE 2026
            </div>
            <div className="flex gap-2">
              <button className="p-1 border border-border hover:bg-muted"><ChevronLeft className="w-4 h-4" /></button>
              <button className="p-1 border border-border hover:bg-muted"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="border border-border/80">
            {/* Week Headers */}
            <div className="grid grid-cols-7 border-b border-border bg-secondary font-mono text-[10px] text-center uppercase py-2 font-bold">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>
            
            {/* Days Grid */}
            <div className="grid grid-cols-7 bg-background">
              {renderCalendarDays()}
            </div>
          </div>
        </div>

        {/* Live Meta Logs Console */}
        <div className="border border-border p-6 bg-card space-y-4 flex flex-col h-full justify-between">
          <div className="space-y-4">
            <div className="text-xs font-mono text-primary uppercase flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-primary" />
              META PUBLISHING MONITOR
            </div>
            
            <div className="bg-[#050505] border border-border p-4 font-mono text-[10px] text-indigo-400 space-y-2 h-[350px] overflow-y-auto max-h-[350px] select-all">
              {consoleLogs.map((log, i) => (
                <div key={i} className="leading-relaxed break-words">{log}</div>
              ))}
            </div>
          </div>

          <div className="text-[10px] font-mono text-muted-foreground pt-4 border-t border-border">
            * Posts set to <span className="text-emerald-400">"published"</span> will automatically invoke the Meta endpoint simulation stub.
          </div>
        </div>

      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-card border border-border w-full max-w-lg p-6 space-y-4 animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center border-b border-border pb-3">
              <span className="font-mono text-xs uppercase text-primary">
                {selectedPost ? 'Edit Post Schedule' : 'Schedule Social Post'}
              </span>
              <button onClick={() => setIsModalOpen(false)} className="p-1 border border-border hover:bg-muted text-xs font-mono">CLOSE</button>
            </div>

            <form onSubmit={handleSavePost} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Platform</label>
                  <select
                    value={formPlatform}
                    onChange={(e) => setFormPlatform(e.target.value as 'instagram' | 'facebook')}
                    className="w-full bg-secondary border border-border p-2 focus:border-primary outline-none"
                  >
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'draft' | 'scheduled' | 'published')}
                    className="w-full bg-secondary border border-border p-2 focus:border-primary outline-none"
                  >
                    <option value="draft">Draft</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="published">Publish Instantly (Simulate)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Headline</label>
                <input
                  type="text"
                  required
                  value={formHeadline}
                  onChange={(e) => setFormHeadline(e.target.value)}
                  placeholder="Tiger sights at Kolara Gate!"
                  className="w-full bg-secondary border border-border p-2.5 focus:border-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Caption</label>
                <textarea
                  required
                  rows={3}
                  value={formCaption}
                  onChange={(e) => setFormCaption(e.target.value)}
                  placeholder="Locking eyes with a tiger is wild. Reserve safari slots now!"
                  className="w-full bg-secondary border border-border p-2.5 focus:border-primary outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Visual Concept briefing</label>
                <input
                  type="text"
                  value={formVisualIdea}
                  onChange={(e) => setFormVisualIdea(e.target.value)}
                  placeholder="Close-up photo of tiger crossing the forest path."
                  className="w-full bg-secondary border border-border p-2.5 focus:border-primary outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Schedule Date</label>
                  <input
                    type="date"
                    required
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full bg-secondary border border-border p-2 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Schedule Time</label>
                  <input
                    type="text"
                    required
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    placeholder="09:00 AM"
                    className="w-full bg-secondary border border-border p-2 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-muted-foreground mb-1">Media URL (Supabase/External)</label>
                <input
                  type="text"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  className="w-full bg-secondary border border-border p-2 focus:border-primary outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-3 flex justify-center items-center gap-2 cursor-pointer hover:opacity-90 transition-all active:translate-y-[1px]"
              >
                SAVE SCHEDULE PLAN
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
