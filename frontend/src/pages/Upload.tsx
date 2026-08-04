import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, FileText, Sparkles } from 'lucide-react';
import { paperService } from '../services/paperService';
import { useNavigate } from 'react-router-dom';

export const Upload: React.FC = () => {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [abstract, setAbstract] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf') {
        setSelectedFile(file);
        if (!title) setTitle(file.name.replace(/\.[^/.]+$/, ''));
      } else {
        setStatusMsg({ type: 'error', text: 'Please drop a valid PDF file (.pdf)' });
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!title) setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author) {
      setStatusMsg({ type: 'error', text: 'Title and Author are required fields.' });
      return;
    }
    setIsSubmitting(true);
    setStatusMsg(null);
    try {
      await paperService.createPaper({
        title,
        author,
        year,
        abstract: abstract || (selectedFile ? `File: ${selectedFile.name} (${Math.round(selectedFile.size / 1024)} KB)` : undefined),
      });
      setStatusMsg({ type: 'success', text: 'Paper successfully registered in backend storage!' });
      setTimeout(() => navigate('/documents'), 1200);
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Failed to submit paper to backend.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Roadmap Stage: Version 2 (UI Upload Form) & Version 3 Preview
        </div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <UploadCloud className="w-7 h-7 text-indigo-400" /> Upload & Register Research Paper
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Select or drag your research paper PDF, enter metadata, and sync directly with the FastAPI backend.
        </p>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium border ${
            statusMsg.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {statusMsg.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Drag & Drop PDF Box */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`glass-card p-8 text-center border-2 border-dashed transition-all cursor-pointer ${
            dragActive ? 'border-indigo-500 bg-indigo-500/10 scale-[1.01]' : 'border-slate-800 hover:border-slate-700'
          }`}
        >
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
            id="pdf-upload-input"
          />
          <label htmlFor="pdf-upload-input" className="cursor-pointer block">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto mb-4">
              <UploadCloud className="w-7 h-7" />
            </div>
            {selectedFile ? (
              <div className="space-y-1">
                <p className="text-sm font-bold text-emerald-400 flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" /> {selectedFile.name}
                </p>
                <p className="text-xs text-slate-400">Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-200">
                  Drag and drop your AI Research PDF here, or <span className="text-indigo-400 underline">Browse</span>
                </p>
                <p className="text-xs text-slate-500">Supports PDF documents up to 50MB</p>
              </div>
            )}
          </label>
        </div>

        {/* Paper Metadata Fields */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400">Metadata Registration</h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Paper Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Deep Residual Learning for Image Recognition"
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Author(s) *</label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. He et al."
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Publication Year *</label>
              <input
                type="number"
                required
                min={1800}
                max={2100}
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value) || 2024)}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Abstract / Summary</label>
            <textarea
              rows={3}
              value={abstract}
              onChange={(e) => setAbstract(e.target.value)}
              placeholder="Provide a brief summary or abstract..."
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-8 py-3 font-semibold rounded-xl gradient-bg text-white shadow-lg shadow-indigo-600/30 hover:scale-105 transition-transform disabled:opacity-50 text-sm"
          >
            {isSubmitting ? 'Registering Paper...' : 'Submit to Backend'}
          </button>
        </div>
      </form>
    </div>
  );
};
