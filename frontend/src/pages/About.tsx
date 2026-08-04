import React, { useState, useEffect } from 'react';
import { paperService } from '../services/paperService';
import { AboutInfo } from '../types';
import { Info, Code2, Server, Cpu, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const [aboutInfo, setAboutInfo] = useState<AboutInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    paperService
      .getAbout()
      .then((data) => setAboutInfo(data))
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  const stack = [
    { name: 'FastAPI', category: 'Backend Engine', desc: 'High-performance Python REST API with Pydantic validation' },
    { name: 'React 18', category: 'Frontend Framework', desc: 'Component-based single page web application' },
    { name: 'TypeScript', category: 'Type Safety', desc: 'Strict static typing across all UI models & services' },
    { name: 'Tailwind CSS', category: 'Styling System', desc: 'Modern responsive glassmorphic UI design system' },
    { name: 'Axios', category: 'HTTP Client', desc: 'REST API client with base URL interceptors & error handling' },
    { name: 'Pytest', category: 'Test Automation', desc: 'Comprehensive unit & integration backend test suite' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <Info className="w-7 h-7 text-indigo-400" /> About Enterprise AI Research Assistant
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          A flagship multi-agent AI engineering project designed for batch PDF analysis, literature reviews, and cross-paper search.
        </p>
      </div>

      {/* Live Backend About Metadata Card */}
      <div className="glass-card p-6 border-indigo-500/30">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Server className="w-4 h-4 text-indigo-400" /> Live Backend Info (`GET /about`)
        </h2>
        {isLoading ? (
          <div className="py-4 text-slate-400 text-sm">Fetching backend details...</div>
        ) : aboutInfo ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
              <p className="text-xs text-slate-400">Application Name</p>
              <p className="text-sm font-bold text-white mt-1">{aboutInfo.name}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
              <p className="text-xs text-slate-400">Current Version</p>
              <p className="text-sm font-bold text-indigo-400 mt-1">v{aboutInfo.version}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
              <p className="text-xs text-slate-400">System Description</p>
              <p className="text-xs text-slate-300 mt-1 line-clamp-2">{aboutInfo.description}</p>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
            Backend API offline or unreachable. Start backend server at `http://localhost:8000`.
          </div>
        )}
      </div>

      {/* Tech Stack Grid */}
      <div className="glass-card p-6">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-indigo-400" /> Technology Stack & Architecture
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {stack.map((item) => (
            <div key={item.name} className="p-4 rounded-xl bg-slate-950/60 border border-slate-850 space-y-1">
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {item.category}
              </span>
              <h3 className="text-base font-bold text-white pt-1">{item.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Project Vision & Developer Card */}
      <div className="glass-card p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-indigo-400" /> Product Philosophy
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Unlike standard single-PDF chatbots, this Enterprise AI Assistant is built as a complete software product from Version 1 up. Each version adds concrete production value—from FastAPI foundation to React interface, PDF parsing, Qdrant vector databases, and multi-agent AI verification.
          </p>
          <ul className="space-y-1.5 text-xs text-slate-400">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Enterprise modular architecture</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> REST protocol frontend-backend separation</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Multi-agent AI roadmap (V14 – V18)</li>
          </ul>
        </div>

        <div className="space-y-4 p-4 rounded-xl bg-slate-950/60 border border-slate-850 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Repository Links</h3>
            <p className="text-xs text-slate-400 mt-1">Open source codebase & documentation</p>
          </div>
          <div className="space-y-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              <span className="flex items-center gap-2"><Github className="w-4 h-4" /> GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
            <a
              href="http://127.0.0.1:8000/docs"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
            >
              <span className="flex items-center gap-2"><Server className="w-4 h-4 text-indigo-400" /> FastAPI Swagger Docs</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
