'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, RefreshCw, Database } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an analytics service
    console.error('Dashboard Error Boundary caught error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 text-zinc-100 font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(239,68,68,0.1),rgba(255,255,255,0))]" />
      
      <div className="relative max-w-md w-full bg-zinc-900 border border-red-500/10 rounded-3xl p-6 md:p-8 shadow-2xl text-center space-y-6">
        {/* Warning Icon Graphic */}
        <div className="mx-auto w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center">
          <AlertTriangle className="h-8 w-8" />
        </div>

        {/* Message */}
        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight text-zinc-100">Something went wrong</h1>
          <p className="text-sm text-zinc-400 leading-relaxed">
            We encountered an issue while loading your course details from the database. Please verify your connection status and configurations.
          </p>
        </div>

        {/* Console details (collapsible/subtle) */}
        <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-left text-[11px] text-zinc-500 font-mono overflow-x-auto max-h-24">
          <span className="text-zinc-400 font-semibold flex items-center gap-1.5 mb-1">
            <Database className="h-3 w-3" /> Error Logs:
          </span>
          {error.message || 'Unknown fetching issue'}
        </div>

        {/* Action Button */}
        <button
          onClick={() => reset()}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-650 hover:bg-red-600 text-sm font-bold shadow-lg hover:shadow-red-950/30 transition-all border border-red-500/20 active:scale-98 cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" /> Try Again
        </button>
      </div>
    </div>
  );
}
