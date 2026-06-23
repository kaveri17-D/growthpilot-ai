// app/(dashboard)/pricing/page.tsx
'use client';

import React from 'react';
import { Tag, ShieldCheck, Cpu, ArrowRight, Zap, Info, Server, Sparkles } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '₹999',
    period: 'month',
    desc: 'Perfect for small local lodges and single-gate tour operators.',
    features: ['Weekly SEO Audits', '30 AI Social Posts / mo', 'Basic Auto-Replies', '1 User Access'],
    cta: 'Select Starter Plan',
    popular: false
  },
  {
    name: 'Growth',
    price: '₹2,999',
    period: 'month',
    desc: 'Designed for active wildlife resort groups and safari bookers.',
    features: ['Real-time SEO Audit', 'Unlimited AI Post Drafts', 'AEO Citation Scores', 'Lead Qualification Engine', 'Multi-channel CRM Integrations'],
    cta: 'Select Growth Plan',
    popular: true
  },
  {
    name: 'Professional',
    price: '₹6,999',
    period: 'month',
    desc: 'Tailored for professional tourism agencies and multi-location operators.',
    features: ['Competitor Intel Gaps', 'Full Content Calendar Generative Sync', 'Reach Prediction Analytics', 'API Webhook Emulations', 'Slack & CRM Webhook Logs'],
    cta: 'Select Professional Plan',
    popular: false
  },
  {
    name: 'Agency',
    price: '₹14,999',
    period: 'month',
    desc: 'Comprehensive multi-client workspace command center for growth consultants.',
    features: ['10 Client Portals', 'White-label Reports', 'PDF Exports', 'Shared Team Permissions', 'Dedicated AI Model Allocations'],
    cta: 'Select Agency Plan',
    popular: false
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'annual',
    desc: 'Customized solutions for national reserves and enterprise networks.',
    features: ['Dedicated Gemini API Nodes', 'SLA Response Guarantees', 'On-premise Database Hooks', 'Custom NLP Classifier Fine-Tuning'],
    cta: 'Contact Flight Ops',
    popular: false
  }
];

const flowSteps = [
  { number: '01', title: 'Customer Message', desc: 'User sends a direct DM on Instagram or Facebook Messenger.' },
  { number: '02', title: 'Webhook Trigger', desc: "Meta's Graph API intercepts the DM and fires a payload to our secure API endpoints." },
  { number: '03', title: 'Cognitive Review', desc: 'The Backend route processes raw text and feeds it to the Gemini AI models.' },
  { number: '04', title: 'Lead Qualification', desc: 'AI scores Intent, Booking Probability, and Urgency, and registers details in the CRM.' },
  { number: '05', title: 'Auto Dispatch', desc: "The response is sent back instantly via Meta's Send API, securing client bookings." }
];

