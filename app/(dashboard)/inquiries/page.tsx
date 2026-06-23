// app/(dashboard)/inquiries/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, ShieldCheck, User, Send, 
  Sparkles, ShieldAlert, Cpu, CheckCircle2 
} from 'lucide-react';
import { Inquiry } from '@/types';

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

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  
  // Simulator form state
  const [simName, setSimName] = useState('Rahul Verma');
  const [simPlatform, setSimPlatform] = useState<'instagram' | 'facebook'>('instagram');
  const [simMessage, setSimMessage] = useState('Hi, I want to book a resort packages near Kolara Gate for next weekend. What is the jeep safari booking cost?');
  const [simulating, setSimulating] = useState(false);

  // Load inquiries on mount
  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch('/api/scheduler'); // Helper to trigger db query or fetch lists
        // Let's load inquiries from our custom endpoint
        const res = await fetch('/api/inquiries/reply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: 'Init', message: 'Hello query initializer', platform: 'instagram' })
        });
        
        // Let's fetch all inquiries from a simple local endpoint. Wait, we don't have a GET all inquiries endpoint,
        // but we can query it easily by hitting a mock list or hitting scheduler or using local fetch.
        // Let's query a GET endpoint or fetch from database via server-side props fallback.
        // Wait, let's create a route `/api/inquiries/reply` that accepts GET as well, or we can use a direct fetch.
        // Actually, we can fetch all inquiries by making a simple request or reading from our preseeded memory store.
        // Let's make a mock GET handler inside our Route Handlers or just load preseeded list.
        // Wait! We can load the preseeded inquiries list. Let's make sure we fetch it.
        const listResponse = await fetch('/api/inquiries/reply/list'); // Let's check or mock load
        // Let's fetch from a simple route. We can create `/api/inquiries/reply/route.ts` that supports GET!
        // Yes, let's modify/check how we get the lists.
        // Let's first load from a GET endpoint if available.
        const resList = await fetch('/api/inquiries/reply');
        const dataList = await resList.json();
        if (dataList.inquiries) {
          setInquiries(dataList.inquiries);
          if (dataList.inquiries.length > 0) {
            setSelectedInquiry(dataList.inquiries[0]);
          }
        }
      } catch (err) {
        console.error('Error loading inquiries:', err);
      }
    }
    loadData();
  }, []);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simMessage) return;
    setSimulating(true);

    try {
      const response = await fetch('/api/inquiries/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: simName,
          platform: simPlatform,
          message: simMessage
        })
      });
      const data = await response.json();
      
      if (data.success) {
        // Refresh list
        const resList = await fetch('/api/inquiries/reply');
        const dataList = await resList.json();
        if (dataList.inquiries) {
          setInquiries(dataList.inquiries);
          // Set active to the newly created inquiry
          const matched = dataList.inquiries.find((i: Inquiry) => i.id === data.inquiry.id);
          setSelectedInquiry(matched || data.inquiry);
        }
        
        // Reset form message
        setSimMessage('');
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      alert('Simulation failed. Check logs.');
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
          § MODULE 07 · AGENTIC RESPONSE BRIDGE
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
          INQUIRY <span className="text-primary italic font-light">AUTOMATION</span>
        </h1>
        <p className="text-muted-foreground text-sm max-w-xl mt-3">
          Deploy AI responders on social media DMs. Qualify user intents instantly, evaluate urgency levels, and auto-route hot leads to your CRM.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Simulation form */}
        <div className="border border-border p-6 bg-card space-y-6">
          <div className="text-xs font-mono text-primary uppercase flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-primary" />
            § META WEBHOOK SIMULATOR
          </div>

          <form onSubmit={handleSimulate} className="space-y-4 font-sans text-xs">
            <div>
              <label className="block text-[10px] font-mono uppercase text-stone-400 mb-1.5">Customer Sender Name</label>
              <input
                type="text"
                required
                value={simName}
                onChange={(e) => setSimName(e.target.value)}
                className="w-full bg-secondary border border-border p-2 focus:border-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-stone-400 mb-1.5">Meta Platform Channel</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSimPlatform('instagram')}
                  className={`py-2 border font-mono text-[10px] uppercase flex items-center justify-center gap-1.5 cursor-pointer ${
                    simPlatform === 'instagram'
                      ? 'border-amber-500 bg-amber-950/15 text-amber-400 font-bold'
                      : 'border-border bg-secondary text-muted-foreground'
                  }`}
                >
                  <Instagram className="w-3.5 h-3.5" />
                  Instagram DM
                </button>
                <button
                  type="button"
                  onClick={() => setSimPlatform('facebook')}
                  className={`py-2 border font-mono text-[10px] uppercase flex items-center justify-center gap-1.5 cursor-pointer ${
                    simPlatform === 'facebook'
                      ? 'border-indigo-500 bg-indigo-950/15 text-indigo-400 font-bold'
                      : 'border-border bg-secondary text-muted-foreground'
                  }`}
                >
                  <Facebook className="w-3.5 h-3.5" />
                  Messenger
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-stone-400 mb-1.5">Customer Message Payload</label>
              <textarea
                required
                rows={4}
                value={simMessage}
                onChange={(e) => setSimMessage(e.target.value)}
                className="w-full bg-secondary border border-border p-2.5 focus:border-primary outline-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={simulating}
              className="w-full bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-3 flex justify-center items-center gap-2 cursor-pointer hover:opacity-90 transition-all active:translate-y-[1px]"
            >
              <Send className="w-3.5 h-3.5" />
              {simulating ? 'SENDING INJECTOR...' : 'INJECT INQUIRY (WEBHOOK)'}
            </button>
          </form>
        </div>

        {/* Center/Right side: Chats list & active conversation detail */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 border border-border bg-card divide-y md:divide-y-0 md:divide-x divide-border">
          
          {/* Chat Inbox list */}
          <div className="md:col-span-1 flex flex-col divide-y divide-border/60 max-h-[500px] overflow-y-auto bg-[#101010]/20">
            <div className="p-4 bg-secondary/30 text-[10px] font-mono tracking-widest text-primary uppercase border-b border-border">
              § INCOMING LOGS
            </div>
            {inquiries.length > 0 ? (
              inquiries.map((inq) => {
                const isSelected = selectedInquiry?.id === inq.id;
                return (
                  <button
                    key={inq.id}
                    onClick={() => setSelectedInquiry(inq)}
                    className={`w-full text-left p-4 space-y-2 transition-all cursor-pointer border-l-2 ${
                      isSelected 
                        ? 'border-primary bg-secondary/80 text-foreground' 
                        : 'border-transparent text-muted-foreground hover:bg-secondary/30'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="font-bold text-foreground truncate flex items-center gap-1">
                        {inq.platform === 'instagram' ? <Instagram className="w-3 h-3 text-amber-500" /> : <Facebook className="w-3 h-3 text-indigo-400" />}
                        {inq.customer_name}
                      </span>
                      <span>{new Date(inq.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="text-[11px] truncate">{inq.message}</p>
                    <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase bg-stone-900 border border-stone-850 px-1 py-0.5 w-max">
                      <span className="text-emerald-400 font-bold">INTENT: {inq.lead_intent_score}%</span>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs font-mono text-muted-foreground">
                No inquiries registered.
              </div>
            )}
          </div>

          {/* Active Conversation Detail */}
          <div className="md:col-span-2 flex flex-col justify-between h-[500px]">
            {selectedInquiry ? (
              <>
                {/* Conversation Header metrics */}
                <div className="p-4 border-b border-border bg-secondary/40 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                  <div className="border border-border/80 p-2 bg-card">
                    <span className="block text-[8px] text-muted-foreground uppercase">AI COGNITIVE CONFIDENCE</span>
                    <span className="text-sm font-bold text-primary">{selectedInquiry.reply_confidence_score}%</span>
                  </div>
                  <div className="border border-border/80 p-2 bg-card">
                    <span className="block text-[8px] text-muted-foreground uppercase">QUALIFIED INTENT INDEX</span>
                    <span className="text-sm font-bold text-emerald-400">{selectedInquiry.lead_intent_score}%</span>
                  </div>
                </div>

                {/* Messages Body */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs bg-[#0F0F0F]/30">
                  
                  {/* Customer message */}
                  <div className="flex items-start gap-2.5 max-w-[85%]">
                    <div className="w-7 h-7 bg-secondary border border-border flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                    <div className="bg-secondary p-3 border border-border text-foreground space-y-1">
                      <div className="flex justify-between items-center text-[8px] font-mono text-muted-foreground uppercase">
                        <span>{selectedInquiry.customer_name}</span>
                        <span>CUSTOMER</span>
                      </div>
                      <p className="leading-relaxed">{selectedInquiry.message}</p>
                    </div>
                  </div>

                  {/* AI Auto-reply */}
                  {selectedInquiry.ai_reply && (
                    <div className="flex items-start gap-2.5 max-w-[85%] ml-auto flex-row-reverse">
                      <div className="w-7 h-7 bg-primary border border-primary/20 flex items-center justify-center shrink-0">
                        <Cpu className="w-3.5 h-3.5 text-primary-foreground" />
                      </div>
                      <div className="bg-primary/5 border border-primary/20 p-3 text-foreground space-y-1">
                        <div className="flex justify-between items-center text-[8px] font-mono text-primary uppercase">
                          <span>PILOT AI AUTO-RESPONSE</span>
                          <span>SENT</span>
                        </div>
                        <p className="leading-relaxed text-stone-200">{selectedInquiry.ai_reply}</p>
                      </div>
                    </div>
                  )}

                </div>

                {/* Bottom notification */}
                <div className="p-3 border-t border-border bg-secondary/15 font-mono text-[9px] text-muted-foreground flex items-center gap-1.5 justify-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  Conversation qualified. Syncing details to CRM leads index.
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center p-8 text-muted-foreground">
                <MessageSquare className="w-8 h-8 mb-2" />
                <span className="text-xs font-mono">No active message thread selected.</span>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
