'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Trophy, Award, Zap } from 'lucide-react';

export default function HeroTile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="col-span-full bg-linear-to-br from-zinc-800/90 to-zinc-950/90 border border-zinc-800/60 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-violet-500/20 transition-all duration-300"
    >
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-violet-600/15 transition-colors duration-500" />
      <div className="absolute bottom-0 left-10 w-60 h-60 bg-fuchsia-600/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Welcome & Motivational message */}
      <div className="flex-1 space-y-3 z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400">
          <Zap className="h-3.5 w-3.5" />
          Intern Challenge Core
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-100 tracking-tight">
          Welcome back, <span className="bg-clip-text text-transparent bg-linear-to-r from-violet-400 via-fuchsia-400 to-indigo-400">Vishal</span>! 👋
        </h1>
        <p className="text-zinc-300 text-sm md:text-base max-w-xl leading-relaxed">
          You're doing great! You have completed 3 lessons this week. Keep up the high energy and build your dreams line by line.
        </p>

        {/* Level bar */}
        <div className="pt-2 max-w-md">
          <div className="flex justify-between items-center text-xs font-semibold mb-1.5 text-zinc-300">
            <span className="flex items-center gap-1"><Trophy className="h-3 w-3 text-amber-400" /> Level 4</span>
            <span>78% to Level 5</span>
          </div>
          <div className="h-2 w-full bg-zinc-800/80 rounded-full overflow-hidden border border-zinc-700/30">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '78%' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="h-full bg-linear-to-r from-violet-800 to-fuchsia-500 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Quick stats items */}
      <div className="flex flex-wrap items-center gap-4 z-10 shrink-0">
        {/* Streak card */}
        <motion.div
          whileHover={{ y: -4, scale: 1.02 }}
          className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-sm shadow-xl"
        >
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="absolute inset-0 bg-orange-800/20 blur-md rounded-full"
            />
            <div className="relative p-3 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-400">
              <Flame className="h-6 w-6 fill-orange-500/10" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-zinc-100">7 Days</div>
            <div className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Active Streak</div>
          </div>
        </motion.div>

        {/* XP card */}
        <motion.div
          whileHover={{ y: -4, scale: 1.02 }}
          className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-sm shadow-xl"
        >
          <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/25 text-violet-400">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-zinc-100">2,450</div>
            <div className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Total XP</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
