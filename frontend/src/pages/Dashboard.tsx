import React, { useState, useEffect } from 'react';
import { StatCard } from '../components/common/StatCard';
import { PaperCard } from '../components/papers/PaperCard';
import { PaperModal } from '../components/papers/PaperModal';
import { paperService } from '../services/paperService';
import { Paper, PaperCreateInput } from '../types';
import { FileText, Plus, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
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
          <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
            Research Library Workspace
          </h1>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Manage, organize, and explore your enterprise research papers. Keep track of academic literature and internal technical documents in one centralized location.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm gradient-bg text-white shadow-lg shadow-indigo-600/30 hover:scale-105 transition-transform"
            >
              <Plus className="w-4 h-4" /> Add New Document
            </button>
            <Link
              to="/documents"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-slate-800/80 text-slate-200 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              Browse Library <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <StatCard
          title="Total Documents"
          value={papers.length}
          subtitle="Indexed in the database"
          icon={FileText}
          color="indigo"
        />
        <StatCard
          title="Recent Additions"
          value={Math.min(papers.length, 5)}
          subtitle="Documents added recently"
          icon={BookOpen}
          color="emerald"
        />
      </div>

      {/* Recent Papers Overview - Full Width */}
      <div className="glass-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" /> Recent Documents
              </h3>
              <p className="text-xs text-slate-400">Your latest uploaded research and metadata</p>
            </div>
            <Link to="/documents" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300">
              View All ({papers.length}) →
            </Link>
          </div>

          {isLoading ? (
            <div className="py-12 text-center text-slate-400 text-sm">Loading research library...</div>
          ) : papers.length === 0 ? (
            <div className="py-12 text-center glass-card border-dashed border-slate-800 p-8 rounded-2xl max-w-2xl mx-auto">
              <FileText className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <p className="text-slate-300 font-medium text-sm">Your research library is empty.</p>
              <p className="text-slate-500 text-xs mt-1">Start by adding metadata for your first research paper.</p>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold gradient-bg text-white shadow-lg"
              >
                <Plus className="w-3.5 h-3.5" /> Add Document
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {papers.slice(0, 6).map((paper) => (
                <PaperCard
                  key={paper.id}
                  paper={paper}
                  onSelect={(p) => setSelectedPaper(p)}
                />
              ))}
            </div>
          )}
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
