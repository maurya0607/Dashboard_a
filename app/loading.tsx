import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-zinc-950 text-zinc-100">
      
      {/* Sidebar Mock Skeleton */}
      <div className="hidden md:flex flex-col w-20 lg:w-64 h-screen border-r border-zinc-900 bg-zinc-950/80 p-4 space-y-6 shrink-0">
        <div className="h-12 w-12 lg:w-40 bg-zinc-900 rounded-xl animate-pulse self-center lg:self-start mt-2" />
        <div className="flex-1 space-y-4 pt-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 w-full bg-zinc-900 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 flex flex-col pb-20 md:pb-8">
        
        {/* Header Mock Skeleton */}
        <header className="h-20 border-b border-zinc-900 bg-zinc-950/40 px-6 md:px-8 flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-5 w-36 bg-zinc-900 rounded-lg animate-pulse" />
            <div className="h-3.5 w-24 bg-zinc-900 rounded-lg animate-pulse" />
          </div>
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-zinc-900 rounded-xl animate-pulse" />
            <div className="h-10 w-28 bg-zinc-900 rounded-xl animate-pulse hidden lg:block" />
          </div>
        </header>

        {/* Bento Loading Grid */}
        <main className="flex-1 p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
            
            {/* HeroTile Skeleton */}
            <div className="col-span-full h-56 bg-zinc-900/30 border border-zinc-900/60 rounded-3xl p-6 flex flex-col justify-between animate-pulse">
              <div className="space-y-3">
                <div className="h-6 w-40 bg-zinc-900 rounded-lg" />
                <div className="h-10 w-72 bg-zinc-900 rounded-xl" />
                <div className="h-4 w-96 bg-zinc-900 rounded-lg" />
              </div>
              <div className="h-8 w-60 bg-zinc-900 rounded-lg" />
            </div>

            {/* ActivityTile Skeleton */}
            <div className="col-span-full h-64 bg-zinc-900/30 border border-zinc-900/60 rounded-3xl p-6 flex flex-col justify-between animate-pulse">
              <div className="flex justify-between items-center">
                <div className="space-y-2">
                  <div className="h-5 w-40 bg-zinc-900 rounded-lg" />
                  <div className="h-3 w-60 bg-zinc-900 rounded-lg" />
                </div>
                <div className="h-10 w-36 bg-zinc-900 rounded-xl" />
              </div>
              <div className="h-24 w-full bg-zinc-900 rounded-2xl" />
              <div className="h-4 w-full bg-zinc-900 rounded-lg" />
            </div>

            {/* Course Card Skeletons */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-48 bg-zinc-900/30 border border-zinc-900/60 rounded-2xl p-5 flex flex-col justify-between animate-pulse"
              >
                <div className="flex justify-between items-center">
                  <div className="h-10 w-10 bg-zinc-900 rounded-xl" />
                  <div className="h-5 w-14 bg-zinc-900 rounded-full" />
                </div>
                <div className="h-5 w-4/5 bg-zinc-900 rounded-lg" />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <div className="h-3.5 w-12 bg-zinc-900 rounded" />
                    <div className="h-3.5 w-8 bg-zinc-900 rounded" />
                  </div>
                  <div className="h-2 w-full bg-zinc-900 rounded-full" />
                </div>
              </div>
            ))}

          </div>
        </main>
      </div>

    </div>
  );
}
