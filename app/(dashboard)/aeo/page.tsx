// app/(dashboard)/aeo/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Brain, RotateCw, AlertTriangle, ShieldCheck, Quote, BookOpen, Terminal } from 'lucide-react';
import { AeoReport } from '@/types';

export default function AeoPage() {
  const [report, setReport] = useState<AeoReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSchema, setSelectedSchema] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch('/api/aeo/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ websiteId: 'web-5555-6666-7777-8888' })
        });
        const data = await response.json();
        if (data.report) {
          setReport(data.report);
          if (data.report.schema_recommendations?.length > 0) {
            setSelectedSchema(data.report.schema_recommendations[0].type);
          }
        }
      } catch (err) {
        console.error('Error loading initial AEO report:', err);
      }
    }
    loadData();
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/aeo/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ websiteId: 'web-5555-6666-7777-8888' }),
      });
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to analyze AEO');
      }
      setReport(data.report);
      if (data.report.schema_recommendations?.length > 0) {
        setSelectedSchema(data.report.schema_recommendations[0].type);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during AEO audit.');
    } finally {
      setLoading(false);
    }
  };

  const getJSONLDSchemaCode = (type: string) => {
    if (type === 'FAQPage') {
      return JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": report?.faq_database?.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }, null, 2);
    }
    if (type === 'TouristAttraction') {
      return JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        "name": "Tadoba Pench Jungle Safari Tour",
        "description": "Premium tiger tracking and open-gypsy safaris in central India reserve.",
        "location": {
          "@type": "Place",
          "name": "Tadoba Andhari Tiger Reserve, Maharashtra"
        }
      }, null, 2);
    }
    // LocalBusiness
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Tadoba Pench Safari",
      "image": "https://www.tadobapenchsafari.com/logo.png",
      "telephone": "+91-9999-888-777",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Nagpur/Tadoba",
        "addressRegion": "Maharashtra",
        "addressCountry": "IN"
      }
    }, null, 2);
  };

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary block mb-2">
            § MODULE 04 · ANSWER ENGINE INDEX
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
            AEO <span className="text-primary italic font-light">DOMINATION</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mt-3">
            Optimize business exposure across LLM search engines. Craft structures for featured voice quotes, direct citing, and structured schema graphs.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="self-start sm:self-center border border-primary hover:bg-primary/10 text-primary font-mono text-xs font-bold uppercase tracking-wider py-3 px-5 flex items-center gap-2 cursor-pointer transition-all active:translate-y-[1px]"
        >
          <RotateCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'COMPILING SCHEMAS...' : 'COMPILE AEO MAP'}
        </button>
      </div>

      {error && (
        <div className="p-4 border border-destructive/30 bg-destructive/10 text-destructive text-xs font-mono">
          [!] ERROR: {error}
        </div>
      )}

      {report ? (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Top metrics row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* AEO score */}
            <div className="border border-border p-5 bg-card">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 01 · AEO SCORE</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-indigo-400">{report.aeo_score}</span>
                <span className="text-xs text-muted-foreground">/ 100</span>
              </div>
              <span className="text-[10px] font-mono text-stone-500 block mt-2">LLM INDEX RECEPTIVITY</span>
            </div>

            {/* AI Search Visibility */}
            <div className="border border-border p-5 bg-card">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 02 · AI SEARCH VISIBILITY</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-emerald-400">{report.ai_search_visibility_score}%</span>
              </div>
              <span className="text-[10px] font-mono text-stone-500 block mt-2">AI CITATION FREQUENCY</span>
            </div>

            {/* Answer Snippets Count */}
            <div className="border border-border p-5 bg-card">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 03 · CITATION SNIPPETS</span>
              <span className="text-4xl font-black">{report.answer_snippets?.length || 0}</span>
              <span className="text-[10px] font-mono text-stone-500 block mt-2">DIRECT AI REPLIES SEEDED</span>
            </div>

            {/* AI Readiness status */}
            <div className="border border-border p-5 bg-card">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block mb-1">§ 04 · CITATION INDEX</span>
              <div className="text-xl font-bold uppercase tracking-wider flex items-center gap-1.5 mt-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400 animate-pulse" />
                INDEX READY
              </div>
              <span className="text-[10px] font-mono text-stone-500 block mt-1">FAQ + SCHEMA LINKED</span>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left side: Answer snippets and FAQs */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Direct citation snippets */}
              <div className="border border-border p-6 bg-card space-y-4">
                <div className="text-xs font-mono text-primary uppercase flex items-center gap-1.5">
                  <Quote className="w-4 h-4 text-primary" />
                  § 05 · DIRECT CITATION SNIPPETS (LLM FEED)
                </div>
                <div className="space-y-4">
                  {report.answer_snippets?.map((snip, i) => (
                    <div key={i} className="p-4 border-l-2 border-primary bg-secondary italic text-sm text-stone-300">
                      "{snip}"
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ database */}
              <div className="border border-border p-6 bg-card space-y-4">
                <div className="text-xs font-mono text-primary uppercase flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-primary" />
                  § 06 · FAQ MATRIX FOR CONVERSATIONAL ENGINE
                </div>
                <div className="space-y-4">
                  {report.faq_database?.map((faq, i) => (
                    <div key={i} className="p-4 border border-border bg-secondary/40 space-y-2">
                      <h4 className="text-xs font-bold text-foreground">Q: {faq.question}</h4>
                      <p className="text-xs leading-relaxed text-muted-foreground">A: {faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right side: Schemas & JSON-LD preview */}
            <div className="space-y-6">
              
              {/* Schema Recommendations */}
              <div className="border border-border p-6 bg-card space-y-4">
                <div className="text-xs font-mono text-primary uppercase">§ 07 · GRAPH SCHEMA RECOMMENDATIONS</div>
                <div className="space-y-2">
                  {report.schema_recommendations?.map((schema, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSchema(schema.type)}
                      className={`w-full text-left p-3.5 border font-mono text-xs flex justify-between items-center transition-all cursor-pointer ${
                        selectedSchema === schema.type
                          ? 'border-primary bg-primary/10 text-foreground'
                          : 'border-border bg-secondary text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <div>
                        <span className="block font-bold text-foreground">{schema.type}</span>
                        <span className="text-[10px] text-muted-foreground">{schema.purpose}</span>
                      </div>
                      <span className="text-[10px] font-mono uppercase bg-stone-900 border border-stone-850 px-1.5 py-0.5 text-stone-400">
                        {schema.difficulty}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* JSON-LD live preview */}
              {selectedSchema && (
                <div className="border border-border p-6 bg-card space-y-4 font-mono text-xs">
                  <div className="flex justify-between items-center text-primary">
                    <span>§ 08 · SCHEMA PREVIEW</span>
                    <span className="text-[9px] uppercase border border-primary/30 px-1">{selectedSchema}</span>
                  </div>
                  <div className="relative">
                    <Terminal className="absolute right-3 top-3 w-4 h-4 text-stone-600" />
                    <pre className="p-4 bg-[#050505] border border-border text-[11px] text-indigo-400 overflow-x-auto max-h-80 select-all font-mono">
                      <code>{getJSONLDSchemaCode(selectedSchema)}</code>
                    </pre>
                  </div>
                  <span className="text-[10px] text-muted-foreground block">
                    Copy and paste this structured data into the headers of your page files to secure featured snippets on Google and AI citations.
                  </span>
                </div>
              )}

            </div>

          </div>

        </div>
      ) : (
        <div className="border border-border p-12 text-center bg-card">
          <Brain className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-mono text-muted-foreground">No Answer Engine audit map compiled for this website.</p>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-4 bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider py-3 px-6 hover:opacity-90 active:translate-y-[1px] cursor-pointer"
          >
            {loading ? 'COMPILING SCHEMA...' : 'COMPILE AEO DATA'}
          </button>
        </div>
      )}

    </div>
  );
}
