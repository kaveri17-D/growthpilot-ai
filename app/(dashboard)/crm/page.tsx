// app/(dashboard)/crm/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, Search, Filter, Calendar, 
  ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, RefreshCw 
} from 'lucide-react';
import { Lead } from '@/types';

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

const columns = [
  { id: 'new', title: 'New Leads', color: 'border-blue-500/30 text-blue-400 bg-blue-950/10' },
  { id: 'interested', title: 'Interested', color: 'border-amber-500/30 text-amber-400 bg-amber-950/10' },
  { id: 'hot_lead', title: 'Hot Leads', color: 'border-orange-500/30 text-orange-400 bg-orange-950/10' },
  { id: 'booked', title: 'Booked', color: 'border-emerald-500/30 text-emerald-450 bg-emerald-950/10' }
];

export default function CRMPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'all' | 'instagram' | 'facebook'>('all');

  const loadLeads = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/crm/leads');
      const data = await response.json();
      if (data.leads) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error('Error fetching CRM leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleUpdateStatus = async (leadId: string, newStatus: 'new' | 'interested' | 'hot_lead' | 'booked') => {
    const targetLead = leads.find(l => l.id === leadId);
    if (!targetLead) return;

    const updated = { ...targetLead, status: newStatus };

    try {
      const response = await fetch('/api/crm/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead: updated })
      });
      const data = await response.json();
      if (data.success) {
        setLeads(prev => prev.map(l => l.id === leadId ? data.lead : l));
      }
    } catch (err) {
      console.error('Error shifting lead status:', err);
    }
  };

  // Filter logic
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = (lead.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (lead.message || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || lead.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
            § MODULE 08 · REVENUE ACQUISITION FUNNEL
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
            CRM <span className="text-primary italic font-light">LEADS</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mt-3">
            Track inquiries, nurture prospects, and log booked safari permits. Connect social chats directly to revenue growth.
          </p>
        </div>

        <button 
          onClick={loadLeads}
          disabled={loading}
          className="self-start sm:self-center border border-border bg-card p-3 font-mono text-xs uppercase hover:bg-muted flex items-center gap-1.5 cursor-pointer transition-all active:translate-y-[1px]"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          SYNC INDEX
        </button>
      </div>

      {/* Stats Counter Band */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {columns.map(col => {
          const count = leads.filter(l => l.status === col.id).length;
          return (
            <div key={col.id} className="border border-border p-4 bg-card font-mono text-xs">
              <span className="text-muted-foreground block uppercase text-[9px] mb-1">§ {col.title}</span>
              <span className="text-3xl font-black text-foreground block">{count}</span>
            </div>
          );
        })}
      </div>

      {/* Filters Bar */}
      <div className="border border-border p-4 bg-card flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search leads name or message..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-secondary border border-border pl-10 pr-4 py-2 text-xs outline-none focus:border-primary text-foreground"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => setPlatformFilter('all')}
            className={`flex-1 sm:flex-none px-3 py-2 border font-mono text-[10px] uppercase cursor-pointer ${
              platformFilter === 'all' ? 'border-primary text-primary font-bold bg-primary/10' : 'border-border text-muted-foreground bg-secondary'
            }`}
          >
            All Channels
          </button>
          <button
            onClick={() => setPlatformFilter('instagram')}
            className={`flex-1 sm:flex-none px-3 py-2 border font-mono text-[10px] uppercase flex items-center justify-center gap-1 cursor-pointer ${
              platformFilter === 'instagram' ? 'border-amber-500 text-amber-400 font-bold bg-amber-950/10' : 'border-border text-muted-foreground bg-secondary'
            }`}
          >
            <Instagram className="w-3.5 h-3.5" />
            Instagram
          </button>
          <button
            onClick={() => setPlatformFilter('facebook')}
            className={`flex-1 sm:flex-none px-3 py-2 border font-mono text-[10px] uppercase flex items-center justify-center gap-1 cursor-pointer ${
              platformFilter === 'facebook' ? 'border-indigo-500 text-indigo-400 font-bold bg-indigo-950/10' : 'border-border text-muted-foreground bg-secondary'
            }`}
          >
            <Facebook className="w-3.5 h-3.5" />
            Messenger
          </button>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((col) => {
          const colLeads = filteredLeads.filter(l => l.status === col.id);
          return (
            <div key={col.id} className="space-y-4">
              {/* Column Header */}
              <div className={`p-3 border font-mono text-[10px] uppercase tracking-wider font-bold flex justify-between items-center ${col.color}`}>
                <span>{col.title}</span>
                <span className="bg-stone-900 border border-stone-850 px-1.5 py-0.5 rounded-full font-black text-foreground">
                  {colLeads.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="space-y-4 min-h-[300px] bg-secondary/10 p-2 border border-dashed border-border/60">
                {colLeads.length > 0 ? (
                  colLeads.map((lead) => (
                    <div 
                      key={lead.id} 
                      className="border border-border p-4 bg-card space-y-3 relative group hover:border-primary/60 transition-all"
                    >
                      <div className="absolute top-0 right-0 w-12 h-[1px] bg-primary/30" />
                      
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-foreground truncate max-w-[120px]">{lead.name}</h4>
                        {lead.platform === 'instagram' ? (
                          <Instagram className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        ) : (
                          <Facebook className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        )}
                      </div>

                      <p className="text-[11px] leading-relaxed text-muted-foreground line-clamp-3">
                        {lead.message}
                      </p>

                      <div className="pt-2.5 border-t border-border/40 flex justify-between items-center text-[9px] font-mono">
                        <span className="text-stone-500 uppercase">
                          {new Date(lead.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                        
                        {/* Status Shift Selector dropdown */}
                        <select
                          value={lead.status}
                          onChange={(e) => handleUpdateStatus(lead.id, e.target.value as any)}
                          className="bg-secondary border border-border px-1 py-0.5 text-foreground font-mono font-medium outline-none cursor-pointer focus:border-primary"
                        >
                          <option value="new">NEW</option>
                          <option value="interested">INTEREST</option>
                          <option value="hot_lead">HOT LEAD</option>
                          <option value="booked">BOOKED</option>
                        </select>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-[10px] font-mono text-muted-foreground/60">
                    No leads in column.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
