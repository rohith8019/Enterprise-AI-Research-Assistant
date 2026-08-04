import React, { useState, useEffect } from 'react';
import { paperService } from '../services/paperService';
import { Paper, PaperCreateInput } from '../types';
import { PaperCard } from '../components/papers/PaperCard';
import { PaperModal } from '../components/papers/PaperModal';
import { FileText, Search, Plus, Filter, LayoutGrid, List, Trash2, Calendar, User } from 'lucide-react';

export const Documents: React.FC = () => {
  const [papers, setPapers] = useState<Paper[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const handleDeletePaper = async (id: number) => {
    if (confirm('Are you sure you want to delete this paper record?')) {
      await paperService.deletePaper(id);
      await loadPapers();
    }
  };

  // Filtered papers
  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesYear = selectedYear === 'ALL' || paper.year.toString() === selectedYear;
    return matchesSearch && matchesYear;
  });

  const availableYears = Array.from(new Set(papers.map((p) => p.year.toString()))).sort((a, b) => b.localeCompare(a));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-indigo-400" /> Research Documents Library
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Browse and manage all registered research papers in FastAPI backend storage.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm gradient-bg text-white shadow-lg shadow-indigo-600/30 hover:scale-105 transition-transform"
        >
          <Plus className="w-4 h-4" /> Add Paper Metadata
        </button>
      </div>

      {/* Filter & Controls Bar */}
      <div className="glass-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or author..."
            className="w-full bg-slate-950/70 text-slate-200 text-sm pl-10 pr-4 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Filter Dropdown & View Mode Toggles */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-2 bg-slate-950/70 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-indigo-400" />
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-transparent focus:outline-none text-slate-200 cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900">All Publication Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr} className="bg-slate-900">Year {yr}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1 bg-slate-950/70 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Rendering */}
      {isLoading ? (
        <div className="py-20 text-center text-slate-400 text-sm">Loading documents library...</div>
      ) : filteredPapers.length === 0 ? (
        <div className="glass-card p-12 text-center max-w-md mx-auto my-12">
          <FileText className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-slate-200 font-bold text-base">No Papers Found</h3>
          <p className="text-slate-400 text-xs mt-1">
            {searchQuery || selectedYear !== 'ALL' ? 'No papers matched your search or year filter.' : 'Your library is empty. Click below to add a paper.'}
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold gradient-bg text-white"
          >
            <Plus className="w-4 h-4" /> Add First Paper
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPapers.map((paper) => (
            <PaperCard
              key={paper.id}
              paper={paper}
              onDelete={handleDeletePaper}
              onSelect={(p) => setSelectedPaper(p)}
            />
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="glass-card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-slate-900/60 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-5">ID</th>
                <th className="py-3.5 px-5">Title</th>
                <th className="py-3.5 px-5">Author</th>
                <th className="py-3.5 px-5">Year</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm text-slate-300">
              {filteredPapers.map((paper) => (
                <tr
                  key={paper.id}
                  onClick={() => setSelectedPaper(paper)}
                  className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                >
                  <td className="py-4 px-5 font-mono text-xs text-indigo-400 font-semibold">#{paper.id}</td>
                  <td className="py-4 px-5 font-semibold text-slate-100">{paper.title}</td>
                  <td className="py-4 px-5 text-xs text-slate-400 flex items-center gap-1.5 mt-2">
                    <User className="w-3.5 h-3.5 text-slate-500" /> {paper.author}
                  </td>
                  <td className="py-4 px-5 text-xs font-medium">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 text-slate-300">
                      <Calendar className="w-3 h-3 text-indigo-400" /> {paper.year}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePaper(paper.id);
                      }}
                      className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                      title="Delete paper"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Dialogs */}
      <PaperModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddPaper}
      />

      <PaperModal
        isOpen={!!selectedPaper}
        onClose={() => setSelectedPaper(null)}
        selectedPaper={selectedPaper}
      />
    </div>
  );
};
