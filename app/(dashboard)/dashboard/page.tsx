// app/(dashboard)/dashboard/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, ArrowUpRight, ShieldCheck, AlertTriangle, Users, 
  DollarSign, BarChart3, Globe, Award, Sparkles, Zap, Flame, Target 
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function DashboardPage() {
  const [animatedScore, setAnimatedScore] = useState(0);

  // Score count up animation on load
  useEffect(() => {
    let current = 0;
    const target = 73;
    const duration = 1000; // 1s
    const stepTime = Math.abs(Math.floor(duration / target));
    const timer = setInterval(() => {
      current += 1;
      setAnimatedScore(current);
      if (current >= target) {
        clearInterval(timer);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, []);

  // Static/Calculated metrics for Tadoba Pench Safari
  const currentMonthlyTraffic = 4200;
  const targetMonthlyTraffic = 7500;
  const currentConversionRate = 1.8; // 1.8%
  const targetConversionRate = 3.2; // 3.2%
  const avgBookingValue = 24500; // ₹24,500 average package price

  // Calculations
  const currentMonthlyRevenue = Math.round((currentMonthlyTraffic * (currentConversionRate / 100)) * avgBookingValue);
  const targetMonthlyRevenue = Math.round((targetMonthlyTraffic * (targetConversionRate / 100)) * avgBookingValue);
  const projectedRevenueGain = targetMonthlyRevenue - currentMonthlyRevenue;

  const funnelSteps = [
    { name: 'Homepage Visit', count: 4200, drop: '0%' },
    { name: 'Package Listings', count: 1800, drop: '57%' },
    { name: 'Booking Permits', count: 320, drop: '82%' },
    { name: 'Confirmation Gate', count: 92, drop: '71%' },
    { name: 'Completed Payment', count: 75, drop: '18%' }
  ];

  const conversionOpportunities = [
    { title: 'Missing Booking Permits Button in Header', type: 'CTA Gap', traffic: 'N/A', leads: '+14% / mo', revenue: '₹1,47,000', impact: 'High' },
    { title: 'Add Trustpilot Review Widget on Turia Lodge Package Page', type: 'Social Proof', traffic: 'N/A', leads: '+8% / mo', revenue: '₹98,000', impact: 'Medium' },
    { title: 'Optimizing "Best time to visit Pench" FAQ Schema', type: 'AEO Gap', traffic: '+850 visitors', leads: '+6% / mo', revenue: '₹49,000', impact: 'High' }
  ];

  const competitors = [
    { name: 'Tadoba National Park Booking Org', keywordOverlap: '78%', strengths: 'Government domain trust', weaknesses: 'Slow mobile responsiveness, poor mobile permit forms' },
    { name: 'Wild Tiger Safari Lodges', keywordOverlap: '62%', strengths: 'High social media following', weaknesses: 'No FAQ schemas, missing AEO search optimization' }
  ];

  // Graph history data
  const revenueHistory = [
    { name: 'Wk 1', Current: currentMonthlyRevenue / 4, Projected: targetMonthlyRevenue / 4 },
    { name: 'Wk 2', Current: (currentMonthlyRevenue / 4) * 1.1, Projected: (targetMonthlyRevenue / 4) * 1.05 },
    { name: 'Wk 3', Current: (currentMonthlyRevenue / 4) * 0.95, Projected: (targetMonthlyRevenue / 4) * 1.1 },
    { name: 'Wk 4', Current: (currentMonthlyRevenue / 4) * 1.05, Projected: (targetMonthlyRevenue / 4) * 1.15 }
  ];

  return (
    <div className="space-y-10">
      
      {/* 1. HERO HERO/HEADER BAND */}
      <div className="border border-border bg-card p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-48 h-[1px] bg-primary animate-pulse" />
        <div className="absolute top-0 right-0 w-[1px] h-48 bg-primary" />
        
        <div className="space-y-2 z-10">
          <span className="font-mono text-xs uppercase tracking-widest text-primary block">
            § SYSTEM STATUS · LIVE COMMAND CENTER
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-none">
            YOUR GROWTH. <br/>
            <span className="text-primary italic font-light">AUTOMATED.</span>
          </h1>
          <p className="text-muted-foreground text-xs font-mono uppercase mt-2">
            MISSION CONTROL · TADOBA PENCH SAFARI
          </p>
        </div>

        <div className="border border-primary/20 bg-primary/5 p-4 font-mono text-xs space-y-1 max-w-xs z-10">
          <div className="text-primary font-bold flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 fill-primary" />
            REVENUE GAIN DETECTED
          </div>
          <p className="text-stone-300">
            AEO citations and CTA optimizations represent a potential <span className="text-emerald-450 font-bold">₹{projectedRevenueGain.toLocaleString()}</span> monthly gain.
          </p>
        </div>
      </div>

      {/* 2. DUAL COLUMN CORE ENGINES: Growth Score & Revenue Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* MODULE 1: GROWTH SCORE ENGINE */}
        <div className="border border-border p-6 bg-card flex flex-col justify-between space-y-6">
          <div>
            <span className="font-mono text-[10px] text-muted-foreground uppercase block mb-1">§ MODULE 01 · SYSTEM PERFORMANCE</span>
            <h3 className="text-lg font-black tracking-tight uppercase">GROWTH SCORE ENGINE</h3>
          </div>

          <div className="flex justify-center items-center py-4 relative">
            {/* Round dial display */}
            <div className="relative w-36 h-36 border border-border/80 flex flex-col justify-center items-center bg-secondary/15">
              <span className="text-5xl font-black tracking-tighter text-primary">
                {animatedScore}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground uppercase mt-1">/ 100 Max</span>
            </div>
            
            {/* Status absolute pill */}
            <div className="absolute bottom-2 bg-emerald-950/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono uppercase px-2 py-0.5">
              GROWING STATE
            </div>
          </div>

          {/* Breakdown parameters */}
          <div className="space-y-2.5 font-mono text-[10px] text-muted-foreground">
            <div className="flex justify-between items-center">
              <span>SEO AUDIT CAPACITY</span>
              <span className="text-foreground font-bold">73% (Stable)</span>
            </div>
            <div className="flex justify-between items-center">
              <span>AEO ENGINE CITATION</span>
              <span className="text-foreground font-bold">68% (Increasing)</span>
            </div>
            <div className="flex justify-between items-center">
              <span>SOCIAL CONVERSION REACH</span>
              <span className="text-foreground font-bold">55% (Needs Post)</span>
            </div>
            <div className="flex justify-between items-center">
              <span>LEAD QUALIFICATION INDEX</span>
              <span className="text-foreground font-bold">85% (Optimal)</span>
            </div>
          </div>
        </div>

        {/* MODULE 2: REVENUE FORECAST ENGINE */}
        <div className="lg:col-span-2 border border-border p-6 bg-card space-y-6 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="font-mono text-[10px] text-muted-foreground uppercase block mb-1">§ MODULE 02 · OPPORTUNITY MATRICES</span>
              <h3 className="text-lg font-black tracking-tight uppercase">REVENUE FORECAST ENGINE</h3>
            </div>
            <span className="font-mono text-[10px] border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 px-1.5 py-0.5">
              ESTIMATED ROI: 8.5X
            </span>
          </div>

          {/* Metrics projections */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-border/40 py-4 font-mono text-xs">
            <div>
              <span className="block text-[9px] text-muted-foreground uppercase">Current Revenue</span>
              <span className="text-xl font-bold text-foreground">₹{currentMonthlyRevenue.toLocaleString()}</span>
            </div>
            <div>
              <span className="block text-[9px] text-muted-foreground uppercase">Optimized State</span>
              <span className="text-xl font-bold text-emerald-500">₹{targetMonthlyRevenue.toLocaleString()}</span>
            </div>
            <div>
              <span className="block text-[9px] text-muted-foreground uppercase">Net Monthly Gain</span>
              <span className="text-xl font-bold text-primary">₹{projectedRevenueGain.toLocaleString()}</span>
            </div>
          </div>

          {/* Area Chart of Projections */}
          <div className="h-[140px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" style={{ fontSize: 9, fontFamily: 'var(--font-geist-mono)' }} />
                <Tooltip contentStyle={{ background: 'var(--card)', borderColor: 'var(--border)' }} labelStyle={{ color: 'var(--foreground)' }} />
                <Area type="monotone" dataKey="Current" name="Current" stroke="#A8A29E" fill="rgba(168,162,158,0.1)" />
                <Area type="monotone" dataKey="Projected" name="Optimized" stroke="#EAB308" fill="rgba(234,179,8,0.1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 3. BOOKING FUNNEL ANALYZER */}
      <div className="border border-border p-6 bg-card space-y-6">
        <div>
          <span className="font-mono text-[10px] text-muted-foreground uppercase block mb-1">§ MODULE 03 · DROP-OFF VECTORS</span>
          <h3 className="text-lg font-black tracking-tight uppercase">BOOKING FUNNEL ANALYZER</h3>
        </div>

        {/* Funnel Map */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {funnelSteps.map((step, i) => (
            <div key={i} className="p-4 border border-border bg-secondary/30 relative flex flex-col justify-between">
              <div>
                <span className="block text-[9px] font-mono text-muted-foreground uppercase">STEP 0{i+1}</span>
                <h4 className="text-sm font-bold text-foreground mt-1">{step.name}</h4>
              </div>
              <div className="mt-4 pt-3 border-t border-border/40 flex justify-between items-baseline font-mono">
                <span className="text-xs font-bold text-foreground">{step.count}</span>
                {i > 0 && <span className="text-[10px] text-red-400 font-bold">-{step.drop} DROP</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. CONVERSION OPPORTUNITY ENGINE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Opportunities List */}
        <div className="lg:col-span-2 border border-border p-6 bg-card space-y-4">
          <div>
            <span className="font-mono text-[10px] text-muted-foreground uppercase block mb-1">§ MODULE 04 · HIGH-IMPACT CTAS</span>
            <h3 className="text-lg font-black tracking-tight uppercase">CONVERSION OPPORTUNITIES</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-2">OPPORTUNITY</th>
                  <th className="py-2 text-right">LEADS GAIN</th>
                  <th className="py-2 text-right">EST. REVENUE</th>
                  <th className="py-2 text-right">PRIORITY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {conversionOpportunities.map((opp, i) => (
                  <tr key={i} className="hover:bg-muted/30">
                    <td className="py-3 font-sans font-medium text-foreground">{opp.title}</td>
                    <td className="py-3 text-right text-emerald-500">{opp.leads}</td>
                    <td className="py-3 text-right font-bold">{opp.revenue}</td>
                    <td className="py-3 text-right">
                      <span className={`px-1.5 py-0.5 border text-[9px] uppercase ${
                        opp.impact === 'High' 
                          ? 'border-emerald-500/20 bg-emerald-950/20 text-emerald-400' 
                          : 'border-amber-500/20 bg-amber-950/20 text-amber-400'
                      }`}>
                        {opp.impact}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Competitor Intelligence Engine */}
        <div className="border border-border p-6 bg-card space-y-4 flex flex-col justify-between">
          <div>
            <span className="font-mono text-[10px] text-muted-foreground uppercase block mb-1">§ MODULE 05 · GAP ANALYSIS</span>
            <h3 className="text-lg font-black tracking-tight uppercase">COMPETITOR INTEL</h3>
          </div>

          <div className="space-y-4 font-mono text-xs">
            {competitors.map((comp, i) => (
              <div key={i} className="border-b border-border/40 pb-3 last:border-0 last:pb-0 space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-sans font-bold text-foreground">{comp.name}</span>
                  <span className="text-[10px] border border-red-500/20 text-red-400 bg-red-950/5 px-1">{comp.keywordOverlap} OVERLAP</span>
                </div>
                <div className="text-[10px] text-muted-foreground space-y-0.5">
                  <div><span className="text-emerald-500 font-bold">[Strength]</span> {comp.strengths}</div>
                  <div><span className="text-red-400 font-bold">[Gap]</span> {comp.weaknesses}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
