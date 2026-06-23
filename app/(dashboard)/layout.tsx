// app/(dashboard)/layout.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { 
  LayoutDashboard, Globe, Search, Brain, Calendar, Clock, 
  MessageSquare, Users, BarChart3, Tag, Menu, X, Sun, Moon, LogOut 
} from 'lucide-react';
import { logoutAction } from '../(auth)/actions';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/website-analysis', label: 'Website Analysis', icon: Globe },
  { href: '/seo', label: 'SEO Analyzer', icon: Search },
  { href: '/aeo', label: 'AEO Analyzer', icon: Brain },
  { href: '/content', label: 'Content Generator', icon: Calendar },
  { href: '/scheduler', label: 'Scheduler', icon: Clock },
  { href: '/inquiries', label: 'Inquiry Automation', icon: MessageSquare },
  { href: '/crm', label: 'CRM Leads', icon: Users },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/pricing', label: 'Pricing Plans', icon: Tag },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    await logoutAction();
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      
      {/* 1. STICKY TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            
            {/* Mobile Hamburger toggle */}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 border border-border hover:bg-muted"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* LOGO SWAP - Dynamic Logo depending on theme */}
            <Link href="/dashboard" className="flex items-center gap-2 font-black tracking-tighter text-lg select-none">
              {mounted && theme === 'dark' ? (
                // Dark mode logo
                <>
                  <span className="w-2.5 h-2.5 bg-amber-400 rotate-45 animate-pulse" />
                  <span className="text-[#FAFAF9]">GROWTH<span className="text-amber-400 italic font-light">PILOT</span></span>
                  <span className="text-[10px] font-mono tracking-widest text-[#A8A29E] bg-stone-900 border border-stone-800 px-1 ml-2">OS v2</span>
                </>
              ) : (
                // Light mode logo
                <>
                  <span className="w-2.5 h-2.5 bg-stone-900 rotate-45" />
                  <span className="text-stone-900">GROWTH<span className="text-stone-700 italic font-light">PILOT</span></span>
                  <span className="text-[10px] font-mono tracking-widest text-[#78716C] bg-stone-100 border border-stone-200 px-1 ml-2">OS v2</span>
                </>
              )}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Active Tenant Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 border border-border bg-card text-xs font-mono tracking-wider uppercase text-muted-foreground">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              MISSION CONTROL: TADOBA PENCH
            </div>

            {/* LIGHT/DARK TOGGLE (Logo-swap pattern style) */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 border border-border bg-card hover:bg-muted text-muted-foreground transition-all cursor-pointer rounded-none"
              title="Toggle aesthetic system"
            >
              {mounted && theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* LOGOUT BUTTON */}
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 p-2 sm:px-3 border border-red-500/20 hover:bg-red-500/10 text-red-500 text-xs font-mono cursor-pointer rounded-none"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">OFFLINE</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 relative">
        
        {/* 2. SIDEBAR - DESKTOP */}
        <aside className="hidden md:flex flex-col w-64 border-r border-border bg-background shrink-0">
          <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
            <div className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase px-3 mb-4">
              § MAIN COMMANDS
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-3 font-mono text-xs uppercase tracking-wider transition-all border ${
                    isActive
                      ? 'border-primary/40 bg-accent/10 text-primary font-bold'
                      : 'border-transparent text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* 3. SIDEBAR - MOBILE DRAWER */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
            
            {/* Panel */}
            <aside className="relative flex flex-col w-64 max-w-xs bg-background h-full border-r border-border p-4 animate-in slide-in-from-left duration-200">
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">COMMAND DIRECTORY</span>
                <button onClick={() => setSidebarOpen(false)} className="p-1 border border-border hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex-1 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3 font-mono text-xs uppercase tracking-wider transition-all border ${
                        isActive
                          ? 'border-primary/40 bg-accent/10 text-primary font-bold'
                          : 'border-transparent text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </aside>
          </div>
        )}

        {/* 4. MAIN SCREEN CONTAINER */}
        <main className="flex-1 min-w-0 bg-background overflow-x-hidden p-6 sm:p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
