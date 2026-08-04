import React, { useState } from 'react';
import { setApiBaseUrl, resetApiBaseUrl } from '../services/api';
import { paperService } from '../services/paperService';
import { useTheme } from '../context/ThemeContext';
import { Settings as SettingsIcon, Server, Moon, Sun, Bell, CheckCircle2, RefreshCw } from 'lucide-react';

export const Settings: React.FC = () => {
  const [apiUrl, setApiUrl] = useState(() => localStorage.getItem('API_BASE_URL') || 'http://localhost:8000');
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [testResult, setTestResult] = useState<{ status: 'success' | 'error'; message: string } | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const handleSaveApiUrl = () => {
    setApiBaseUrl(apiUrl);
    setTestResult({ status: 'success', message: 'API Base URL updated successfully!' });
  };

  const handleResetApiUrl = () => {
    resetApiBaseUrl();
    setApiUrl('http://localhost:8000');
    setTestResult({ status: 'success', message: 'Reset API Base URL to default (http://localhost:8000).' });
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await paperService.getHealth();
      if (res.status === 'online') {
        setTestResult({ status: 'success', message: `Connected! Latency: ${res.latencyMs}ms` });
      } else {
        setTestResult({ status: 'error', message: 'Server unreachable at this URL.' });
      }
    } catch (err) {
      setTestResult({ status: 'error', message: 'Failed to connect to backend server.' });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <SettingsIcon className="w-7 h-7 text-indigo-400" /> Application Settings
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage API backend connection, interface preferences, and system defaults.
        </p>
      </div>

      {testResult && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium border ${
            testResult.status === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{testResult.message}</span>
        </div>
      )}

      {/* Backend API Configuration */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">FastAPI Backend Endpoint</h2>
            <p className="text-xs text-slate-400">Configure host URL for REST API requests</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">API Base URL</label>
          <div className="flex gap-2">
            <input
              type="url"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              className="flex-1 bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleTestConnection}
              disabled={isTesting}
              className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} /> Test Connection
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            onClick={handleResetApiUrl}
            className="text-xs text-slate-400 hover:text-slate-200 underline"
          >
            Reset to Default
          </button>
          <button
            onClick={handleSaveApiUrl}
            className="px-5 py-2 text-xs font-semibold rounded-xl gradient-bg text-white shadow-lg shadow-indigo-600/25"
          >
            Save URL Configuration
          </button>
        </div>
      </div>

      {/* Interface Theme Preferences */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Moon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Appearance & Theme</h2>
            <p className="text-xs text-slate-400">Select interface theme</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border text-left transition-all ${
              theme === 'dark' ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-glow' : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Moon className="w-4 h-4 text-indigo-400" />
              <p className="font-bold text-sm">Enterprise Dark Mode</p>
            </div>
            <p className="text-xs text-slate-400">Sleek slate backdrop with vibrant accent glows</p>
            {theme === 'dark' && <p className="text-xs text-indigo-400 mt-1 font-semibold">✓ Currently Active</p>}
          </button>

          <button
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border text-left transition-all ${
              theme === 'light' ? 'bg-amber-500/10 border-amber-500 text-amber-900 shadow-glow' : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Sun className="w-4 h-4 text-amber-400" />
              <p className="font-bold text-sm">Clean Light Mode</p>
            </div>
            <p className="text-xs text-slate-400">Bright clean aesthetic for document reading</p>
            {theme === 'light' && <p className="text-xs text-amber-600 mt-1 font-semibold">✓ Currently Active</p>}
          </button>
        </div>
      </div>

      {/* System Notifications */}
      <div className="glass-card p-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Status Health Toast Notifications</h2>
            <p className="text-xs text-slate-400">Receive alerts if backend disconnects</p>
          </div>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
        </label>
      </div>
    </div>
  );
};
