import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-4 px-6 border-t border-slate-800/60 bg-slate-950/80 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2 mt-auto">
      <p>© 2026 Enterprise AI Research Assistant — Version 2 (User Interface & Integration)</p>
      <div className="flex items-center gap-4">
        <span>FastAPI Backend</span>
        <span>•</span>
        <span>React + TypeScript</span>
        <span>•</span>
        <span>REST Protocol</span>
      </div>
    </footer>
  );
};
