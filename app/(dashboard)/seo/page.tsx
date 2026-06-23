// app/(dashboard)/seo/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Search, RotateCw, AlertCircle, FileText, CheckCircle2, TrendingUp } from 'lucide-react';
import { SeoReport } from '@/types';

export default function SeoPage() {
  const [report, setReport] = useState<SeoReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load existing report on mount
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/website/analyze', { method: 'GET' }); // Or get from default
        // We will fetch from a mock endpoint or load the preseeded memory report
        // Since we preseeded in-memory store, we can call our API or query directly
        const response = await fetch('/api/seo/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ websiteId: 'web-5555-6666-7777-8888' }) // Default website
        });
        const data = await response.json();
        if (data.report) {
          setReport(data.report);
        }
      } catch (err) {
        console.error('Error loading initial SEO report:', err);
      }
    }
    loadData();
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/seo/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ websiteId: 'web-5555-6666-7777-8888' }),
      });
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to analyze SEO');
      }
      setReport(data.report);
    } catch (err: any) {
      setError(err.message || 'An error occurred during SEO generation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
            § MODULE 03 · ORGANIC SEARCH INDEX
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
            SEO <span className="text-primary italic font-light">ANALYZER</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mt-3">
            Optimize organic authority. Identify keyword clusters, crawl bottlenecks, and content drafts mapped directly to monthly search volumes.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="self-start sm:self-center border border-primary hover:bg-primary/10 text-primary font-mono text-xs font-bold uppercase tracking-wider py-3 px-5 flex items-center gap-2 cursor-pointer transition-all active:translate-y-[1px]"
        >
          <RotateCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'RUNNING AUDIT...' : 'TRIGGER RE-AUDIT'}
        </button>
      </div>

      {error && (
        <div className="p-4 border border-destructive/30 bg-destructive/10 text-destructive text-xs font-mono">
          [!] ERROR: {error}
        </div>
      )}

      {report ? (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* KPI Dashboard Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* SEO Score */}
            <div className="border border-border p-5 bg-card relative">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 01 · SEO SCORE</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-primary">{report.seo_score}</span>
                <span className="text-xs text-muted-foreground">/ 100</span>
              </div>
              <div className="text-[10px] font-mono text-emerald-500 uppercase mt-2">
                {report.seo_score >= 80 ? 'EXCELLENT' : report.seo_score >= 60 ? 'GROWING' : 'NEEDS FOCUS'}
              </div>
            </div>

            {/* Keyword Count */}
            <div className="border border-border p-5 bg-card">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 02 · TARGET KEYWORDS</span>
              <span className="text-4xl font-black">{report.keywords?.length || 0}</span>
              <div className="text-[10px] font-mono text-muted-foreground uppercase mt-2">ISOLATED PHRASES</div>
            </div>

            {/* Traffic Opportunity */}
            <div className="border border-border p-5 bg-card">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 03 · MONTHLY TRAFFIC OPPS</span>
              <span className="text-4xl font-black text-emerald-500">
                +{report.keywords?.reduce((acc, curr) => acc + (curr.trafficOpportunity || 0), 0) || 0}
              </span>
              <div className="text-[10px] font-mono text-muted-foreground uppercase mt-2">PROJECTED VISITORS</div>
            </div>

            {/* Ranking Opportunity */}
            <div className="border border-border p-5 bg-card">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 04 · REVENUE IMPACT</span>
              <div className="text-xl font-bold uppercase tracking-wider flex items-center gap-1.5 mt-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                HIGH GAP
              </div>
              <div className="text-[10px] font-mono text-muted-foreground uppercase mt-1">DIRECT LEADS AT RISK</div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Meta tags suggestions */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="border border-border p-6 bg-card space-y-4">
                <div className="text-xs font-mono text-primary uppercase">§ 05 · META TAG RE-ARCHITECTING</div>
                
                <div className="space-y-4">
                  {report.meta_title_suggestions?.map((title, i) => (
                    <div key={i} className="p-4 bg-secondary border border-border">
                      <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">META TITLE SUGGESTION {i+1}</span>
                      <p className="text-sm font-bold text-foreground">{title}</p>
                      <span className="text-[10px] font-mono text-stone-500 mt-1 block">Length: {title.length} chars</span>
                    </div>
                  ))}
                  
                  {report.meta_description_suggestions?.map((desc, i) => (
                    <div key={i} className="p-4 bg-secondary border border-border">
                      <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">META DESCRIPTION SUGGESTION {i+1}</span>
                      <p className="text-xs leading-relaxed text-muted-foreground">{desc}</p>
                      <span className="text-[10px] font-mono text-stone-500 mt-1 block">Length: {desc.length} chars</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Keywords optimization table */}
              <div className="border border-border p-6 bg-card space-y-4">
                <div className="text-xs font-mono text-primary uppercase">§ 06 · HIGH-VOLUME KEYWORD CAPTURE</div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground">
                        <th className="py-2.5">KEYWORD</th>
                        <th className="py-2.5 text-right">SEARCH VOL</th>
                        <th className="py-2.5 text-right">TRAFFIC GAIN</th>
                        <th className="py-2.5 text-right">OPPORTUNITY</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {report.keywords?.map((kw, i) => (
                        <tr key={i} className="hover:bg-muted/50">
                          <td className="py-3 font-sans font-medium text-foreground">{kw.keyword}</td>
                          <td className="py-3 text-right">{kw.volume}</td>
                          <td className="py-3 text-right text-emerald-500">+{kw.trafficOpportunity}</td>
                          <td className="py-3 text-right">
                            <span className={`inline-block px-1.5 py-0.5 text-[10px] border ${
                              kw.rankingOpportunity === 'High' 
                                ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-400' 
                                : 'border-amber-500/30 bg-amber-950/20 text-amber-400'
                            }`}>
                              {kw.rankingOpportunity}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Side column: blog ideas and competitor gaps */}
            <div className="space-y-6">
              
              {/* Blog Opportunities */}
              <div className="border border-border p-6 bg-card space-y-4">
                <div className="text-xs font-mono text-primary uppercase">§ 07 · REVENUE-DRIVING BLOG CAMPAIGNS</div>
                <div className="space-y-4">
                  {report.blog_opportunities?.map((idea, i) => (
                    <div key={i} className="p-4 border border-border bg-secondary space-y-2">
                      <div className="flex justify-between items-start">
                        <FileText className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-[9px] font-mono border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 px-1">
                          REVENUE: {idea.revenueImpact}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold leading-tight">{idea.title}</h4>
                      <p className="text-[10px] font-mono text-muted-foreground">Target Key: "{idea.targetKeyword}"</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Competitor gaps */}
              <div className="border border-border p-6 bg-card space-y-4">
                <div className="text-xs font-mono text-red-500 uppercase">§ 08 · COMPETITOR KEYWORD GAP</div>
                <div className="space-y-3 font-mono text-xs">
                  {report.competitor_keywords?.map((comp, i) => (
                    <div key={i} className="border-b border-border/40 pb-3 last:border-0 last:pb-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-sans font-bold text-foreground text-xs">{comp.keyword}</span>
                        <span className="text-[9px] text-red-400 border border-red-500/20 px-1">{comp.gapLevel}</span>
                      </div>
                      <span className="text-[10px] text-muted-foreground">Competitor: {comp.competitor}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      ) : (
        <div className="border border-border p-12 text-center bg-card">
          <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-mono text-muted-foreground">No SEO audit report compiled for this website.</p>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-4 bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-3 px-6 hover:opacity-90 active:translate-y-[1px] cursor-pointer"
          >
            {loading ? 'GENERATING REPORT...' : 'COMPILE SEO ANALYSIS'}
          </button>
        </div>
      )}

    </div>
  );
}
