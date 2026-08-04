import React from 'react';
import { Paper } from '../../types';
import { FileText, Calendar, User, Trash2 } from 'lucide-react';

interface PaperCardProps {
  paper: Paper;
  onDelete?: (id: number) => void;
  onSelect?: (paper: Paper) => void;
}

export const PaperCard: React.FC<PaperCardProps> = ({ paper, onDelete, onSelect }) => {
  return (
    <div
      onClick={() => onSelect?.(paper)}
      className="glass-card glass-card-hover p-5 flex flex-col justify-between cursor-pointer group"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
            <FileText className="w-5 h-5" />
          </div>
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(paper.id);
              }}
              className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
              title="Delete paper"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <h3 className="font-semibold text-slate-100 mt-4 line-clamp-2 group-hover:text-indigo-300 transition-colors text-base">
          {paper.title}
        </h3>

        {paper.abstract && (
          <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
            {paper.abstract}
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5 truncate max-w-[150px]">
          <User className="w-3.5 h-3.5 text-slate-500" />
          {paper.author}
        </span>
        <span className="flex items-center gap-1 bg-slate-800/80 px-2 py-0.5 rounded-md font-medium text-slate-300">
          <Calendar className="w-3 h-3 text-indigo-400" />
          {paper.year}
        </span>
      </div>
    </div>
  );
};
