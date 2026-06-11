'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Rocket, FileCode, Sparkles, BookOpen, CheckCircle2 } from 'lucide-react';
import { Course } from '@/types/course';

interface CourseCardProps {
  course: Course;
}

// Helper to map icon names from DB to Lucide components and customized CSS theme colors
const getIconHelper = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case 'code':
      return {
        Icon: Code,
        colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        progressBarClass: 'from-emerald-500 to-teal-400',
        glowClass: 'group-hover:bg-emerald-500/5',
      };
    case 'rocket':
      return {
        Icon: Rocket,
        colorClass: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
        progressBarClass: 'from-rose-500 to-orange-400',
        glowClass: 'group-hover:bg-rose-500/5',
      };
    case 'filecode':
      return {
        Icon: FileCode,
        colorClass: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
        progressBarClass: 'from-sky-500 to-blue-400',
        glowClass: 'group-hover:bg-sky-500/5',
      };
    case 'sparkles':
      return {
        Icon: Sparkles,
        colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        progressBarClass: 'from-amber-500 to-fuchsia-400',
        glowClass: 'group-hover:bg-amber-500/5',
      };
    default:
      return {
        Icon: BookOpen,
        colorClass: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
        progressBarClass: 'from-violet-500 to-indigo-400',
        glowClass: 'group-hover:bg-violet-500/5',
      };
  }
};

export default function CourseCard({ course }: CourseCardProps) {
  const { title, progress } = course;
  const { Icon, colorClass, progressBarClass, glowClass } = getIconHelper(course.icon_name);
  const isCompleted = progress === 100;

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }}
      className="group relative bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-5 backdrop-blur-sm overflow-hidden flex flex-col justify-between h-48 shadow-lg hover:border-zinc-700/60 transition-all duration-300"
    >
      <div className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-[60px] pointer-events-none transition-colors duration-500 ${glowClass}`} />

      <div className="flex items-start justify-between z-10">
        <div className={`p-3 rounded-xl border shrink-0 ${colorClass}`}>
          <Icon className="h-5 w-5" />
        </div>
        {isCompleted ? (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="h-3.5 w-3.5" /> Done
          </span>
        ) : (
          <span className="text-xs font-semibold text-zinc-400 bg-zinc-800/50 border border-zinc-700/30 px-2.5 py-1 rounded-full">
            Active
          </span>
        )}
      </div>

      <div className="mt-4 z-10 flex-1">
        <h3 className="font-bold text-zinc-200 group-hover:text-zinc-100 transition-colors line-clamp-2 leading-tight">
          {title}
        </h3>
      </div>

      <div className="w-full space-y-2 z-10 mt-auto">
        <div className="flex justify-between items-center text-xs font-semibold text-zinc-400">
          <span>Progress</span>
          <span className="text-zinc-200 font-bold">{progress}%</span>
        </div>
        
        <div className="h-2 w-full bg-zinc-800/80 rounded-full overflow-hidden border border-zinc-700/20">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.0, ease: 'easeOut', delay: 0.1 }}
            className={`h-full bg-linear-to-r rounded-full ${progressBarClass}`}
          />
        </div>
      </div>
    </motion.div>
  );
}
