import React from 'react';
import {
  Bot,
  Database,
  Layers,
  Settings,
  FileText,
  Cpu,
  Zap,
  MessageSquare,
  ShieldAlert,
  Terminal,
  Activity,
  CheckCircle2,
} from 'lucide-react';

export default function Home() {
  const steps = [
    {
      name: 'Database Foundation',
      icon: Database,
      desc: 'PostgreSQL with pgvector vector extension',
    },
    { name: 'Knowledge Management', icon: FileText, desc: 'Multi-versioned document storage' },
    {
      name: 'AI & Retrieval Engine',
      icon: Cpu,
      desc: 'Semantic search with confidence thresholds',
    },
    {
      name: 'Chat Widget Integration',
      icon: MessageSquare,
      desc: 'Responsive user-facing chat client',
    },
    { name: 'Performance Optimization', icon: Zap, desc: 'Response caching and FAQ bypass layers' },
    { name: 'Admin Control Portal', icon: Settings, desc: 'Configuration and RAG debug console' },
  ];

  return (
    <div className="space-y-12 py-6">
      {/* Header */}
      <header className="flex items-center justify-between pb-6 border-b border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-600 glow-primary">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Business AI Assistant
            </h1>
            <p className="text-xs text-slate-500">Platform Control Center</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
          <Activity className="h-3.5 w-3.5 animate-pulse" />
          <span>Sprint 1 Bootstrap Active</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="glass-card rounded-2xl p-8 lg:p-12 relative overflow-hidden">
        <div className="absolute right-0 top-0 -mr-20 -mt-20 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="max-w-2xl space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-400 border border-violet-500/20">
            System Status: Initialized
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Bootstrap Foundation Established
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            The monorepo structure has been successfully provisioned. With shared typings,
            utilities, and configuration layers linked, the platform is ready for modular service
            integration.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 rounded-lg bg-slate-900/80 px-4 py-2 text-sm text-slate-300 border border-slate-800">
              <Terminal className="h-4.5 w-4.5 text-violet-400" />
              <span>apps/api (NestJS)</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-slate-900/80 px-4 py-2 text-sm text-slate-300 border border-slate-800">
              <Layers className="h-4.5 w-4.5 text-indigo-400" />
              <span>apps/web (Next.js)</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-slate-900/80 px-4 py-2 text-sm text-slate-300 border border-slate-800">
              <ShieldAlert className="h-4.5 w-4.5 text-emerald-400" />
              <span>packages/shared</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="space-y-6">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-white">Platform Modules</h3>
          <p className="text-sm text-slate-500">
            Core architectural blocks configured for development
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-xl border border-slate-800/60 bg-slate-900/30 p-6 transition-all hover:border-slate-700/60 hover:bg-slate-900/50 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-slate-300 group-hover:bg-violet-600/10 group-hover:text-violet-400 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {step.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">{step.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Build Order Checklist */}
      <section className="glass-panel rounded-xl p-6 border border-slate-800/50 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-violet-400" />
            <span>Development Checklist Status</span>
          </h3>
          <span className="text-xs text-slate-500">Sprint 1 completed</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="flex items-center gap-3 rounded-lg bg-slate-950/60 p-3.5 border border-slate-800/40">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-300">npm workspaces configured</span>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-950/60 p-3.5 border border-slate-800/40">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-300">Shared libs scaffolded</span>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-950/60 p-3.5 border border-slate-800/40">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-300">NestJS api setup</span>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-slate-950/60 p-3.5 border border-slate-800/40">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-300">Next.js App router setup</span>
          </div>
        </div>
      </section>
    </div>
  );
}
