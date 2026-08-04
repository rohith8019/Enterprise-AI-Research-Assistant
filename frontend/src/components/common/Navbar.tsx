import React from 'react';
import { Search, Activity, RefreshCw, Sun, Moon } from 'lucide-react';
import { useHealth } from '../../hooks/useHealth';
import { useTheme } from '../../context/ThemeContext';

export const Navbar: React.FC = () => {
  const { status, latencyMs, checkHealth } = useHealth();
  const { theme, toggleTheme } = useTheme();
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await checkHealth();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  return (
    <header className="h-16 bg-slate-900/60 backdrop-blur-md border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Search Input */}
      <div className="relative w-80">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search research papers, authors..."
          className="w-full bg-slate-950/60 text-slate-200 text-sm pl-10 pr-4 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-500"
        />
      </div>

      {/* Backend Status Badge & Refresh */}
      <div className="flex items-center gap-3">
        {/* Backend Status Pill */}
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-800/60 border border-slate-700/60 text-xs font-medium">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-indigo-400" /> Backend:
          </span>
          {status === 'online' ? (
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Online {latencyMs !== undefined && <span className="text-slate-400 font-normal">({latencyMs}ms)</span>}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-rose-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-rose-500"></span>
              Offline
            </span>
          )}
        </div>

        {/* Refresh Status Button */}
        <button
          onClick={handleRefresh}
          className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors"
          title="Refresh Backend Status"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-indigo-400' : ''}`} />
        </button>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-700/60 transition-all duration-300"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400 hover:scale-110 transition-transform" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-400 hover:scale-110 transition-transform" />
          )}
        </button>

        {/* User Profile Badge */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-xs text-white">
            RA
          </div>
          <div className="text-xs">
            <p className="font-semibold text-slate-200">Rahul (PhD Student)</p>
            <p className="text-slate-400">Researcher</p>
          </div>
        </div>
      </div>
    </header>
  );
};
