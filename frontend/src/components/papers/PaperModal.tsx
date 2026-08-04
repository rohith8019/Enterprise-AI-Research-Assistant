import React, { useState } from 'react';
import { Paper, PaperCreateInput } from '../../types';
import { X, Plus, Calendar, User, FileText, AlignLeft } from 'lucide-react';

interface PaperModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: PaperCreateInput) => Promise<void>;
  selectedPaper?: Paper | null;
}

export const PaperModal: React.FC<PaperModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  selectedPaper,
}) => {
  const [formData, setFormData] = useState<PaperCreateInput>({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    abstract: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSubmit) return;
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData({ title: '', author: '', year: new Date().getFullYear(), abstract: '' });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="glass-card w-full max-w-lg p-6 relative border-slate-700 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {selectedPaper ? (
          /* Read Details Mode */
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
              <FileText className="w-4 h-4" /> Research Paper Details
            </div>
            <h2 className="text-xl font-bold text-white leading-snug">{selectedPaper.title}</h2>

            <div className="flex items-center gap-4 text-xs text-slate-300 py-2 border-y border-slate-800">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-indigo-400" />
                <strong>Author:</strong> {selectedPaper.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-indigo-400" />
                <strong>Year:</strong> {selectedPaper.year}
              </span>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1">
                <AlignLeft className="w-3.5 h-3.5" /> Abstract / Notes
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-850 max-h-60 overflow-y-auto">
                {selectedPaper.abstract || 'No abstract provided for this paper.'}
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          /* Add Paper Mode */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Add Research Paper</h2>
                <p className="text-xs text-slate-400">Enter metadata to register a new paper in Version 1/2 backend</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Paper Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Attention Is All You Need"
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Author(s) *</label>
                <input
                  type="text"
                  required
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  placeholder="e.g. Vaswani et al."
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Publication Year *</label>
                <input
                  type="number"
                  required
                  min={1800}
                  max={2100}
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) || 2024 })}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Abstract / Summary (Optional)</label>
              <textarea
                rows={3}
                value={formData.abstract}
                onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                placeholder="Brief summary or abstract of the research paper..."
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 text-sm font-semibold rounded-xl gradient-bg text-white shadow-lg shadow-indigo-600/30 disabled:opacity-50"
              >
                {isSubmitting ? 'Saving...' : 'Add Paper'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
