import React, { useState, useEffect } from 'react';
import { StatCard } from '../components/common/StatCard';
import { PaperCard } from '../components/papers/PaperCard';
import { PaperModal } from '../components/papers/PaperModal';
import { paperService } from '../services/paperService';
import { Paper, PaperCreateInput } from '../types';
import { useHealth } from '../hooks/useHealth';
import { FileText, Server, Cpu, Sparkles, Plus, RefreshCw, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { status, latencyMs, timestamp, checkHealth } = useHealth();
  const [papers, setPapers] = useState<Paper[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);

  const loadPapers = async () => {
    setIsLoading(true);
    try {
      const data = await paperService.getPapers();
      setPapers(data);
    } catch (err) {
      console.error('Failed to load papers:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPapers();
  }, []);

  const handleAddPaper = async (newPaper: PaperCreateInput) => {
    await paperService.createPaper(newPaper);
    await loadPapers();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden glass-card p-8 bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900/60 border-indigo-500/20">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Version 2 — User Interface & REST Integration
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
            Enterprise AI Research Assistant
          </h1>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Welcome, Rahul! Your research environment is online. Upload, search, and analyze your AI research papers seamlessly through our modern FastAPI + React interface.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm gradient-bg text-white shadow-lg shadow-indigo-600/30 hover:scale-105 transition-transform"
            >
              <Plus className="w-4 h-4" /> Add Paper Metadata
            </button>
            <Link
              to="/documents"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-slate-800/80 text-slate-200 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              View Document Library <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 blur-xl pointer-events-none">
          <Sparkles className="w-96 h-96 text-indigo-400" />
        </div>
      </div>

      {/* Overview Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Papers"
          value={papers.length}
          subtitle="Registered in backend memory"
          icon={FileText}
          color="indigo"
        />
        <StatCard
          title="Backend Status"
          value={status === 'online' ? '🟢 Online' : '🔴 Offline'}
          subtitle={latencyMs !== undefined ? `Response latency: ${latencyMs}ms` : 'Connecting to API...'}
          icon={Server}
          color={status === 'online' ? 'emerald' : 'amber'}
        />
        <StatCard
          title="FastAPI Engine"
          value="v1.0"
          subtitle="REST API REST Protocol"
          icon={Cpu}
          color="purple"
        />
        <StatCard
          title="RAG Readiness"
          value="Phase V9 Ready"
          subtitle="Version 2 Foundation Active"
          icon={Sparkles}
          color="amber"
        />
      </div>

      {/* Backend Status Deep-Dive & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Backend Live Monitor Card */}
        <div className="glass-card p-6 lg:col-span-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Server className="w-5 h-5 text-indigo-400" /> Backend Connection
              </h3>
              <button
                onClick={checkHealth}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Ping Server"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1">Real-time status check against FastAPI `/health` endpoint</p>

            <div className="mt-6 space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-850 flex items-center justify-between">
                <span className="text-xs text-slate-400">Endpoint:</span>
                <span className="text-xs font-mono text-indigo-300">GET /health</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-850 flex items-center justify-between">
                <span className="text-xs text-slate-400">Server Health:</span>
                <span className={`text-xs font-bold ${status === 'online' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {status.toUpperCase()}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-850 flex items-center justify-between">
                <span className="text-xs text-slate-400">Last Ping:</span>
                <span className="text-xs text-slate-300">{timestamp ? new Date(timestamp).toLocaleTimeString() : 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
            <p>Swagger UI documentation running at <a href="http://127.0.0.1:8000/docs" target="_blank" rel="noreferrer" className="text-indigo-400 underline">localhost:8000/docs</a></p>
          </div>
        </div>

        {/* Recent Papers Overview */}
        <div className="glass-card p-6 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-400" /> Research Papers Library
                </h3>
                <p className="text-xs text-slate-400">Showing recent papers stored in FastAPI backend memory</p>
              </div>
              <Link to="/documents" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300">
                View All ({papers.length}) →
              </Link>
            </div>

            {isLoading ? (
              <div className="py-12 text-center text-slate-400 text-sm">Loading research papers...</div>
            ) : papers.length === 0 ? (
              <div className="py-12 text-center glass-card border-dashed border-slate-800 p-8 rounded-2xl">
                <FileText className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                <p className="text-slate-300 font-medium text-sm">No research papers found in database.</p>
                <p className="text-slate-500 text-xs mt-1">Click below to add your first research paper metadata record.</p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold gradient-bg text-white shadow-lg"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Paper
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {papers.slice(0, 4).map((paper) => (
                  <PaperCard
                    key={paper.id}
                    paper={paper}
                    onSelect={(p) => setSelectedPaper(p)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Product Version 2 Active</span>
            <span>FastAPI + React API Pipeline</span>
          </div>
        </div>
      </div>

      {/* Add Paper Modal */}
      <PaperModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddPaper}
      />

      {/* Paper View Details Modal */}
      <PaperModal
        isOpen={!!selectedPaper}
        onClose={() => setSelectedPaper(null)}
        selectedPaper={selectedPaper}
      />
    </div>
  );
};
