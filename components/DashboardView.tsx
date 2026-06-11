'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Bell, 
  Plus, 
  Database, 
  Check, 
  TrendingUp, 
  Clock, 
  BookOpen, 
  Award, 
  HelpCircle,
  Sparkles,
  RefreshCw,
  Flame,
  Rocket,
  MessageSquare
} from 'lucide-react';
import Sidebar from './Sidebar';
import BentoGrid from './BentoGrid';
import HeroTile from './HeroTile';
import ActivityTile from './ActivityTile';
import CourseCard from './CourseCard';
import { Course } from '@/types/course';
import { supabase } from '@/lib/supabase';

interface DashboardViewProps {
  initialCourses: Course[];
}

export default function DashboardView({ initialCourses }: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [searchQuery, setSearchQuery] = useState('');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProgress, setNewProgress] = useState(0);
  const [newIcon, setNewIcon] = useState('Code');

  const filteredCourses = useMemo(() => {
    return courses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [courses, searchQuery]);

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newCourse: Course = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      progress: Math.min(100, Math.max(0, newProgress)),
      icon_name: newIcon,
      created_at: new Date().toISOString()
    };

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('courses')
          .insert([{ title: newTitle, progress: newProgress, icon_name: newIcon }])
          .select();
        
        if (error) throw error;
        if (data && data[0]) {
          setCourses([data[0], ...courses]);
        }
      } catch (err) {
        console.warn('Supabase insert failed, saving locally:', err);
        setCourses([newCourse, ...courses]);
      }
    } else {
      setCourses([newCourse, ...courses]);
    }

    setNewTitle('');
    setNewProgress(0);
    setNewIcon('Code');
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-zinc-950 text-zinc-100">
      
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:pl-20 lg:pl-64 min-h-screen pb-20 md:pb-8">
        
        {/* Header bar */}
        <header className="h-20 border-b border-zinc-800/40 bg-zinc-950/40 backdrop-blur-md px-6 md:px-8 flex items-center justify-between sticky top-0 z-20">
          <div>
            <h2 className="text-xl font-bold text-zinc-100 capitalize">
              {activeTab === 'dashboard' ? 'Learning Dashboard' : activeTab}
            </h2>
            <p className="text-xs text-zinc-400 hidden sm:block">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-4">
            
            {/* Search inputs for Courses tab */}
            {activeTab === 'courses' && (
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 w-64 rounded-xl border border-zinc-800 bg-zinc-900/40 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-zinc-200"
                />
              </div>
            )}

            {/* Notification bell */}
            <div className="relative">
              <button 
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  setIsMessagesOpen(false);
                }}
                className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60 transition-colors relative"
              >
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-violet-500" />
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-80 rounded-2xl border border-zinc-800 bg-zinc-900/95 backdrop-blur-md p-4 shadow-2xl z-50 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-2">
                      <h4 className="font-bold text-sm text-zinc-200">Notifications</h4>
                      <span className="text-[10px] bg-violet-500/20 text-violet-400 font-semibold px-2 py-0.5 rounded-full">New</span>
                    </div>
                    <div className="space-y-2.5 max-h-60 overflow-y-auto text-xs">
                      <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/40">
                        <div className="flex items-center gap-2 font-semibold text-zinc-200">
                          <Flame className="h-4 w-4 text-orange-500" />
                          <span>7-Day Streak Achieved!</span>
                        </div>
                        <div className="text-zinc-400 mt-1">Keep learning daily to increase your progress.</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/40">
                        <div className="flex items-center gap-2 font-semibold text-zinc-200">
                          <Rocket className="h-4 w-4 text-violet-500" />
                          <span>Next.js Mastery Updated</span>
                        </div>
                        <div className="text-zinc-400 mt-1">A new lecture has been added to the syllabus.</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Message section */}
            <div className="relative">
              <button 
                onClick={() => {
                  setIsMessagesOpen(!isMessagesOpen);
                  setIsNotificationsOpen(false);
                }}
                className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60 transition-colors relative"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-violet-500" />
              </button>

              <AnimatePresence>
                {isMessagesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-80 rounded-2xl border border-zinc-800 bg-zinc-900/95 backdrop-blur-md p-4 shadow-2xl z-50 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-2">
                      <h4 className="font-bold text-sm text-zinc-200">Messages</h4>
                      <span className="text-[10px] bg-violet-500/20 text-violet-400 font-semibold px-2 py-0.5 rounded-full">New</span>
                    </div>
                    <div className="space-y-2.5 max-h-60 overflow-y-auto text-xs">
                      <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/40">
                        <div className="flex items-center gap-2 font-semibold text-zinc-200">
                          <MessageSquare className="h-4 w-4 text-violet-400" />
                          <span>Rahul (Instructor)</span>
                        </div>
                        <div className="text-zinc-400 mt-1">Great work on the Bento grid component! Keep it up.</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/40">
                        <div className="flex items-center gap-2 font-semibold text-zinc-200">
                          <MessageSquare className="h-4 w-4 text-violet-400" />
                          <span>System Support</span>
                        </div>
                        <div className="text-zinc-400 mt-1">Your query has been resolved by our support team.</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Avatar */}
            <div className="flex items-center gap-3 border-l border-zinc-800/60 pl-4">
              <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center font-bold text-sm text-zinc-100 shadow-md">
                VM
              </div>
              <div className="hidden lg:block">
                <div className="text-sm font-semibold text-zinc-200">Vishal Maurya</div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Student</div>
              </div>
            </div>

          </div>
        </header>

        {/* Dashboard Panels */}
        <main className="flex-1 p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            
            {/* Tab: Dashboard */}
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <BentoGrid>
                  {/* Streak and Welcome */}
                  <HeroTile />
                  
                  {/* Contribution Activity Graph */}
                  <ActivityTile />

                  {/* Course Cards header */}
                  <div className="col-span-full flex items-center justify-between pt-2">
                    <div>
                      <h2 className="text-xl font-bold text-zinc-200">My Courses</h2>
                      <p className="text-xs text-zinc-400">Continue where you left off</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('courses')}
                      className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1"
                    >
                      View All Courses →
                    </button>
                  </div>

                  {/* Render up to 4 courses in Bento Grid */}
                  {courses.slice(0, 4).map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </BentoGrid>
              </motion.div>
            )}

            {/* Tab: Courses */}
            {activeTab === 'courses' && (
              <motion.div
                key="courses"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Search input for mobile */}
                <div className="relative sm:hidden w-full">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 w-full rounded-xl border border-zinc-800 bg-zinc-900/40 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-zinc-200"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-extrabold text-zinc-100">Course Syllabus</h2>
                    <p className="text-zinc-400 text-sm">Enroll and track development checkpoints</p>
                  </div>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-zinc-100 shadow-lg hover:shadow-violet-600/20 transition-all shrink-0 active:scale-95"
                  >
                    <Plus className="h-4 w-4" /> Add Course
                  </button>
                </div>

                {filteredCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredCourses.map((course) => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                ) : (
                  <div className="py-20 text-center border border-dashed border-zinc-800 rounded-3xl space-y-3">
                    <p className="text-zinc-400 text-sm font-medium">No courses found matching "{searchQuery}"</p>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-xs font-semibold text-violet-400 hover:underline"
                    >
                      Clear search filter
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Tab: Analytics */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-extrabold text-zinc-100">Performance Metrics</h2>
                  <p className="text-zinc-400 text-sm">Analyze your learning habits and course statistics</p>
                </div>

                {/* Analytical cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-sm shadow-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-xs uppercase font-bold tracking-wider">Completion Rate</span>
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-black text-zinc-100">65%</div>
                      <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                        <span>+5.2%</span> from last week
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-sm shadow-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-xs uppercase font-bold tracking-wider">Weekly Time</span>
                      <Clock className="h-4 w-4 text-violet-400" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-black text-zinc-100">14.5 hrs</div>
                      <div className="text-[10px] text-violet-400 font-semibold flex items-center gap-1">
                        <span>Daily average: 2.1 hrs</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-sm shadow-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 text-xs uppercase font-bold tracking-wider">Rank Status</span>
                      <Award className="h-4 w-4 text-amber-400" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-black text-zinc-100">Pro Code Cadet</div>
                      <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Top 12% globally</div>
                    </div>
                  </div>
                </div>

                {/* SVG progression chart */}
                <div className="p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-sm shadow-xl space-y-4">
                  <h3 className="font-bold text-zinc-200 text-sm">Monthly Progress (XP Accrued)</h3>
                  <div className="w-full h-64 bg-zinc-950/60 border border-zinc-900 rounded-2xl p-4 flex items-end relative">
                    {/* Vertical grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                      <div className="border-b border-zinc-900 w-full h-0 text-[9px] text-zinc-600 font-semibold text-right">3000 XP</div>
                      <div className="border-b border-zinc-900 w-full h-0 text-[9px] text-zinc-600 font-semibold text-right">2000 XP</div>
                      <div className="border-b border-zinc-900 w-full h-0 text-[9px] text-zinc-600 font-semibold text-right">1000 XP</div>
                      <div className="w-full h-0 text-[9px] text-zinc-600 font-semibold text-right">0 XP</div>
                    </div>

                    {/* SVG Line path for progress */}
                    <svg className="absolute inset-0 w-full h-full p-4 pointer-events-none overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Gradient fill */}
                      <path d="M0,200 L50,180 L120,150 L200,165 L300,110 L400,60 L500,20 L500,200 Z" fill="url(#chart-grad)" />
                      {/* Curve line */}
                      <path d="M0,200 Q25,190 50,180 T120,150 T200,165 T300,110 T400,60 T500,20" fill="none" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
                    </svg>

                    {/* X axis labels */}
                    <div className="w-full flex justify-between text-[10px] text-zinc-500 font-semibold px-2 z-10">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                      <span>Jul</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab: Settings */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-extrabold text-zinc-100">Workspace Settings</h2>
                  <p className="text-zinc-400 text-sm">Check database status and customize dashboard preferences</p>
                </div>

                {/* Supabase status check */}
                <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-sm shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-zinc-200 text-sm flex items-center gap-2">
                      <Database className="h-4.5 w-4.5 text-violet-400" />
                      Database Diagnostics
                    </h3>
                    {supabase ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        Connected
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                        Local Fallback
                      </span>
                    )}
                  </div>
                  
                  <div className="text-xs text-zinc-400 space-y-2 leading-relaxed">
                    <p>
                      <strong>Supabase status:</strong> {supabase ? 'Your project is successfully querying real Supabase instances.' : 'Your project is running in offline demo mode. Mock data is being injected.'}
                    </p>
                    <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/60 text-zinc-300 font-mono space-y-1">
                      <div>NEXT_PUBLIC_SUPABASE_URL = {process.env.NEXT_PUBLIC_SUPABASE_URL || 'NOT_FOUND'}</div>
                      <div>NEXT_PUBLIC_SUPABASE_ANON_KEY = {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '••••••••••••••••' : 'NOT_FOUND'}</div>
                    </div>
                    {!supabase && (
                      <p className="text-amber-400/80 flex items-center gap-1.5 mt-2 bg-amber-500/5 border border-amber-500/10 p-3 rounded-lg">
                        <Sparkles className="h-4 w-4 shrink-0" /> To connect, populate your `.env.local` credentials and restart the dev server.
                      </p>
                    )}
                  </div>
                </div>

                {/* Profile Form mock */}
                <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-sm shadow-xl space-y-4">
                  <h3 className="font-bold text-zinc-200 text-sm">Profile Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5">
                      <label className="text-zinc-400 font-semibold">First Name</label>
                      <input 
                        type="text" 
                        value="Vishal"
                        disabled
                        className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 cursor-not-allowed"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-zinc-400 font-semibold">Last Name</label>
                      <input 
                        type="text" 
                        value="Maurya"
                        disabled
                        className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>

      {/* Add Course Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <h3 className="font-bold text-zinc-100 text-lg">Add New Course</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-zinc-500 hover:text-zinc-300 text-sm font-semibold"
                >
                  Cancel
                </button>
              </div>

              <form onSubmit={handleAddCourse} className="space-y-4 text-sm">
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">Course Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mastering Web Design"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">Initial Progress (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newProgress}
                    onChange={(e) => setNewProgress(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">Select Icon Category</label>
                  <div className="grid grid-cols-4 gap-3">
                    {['Code', 'Rocket', 'FileCode', 'Sparkles'].map((icon) => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setNewIcon(icon)}
                        className={`py-2 rounded-xl border text-xs font-semibold capitalize transition-all ${
                          newIcon === icon
                            ? 'bg-violet-600 border-violet-500 text-zinc-100'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        {icon === 'FileCode' ? 'File' : icon}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-zinc-100 font-bold shadow-lg hover:shadow-violet-600/20 transition-all"
                >
                  Create Course
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
