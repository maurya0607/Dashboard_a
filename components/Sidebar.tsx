'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  GraduationCap 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Sidebar for Desktop (>1024px) and Tablet (768px - 1024px) */}
      <motion.aside
        animate={{ width: isCollapsed ? 80 : 256 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden md:flex flex-col h-screen fixed left-0 top-0 border-r border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md z-30 sidebar-motion"
      >
        {/* Logo Section */}
        <div className="flex items-center gap-3 p-6 h-20 border-b border-zinc-800/40 overflow-hidden">
          <div className="flex items-center justify-center p-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400 shrink-0">
            <GraduationCap className="h-6 w-6" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-bold text-lg text-zinc-100 whitespace-nowrap bg-clip-text bg-linear-to-r from-zinc-100 to-zinc-400"
              >
                EduFlow
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 flex flex-col gap-1.5 p-4 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-4 px-4 py-3 rounded-xl transition-colors text-left group ${
                  isActive ? 'text-violet-400' : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/40'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill-sidebar"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-linear-to-r from-violet-600/10 to-fuchsia-600/10 border border-violet-500/20 z-0"
                  />
                )}
                
                <Icon className="h-5 w-5 shrink-0 z-10" />
                
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="font-medium text-sm whitespace-nowrap z-10"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Tooltip on collapse */}
                {isCollapsed && (
                  <div className="absolute left-full ml-4 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50 whitespace-nowrap shadow-xl">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Collapse Button - Desktop only, hide/disable on Tablet (force collapsed layout for tablet screen width using Tailwind styles) */}
        <div className="p-4 border-t border-zinc-800/40">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center w-full py-2.5 rounded-xl border border-zinc-800/60 bg-zinc-900/20 hover:bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
          {/* Tablet indicator helper: forces small width on medium screens */}
          <div className="lg:hidden h-2.5" />
        </div>
      </motion.aside>


      {/* Bottom Bar for Mobile (<768px) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md flex items-center justify-around px-4 z-40">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center w-16 h-12 rounded-lg transition-colors ${
                isActive ? 'text-violet-400' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill-bottombar"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-violet-600/10 border border-violet-500/20 z-0"
                />
              )}
              <Icon className="h-5 w-5 z-10" />
              <span className="text-[10px] font-medium mt-1 z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