export default function PricingPage() {
  return (
    <div className="space-y-16">
      
      {/* 1. PRICING SECTION */}
      <div className="space-y-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
            § COMMAND CODES & TIERS
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
            REVENUE <span className="text-primary italic font-light">PLANS</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mt-3">
            Scale your operations. Choose the license level that matches your client volume and AI generation needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`border p-6 bg-card flex flex-col justify-between relative transition-all ${
                tier.popular 
                  ? 'border-primary shadow-lg shadow-primary/5' 
                  : 'border-border'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-4 bg-primary text-primary-foreground font-mono text-[9px] font-black uppercase tracking-widest px-2 py-0.5">
                  POPULAR OPTIONS
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{tier.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-3xl font-black text-foreground">{tier.price}</span>
                    <span className="text-[10px] text-muted-foreground">/{tier.period}</span>
                  </div>
                </div>

                <p className="text-[11px] text-stone-400 leading-relaxed font-sans">{tier.desc}</p>
                
                <ul className="space-y-2 pt-3 border-t border-border/40 text-[10px] font-mono text-muted-foreground">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-primary shrink-0">+</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => alert('Upgrading systems... feature coming soon!')}
                className={`w-full font-mono text-[10px] font-bold uppercase tracking-widest py-3 mt-6 border transition-all cursor-pointer ${
                  tier.popular
                    ? 'bg-primary text-primary-foreground border-transparent hover:opacity-90'
                    : 'bg-transparent text-foreground border-border hover:bg-muted'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. ARCHITECTURE DIAGRAMS SECTION */}
      <div className="border-t border-border pt-12 space-y-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
            § SYSTEM FLOWSHEETS & LOGIC
          </span>
          <h2 className="text-3xl font-black tracking-tight uppercase">
            AUTOMATION <span className="text-primary italic font-light">ARCHITECTURE</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mt-2">
            Outlining our cognitive response pipeline. See how incoming webhooks trigger qualify protocols and route leads.
          </p>
        </div>

        {/* Process Strip (Reference: Five Acts Style) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {flowSteps.map((step) => (
            <div key={step.number} className="border border-border p-5 bg-card hover:border-primary/60 transition-all space-y-2 relative">
              <span className="font-mono text-2xl font-black text-primary/35 block">{step.number}</span>
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground">{step.title}</h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed font-sans">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* SVG Automation flows (Founder upgrade requirement) */}
        <div className="border border-border bg-card p-6 relative overflow-x-auto">
          <div className="absolute top-0 right-0 w-24 h-[1px] bg-primary/40" />
          
          <div className="text-xs font-mono text-primary uppercase flex items-center gap-1.5 mb-6">
            <Server className="w-4 h-4" />
            § ACTIVE CONVERSATIONAL DATA PIPELINE (SVG INTERACTION MAP)
          </div>

          <div className="min-w-[800px] flex justify-center py-6 bg-secondary/25 border border-border/40">
            <svg width="760" height="200" viewBox="0 0 760 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="font-mono text-[9px] uppercase tracking-wider">
              {/* Nodes styling & definitions */}
              <defs>
                <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ca8a04" />
                  <stop offset="100%" stopColor="#eab308" />
                </linearGradient>
              </defs>

              {/* Node 1: Social Input */}
              <rect x="10" y="60" width="100" height="60" rx="0" fill="#1A1A1A" stroke="#EAB308" strokeWidth="1" />
              <text x="60" y="85" fill="#FAFAF9" textAnchor="middle" fontWeight="bold">Customer</text>
              <text x="60" y="100" fill="#A8A29E" textAnchor="middle" fontSize="8">DM Sent</text>

              {/* Connector 1 */}
              <path d="M 110 90 L 150 90" stroke="#444" strokeWidth="1.5" markerEnd="url(#arrow)" />
              
              {/* Node 2: Meta Webhook */}
              <rect x="150" y="60" width="100" height="60" rx="0" fill="#1A1A1A" stroke="#262626" strokeWidth="1" />
              <text x="200" y="85" fill="#FAFAF9" textAnchor="middle" fontWeight="bold">Meta API</text>
              <text x="200" y="100" fill="#A8A29E" textAnchor="middle" fontSize="8">Webhook Hub</text>

              {/* Connector 2 */}
              <path d="M 250 90 L 290 90" stroke="#EAB308" strokeWidth="1.5" strokeDasharray="3,3" />

              {/* Node 3: AI Growth Engine */}
              <rect x="290" y="40" width="120" height="100" rx="0" fill="#1A1A1A" stroke="#EAB308" strokeWidth="2" />
              <text x="350" y="70" fill="#EAB308" textAnchor="middle" fontWeight="bold" fontSize="10">GrowthPilot AI</text>
              <text x="350" y="85" fill="#FAFAF9" textAnchor="middle" fontSize="8">Gemini Model Core</text>
              <text x="350" y="100" fill="#10B981" textAnchor="middle" fontSize="8">CRM Qualifier</text>
              <text x="350" y="115" fill="#6366F1" textAnchor="middle" fontSize="8">Response Builder</text>

              {/* Connector 3 Upwards */}
              <path d="M 410 90 L 450 90" stroke="#444" strokeWidth="1.5" />

              {/* Node 4: Meta Send Message API */}
              <rect x="450" y="60" width="110" height="60" rx="0" fill="#1A1A1A" stroke="#262626" strokeWidth="1" />
              <text x="505" y="85" fill="#FAFAF9" textAnchor="middle" fontWeight="bold">Send Engine</text>
              <text x="505" y="100" fill="#A8A29E" textAnchor="middle" fontSize="8">Meta Outbound</text>

              {/* Connector 4 */}
              <path d="M 560 90 L 600 90" stroke="#EAB308" strokeWidth="1.5" />

              {/* Node 5: Customer Delivery */}
              <rect x="600" y="60" width="100" height="60" rx="0" fill="#1A1A1A" stroke="#EAB308" strokeWidth="1" />
              <text x="650" y="85" fill="#FAFAF9" textAnchor="middle" fontWeight="bold">Customer</text>
              <text x="650" y="100" fill="#10B981" textAnchor="middle" fontSize="8" fontWeight="bold">Resolved</text>

              {/* Arrow Marker */}
              <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 2 L 10 5 L 0 8 z" fill="#EAB308" />
              </marker>
            </svg>
          </div>
        </div>

      </div>

    </div>
  );
}
