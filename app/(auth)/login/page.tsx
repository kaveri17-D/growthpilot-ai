// app/(auth)/login/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { loginAction } from '../actions';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const res = await loginAction(formData);
      if (res && res.error) {
        setError(res.error);
        setLoading(false);
      }
    } catch (err: any) {
      setError(err?.message || 'Authentication failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAFAF9] flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans">
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />
      
      {/* Decorative Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-amber-500/30 rounded-full bg-amber-950/20 text-amber-400 text-xs font-mono tracking-widest uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            GrowthPilot AI · Command Center
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-2">
            YOUR GROWTH. <br/>
            <span className="text-amber-400 italic font-light">AUTOMATED.</span>
          </h1>
          <p className="text-[#A8A29E] text-sm font-mono mt-3">
            MISSION CONTROL · LOGIN
          </p>
        </div>

        <div className="bg-[#121212]/90 border border-neutral-800 p-8 rounded-none backdrop-blur-md shadow-2xl relative">
          <div className="absolute top-0 left-0 w-24 h-[1px] bg-amber-400" />
          <div className="absolute top-0 left-0 w-[1px] h-24 bg-amber-400" />

          {error && (
            <div className="mb-6 p-4 bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-mono rounded-none">
              [!] ERROR: {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-mono tracking-wider uppercase mb-2 text-stone-400">
                Business Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  defaultValue="demo@growthpilot.ai"
                  className="w-full bg-[#1A1A1A] border border-neutral-800 focus:border-amber-400 text-stone-100 text-sm font-sans pl-10 pr-4 py-3 rounded-none outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-mono tracking-wider uppercase text-stone-400">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="••••••••"
                  defaultValue="demo12345"
                  className="w-full bg-[#1A1A1A] border border-neutral-800 focus:border-amber-400 text-stone-100 text-sm font-sans pl-10 pr-4 py-3 rounded-none outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-400 text-[#0A0A0A] hover:bg-amber-300 font-mono text-xs font-bold tracking-widest uppercase py-4 px-6 flex items-center justify-center gap-2 transition-all cursor-pointer border border-transparent active:translate-y-[1px]"
            >
              {loading ? (
                <>AUTHENTICATING...</>
              ) : (
                <>
                  INITIALIZE COGNITIVE BRIDGE
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-800" />
            </div>
            <div className="relative flex justify-center text-xs font-mono uppercase">
              <span className="bg-[#121212] px-3 text-stone-500">OR DEMO PRESET</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mb-4">
            <input type="hidden" name="email" value="demo@growthpilot.ai" />
            <input type="hidden" name="password" value="demo12345" />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-transparent hover:bg-stone-900 border border-neutral-800 text-amber-400 font-mono text-xs font-bold tracking-widest uppercase py-3.5 rounded-none transition-all cursor-pointer active:translate-y-[1px]"
            >
              LAUNCH MOCK DEMO (TADOBA PRESET)
            </button>
          </form>

          <div className="mt-8 text-center text-xs font-mono text-stone-500">
            No account yet?{' '}
            <Link href="/register" className="text-amber-400 hover:underline">
              REGISTER WORKSPACE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
