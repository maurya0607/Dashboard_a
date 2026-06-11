'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Info } from 'lucide-react';

// Help helper to generate stable pseudo-random activity data for 53 weeks (371 days)
const generateActivityData = () => {
  const data = [];
  const currentDate = new Date();
  // Start from 371 days ago
  const startDate = new Date();
  startDate.setDate(currentDate.getDate() - 370);

  // Simple LCG (Linear Congruential Generator) for stable mock contributions
  let seed = 42;
  const pseudoRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let i = 0; i < 371; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);

    // Bias generation: more activity on weekdays, random bursts, some quiet weeks
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const rand = pseudoRandom();

    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (rand > 0.45) {
      if (isWeekend) {
        level = rand > 0.85 ? 2 : rand > 0.65 ? 1 : 0;
      } else {
        level = rand > 0.92 ? 4 : rand > 0.82 ? 3 : rand > 0.65 ? 2 : 1;
      }
    }

    // Determine count based on level
    let count = 0;
    if (level === 1) count = Math.floor(pseudoRandom() * 2) + 1;
    else if (level === 2) count = Math.floor(pseudoRandom() * 2) + 3;
    else if (level === 3) count = Math.floor(pseudoRandom() * 3) + 5;
    else if (level === 4) count = Math.floor(pseudoRandom() * 4) + 8;

    data.push({
      dateString: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      dateRaw: date,
      level,
      count,
    });
  }
  return data;
};

const levelColors = {
  0: 'bg-zinc-900 border border-zinc-800/40',
  1: 'bg-violet-950/40 border border-violet-900/30 hover:bg-violet-900/50',
  2: 'bg-violet-800/40 border border-violet-700/40 hover:bg-violet-700/60',
  3: 'bg-violet-600/70 border border-violet-500/40 hover:bg-violet-500/80',
  4: 'bg-fuchsia-500 border border-fuchsia-400 hover:bg-fuchsia-400',
};

const levelLabels = {
  0: 'No activity',
  1: '1-2 lessons',
  2: '3-4 lessons',
  3: '5-7 lessons',
  4: '8+ lessons',
};

export default function ActivityTile() {
  const activityData = useMemo(() => generateActivityData(), []);

  // Compute total contributions
  const totalContributions = useMemo(() => {
    return activityData.reduce((acc, curr) => acc + curr.count, 0);
  }, [activityData]);

  // Group items by week (chunks of 7 days)
  const weeks = useMemo(() => {
    const chunked = [];
    for (let i = 0; i < activityData.length; i += 7) {
      chunked.push(activityData.slice(i, i + 7));
    }
    return chunked;
  }, [activityData]);

  // Determine month labels positions
  const monthLabels = useMemo(() => {
    const labels: { text: string; index: number }[] = [];
    let lastMonth = '';

    weeks.forEach((week, wIndex) => {
      const firstDayOfWeek = week[0].dateRaw;
      const monthName = firstDayOfWeek.toLocaleDateString('en-US', { month: 'short' });
      
      // If we see a new month, and there's space, render label
      if (monthName !== lastMonth) {
        labels.push({ text: monthName, index: wIndex });
        lastMonth = monthName;
      }
    });

    // Filter labels that are too close to each other
    return labels.filter((lbl, i, arr) => {
      if (i === 0) return true;
      return lbl.index - arr[i - 1].index > 2;
    });
  }, [weeks]);

  // Framer Motion Grid Animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.015,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.15 }}
      className="col-span-full bg-zinc-900/40 border border-zinc-800/60 rounded-3xl p-6 backdrop-blur-sm shadow-xl flex flex-col gap-4 relative overflow-hidden group hover:border-zinc-700/60 transition-all duration-300"
    >
      {/* Background radial glow */}
      <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-violet-600/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-violet-600/10 transition-colors duration-500" />

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/40 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-zinc-200">Learning Activity</h2>
            <p className="text-xs text-zinc-400">Your coding contributions calendar over the past year</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-zinc-950/60 border border-zinc-800/80 px-4 py-2 rounded-xl text-sm font-semibold text-zinc-300">
          <span className="text-violet-400">{totalContributions}</span> lessons completed
        </div>
      </div>

      {/* Grid Container (Scrollable on small screens) */}
      <div className="w-full overflow-x-auto pb-2 scrollbar-thin scrollbar-track-zinc-900 scrollbar-thumb-zinc-800">
        <div className="min-w-190 flex flex-col gap-1 pr-2">
          
          {/* Month Labels Header */}
          <div className="flex text-[10px] text-zinc-500 font-semibold h-4 relative mb-1 pl-8">
            {monthLabels.map((lbl, idx) => (
              <span
                key={idx}
                className="absolute"
                style={{ left: `${(lbl.index * 13.5) + 32}px` }}
              >
                {lbl.text}
              </span>
            ))}
          </div>

          <div className="flex gap-1.5">
            {/* Days of Week Y-Axis Labels */}
            <div className="flex flex-col justify-between text-[10px] text-zinc-500 font-semibold w-6 pr-2 h-20.5 pt-1">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex-1 flex gap-1"
            >
              {weeks.map((week, wIndex) => (
                <div key={wIndex} className="flex flex-col gap-1">
                  {week.map((day, dIndex) => (
                    <motion.div
                      key={dIndex}
                      variants={itemVariants}
                      className={`h-2.5 w-2.5 rounded-xs cursor-pointer transition-all duration-150 relative group/tile ${levelColors[day.level]}`}
                    >
                      {/* Custom Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-200 opacity-0 pointer-events-none group-hover/tile:opacity-100 transition-opacity duration-150 z-50 whitespace-nowrap shadow-2xl flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${day.level === 4 ? 'bg-fuchsia-500' : day.level === 3 ? 'bg-violet-500' : day.level === 2 ? 'bg-violet-700' : day.level === 1 ? 'bg-violet-900' : 'bg-zinc-800'}`} />
                        <span><strong>{day.count === 0 ? 'No' : day.count}</strong> {day.count === 1 ? 'lesson' : 'lessons'} completed on {day.dateString}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Legend Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-800/40 pt-4 text-xs">
        <div className="flex items-center gap-1.5 text-zinc-500">
          <Info className="h-3.5 w-3.5" />
          <span>Hover over cells to see detailed metrics</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-500 mr-1">Less</span>
          {Object.entries(levelColors).map(([lvl, colorClass]) => (
            <div
              key={lvl}
              className={`h-2.5 w-2.5 rounded-xs ${colorClass.split(' ')[0]} border border-zinc-800/20`}
              title={levelLabels[lvl as unknown as 0 | 1 | 2 | 3 | 4]}
            />
          ))}
          <span className="text-zinc-500 ml-1">More</span>
        </div>
      </div>
    </motion.div>
  );
}
