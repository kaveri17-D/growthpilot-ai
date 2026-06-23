// app/(dashboard)/website-analysis/page.tsx
'use client';

import React, { useState } from 'react';
import { Globe, AlertTriangle, ShieldCheck, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import { Website } from '@/types';

export default function WebsiteAnalysisPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    website: Website;
    seoOpportunities: string[];
    aeoOpportunities: string[];
    growthRecommendations: string[];
  } | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/website/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to scan website');
      }
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred during site scans.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
          § MODULE 02 · INTELLIGENCE SCALER
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
          WEBSITE <span className="text-primary italic font-light">INTELLIGENCE</span>
        </h1>
        <p className="text-muted-foreground text-sm max-w-xl mt-3">
          Scrape and dissect core copy structures to train the growth models, extract location maps, and isolate optimization paths.
        </p>
      </div>

      {/* URL Input Form */}
      <div className="border border-border p-6 bg-card relative">
        <div className="absolute top-0 left-0 w-16 h-[1px] bg-primary" />
        <div className="absolute top-0 left-0 w-[1px] h-16 bg-primary" />
        
        <form onSubmit={handleScan} className="space-y-4">
          <div className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2">
            Target Domain Scrape
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="https://www.tadobapenchsafari.com/"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-secondary border border-border focus:border-primary text-foreground text-sm font-sans pl-10 pr-4 py-3 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-3.5 px-6 flex items-center justify-center gap-2 hover:opacity-90 active:translate-y-[1px] cursor-pointer"
            >
              {loading ? 'ANALYZING...' : 'RUN COGNITIVE SCAN'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-4 p-4 border border-destructive/30 bg-destructive/10 text-destructive text-xs font-mono">
            [!] ERROR: {error}
          </div>
        )}
      </div>

      {/* Scan Results Layout */}
      {result && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Business summary */}
            <div className="md:col-span-2 border border-border p-6 bg-card space-y-4">
              <div className="text-xs font-mono tracking-widest text-primary uppercase">§ BUSINESS IDENTITY</div>
              <h2 className="text-2xl font-black tracking-tight">{result.website.url}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {result.website.business_summary}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <span className="block text-[10px] font-mono text-muted-foreground uppercase">TARGET DEMOGRAPHICS</span>
                  <span className="text-sm font-bold">{result.website.target_audience}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-muted-foreground uppercase">GEOGRAPHICAL MAP</span>
                  <span className="text-sm font-bold">{result.website.location}</span>
                </div>
              </div>
            </div>

            {/* Services Detected */}
            <div className="border border-border p-6 bg-card space-y-4">
              <div className="text-xs font-mono tracking-widest text-primary uppercase">§ SERVICES DETECTED</div>
              <ul className="space-y-4">
                {result.website.services.map((svc, i) => (
                  <li key={i} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-foreground">{svc.name}</span>
                      <span className="text-[11px] text-muted-foreground">{svc.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Opportunities Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* SEO Opportunities */}
            <div className="border border-border p-6 bg-card space-y-4">
              <div className="text-xs font-mono tracking-widest text-amber-500 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                SEO OPPS
              </div>
              <ul className="space-y-3 font-mono text-xs text-muted-foreground">
                {result.seoOpportunities.map((opp, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-amber-500 shrink-0">[+]</span>
                    <span>{opp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AEO Opportunities */}
            <div className="border border-border p-6 bg-card space-y-4">
              <div className="text-xs font-mono tracking-widest text-indigo-500 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                AEO CITATIONS
              </div>
              <ul className="space-y-3 font-mono text-xs text-muted-foreground">
                {result.aeoOpportunities.map((opp, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-indigo-500 shrink-0">[+]</span>
                    <span>{opp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Growth Recommendations */}
            <div className="border border-border p-6 bg-card space-y-4">
              <div className="text-xs font-mono tracking-widest text-emerald-500 uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                REVENUE RECOMMENDATIONS
              </div>
              <ul className="space-y-3 font-mono text-xs text-muted-foreground">
                {result.growthRecommendations.map((opp, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-emerald-500 shrink-0">[+]</span>
                    <span>{opp}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
