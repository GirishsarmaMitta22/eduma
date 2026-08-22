import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import edumaLogo from '../assets/eduma-logo.jpg';
import { 
  LogOut, 
  BookOpen, 
  Video, 
  Award, 
  Calendar, 
  Clock, 
  Flame, 
  Sparkles, 
  TrendingUp, 
  Bell, 
  Search, 
  CheckCircle, 
  ArrowUpRight,
  GraduationCap,
  School,
  FileText,
  IdCard,
  QrCode,
  Download
} from 'lucide-react';

export default function DashboardView({ user, onLogout }) {
  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  const isStudent = user.role === 'student';

  const courses = isStudent ? [
    {
      id: 1,
      title: 'Neural Networks & Deep Learning',
      instructor: 'Prof. Sarah Chen',
      progress: 74,
      nextLesson: 'Backpropagation in Multi-Layer Perceptrons',
      tag: 'AI & Data',
      color: 'from-blue-500 to-indigo-600',
      badgeColor: 'bg-blue-50 text-blue-700'
    },
    {
      id: 2,
      title: 'Distributed Systems & Cloud Architecture',
      instructor: 'Dr. Michael Hayes',
      progress: 48,
      nextLesson: 'Consensus Protocols (Raft vs Paxos)',
      tag: 'Computer Science',
      color: 'from-purple-500 to-indigo-600',
      badgeColor: 'bg-purple-50 text-purple-700'
    },
    {
      id: 3,
      title: 'Calculus & Optimization for Robotics',
      instructor: 'Prof. Elena Rostova',
      progress: 92,
      nextLesson: 'Lagrangian Multipliers & Convex Hulls',
      tag: 'Applied Mathematics',
      color: 'from-emerald-500 to-teal-600',
      badgeColor: 'bg-emerald-50 text-emerald-700'
    }
  ] : [
    {
      id: 1,
      title: 'CS-401: Advanced Artificial Intelligence',
      studentsEnrolled: 142,
      nextSession: 'Today at 3:30 PM',
      pendingGrading: 18,
      tag: 'Active Lecture',
      color: 'from-blue-500 to-indigo-600',
      badgeColor: 'bg-blue-50 text-blue-700'
    },
    {
      id: 2,
      title: 'DS-204: Statistical Machine Learning',
      studentsEnrolled: 98,
      nextSession: 'Tomorrow at 10:00 AM',
      pendingGrading: 6,
      tag: 'Seminar',
      color: 'from-purple-500 to-indigo-600',
      badgeColor: 'bg-purple-50 text-purple-700'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-800 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-white rounded-xl shadow-xs border border-slate-200">
              <img src={edumaLogo} alt="EDUMA" className="h-9 w-auto object-contain" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-900 font-display tracking-tight">EDUMA</span>
              <span className="ml-2 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-primary border border-brand-200/60 hidden sm:inline font-mono">
                {user.admissionNo || 'ID: EDM-2026-8842'}
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center max-w-md w-full mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={isStudent ? "Search courses, lecture slides, notes, assignments..." : "Search students, grade sheets, syllabi..."}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100/80 hover:bg-slate-100 focus:bg-white rounded-full border border-slate-200/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-100 outline-none transition"
              />
            </div>
          </div>

          {/* Actions & Profile */}
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
            </button>

            <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-brand-primary"
              />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-slate-800 leading-tight">{user.name}</div>
                <div className="text-[11px] text-slate-500 font-mono">{user.admissionNo || 'EDM-2026-8842'}</div>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="ml-2 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200/60 transition cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6">
        {/* Welcome Banner with ID Card Highlight */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-primary via-brand-600 to-indigo-800 text-white p-6 sm:p-10 shadow-xl">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span>Verified {isStudent ? 'Student Account' : 'Faculty Member'} • {user.admissionNo || 'EDM-2026-8842'}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-display">
                Welcome, {user.name}! 👋
              </h2>
              <p className="mt-2 text-indigo-100 text-sm sm:text-base max-w-xl">
                {isStudent
                  ? `Department: ${user.department || 'Computer Science & Engineering'}. You have 2 scheduled lectures today and 1 lab exam pending.`
                  : `Department: ${user.department || 'Faculty of AI'}. 34 students submitted assignments and your next lecture is at 3:30 PM.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button className="px-4 py-2.5 rounded-xl bg-white/15 border border-white/30 text-white font-semibold text-xs sm:text-sm hover:bg-white/25 transition flex items-center gap-2 backdrop-blur-sm">
                <QrCode className="w-4 h-4 text-cyan-300" />
                <span>Digital Smart Card</span>
              </button>
              <button className="px-5 py-2.5 rounded-xl bg-white text-brand-primary font-bold text-xs sm:text-sm shadow-md hover:bg-slate-50 transition flex items-center gap-2">
                <Video className="w-4 h-4 text-brand-primary" />
                <span>{isStudent ? 'Join Live Lecture' : 'Start Live Classroom'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 font-display">{isStudent ? '4' : '3'}</div>
              <div className="text-xs text-slate-500 font-medium">{isStudent ? 'Enrolled Courses' : 'Active Classes'}</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 font-display">94.8%</div>
              <div className="text-xs text-slate-500 font-medium">Semester Attendance</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 font-display">{isStudent ? '3.89' : '4.95/5'}</div>
              <div className="text-xs text-slate-500 font-medium">{isStudent ? 'Current CGPA (A+)' : 'Faculty Rating'}</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 font-display">{isStudent ? '32.4 hrs' : '180+'}</div>
              <div className="text-xs text-slate-500 font-medium">{isStudent ? 'Monthly LMS Hours' : 'Students Enrolled'}</div>
            </div>
          </div>
        </div>

        {/* Content Section: Active Courses & Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Courses List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-brand-primary" />
                <span>{isStudent ? 'Current Enrolled Courses' : 'Taught Course Modules'}</span>
              </h3>
              <button className="text-xs font-semibold text-brand-primary hover:underline flex items-center gap-1">
                View Full Syllabus <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {courses.map((course) => (
                <div 
                  key={course.id} 
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:shadow-md transition group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${course.badgeColor}`}>
                        {course.tag}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base mt-2 group-hover:text-brand-primary transition">
                        {course.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {isStudent ? `Instructor: ${course.instructor}` : `${course.studentsEnrolled} Enrolled • ${course.pendingGrading} to grade`}
                      </p>
                    </div>
                    {isStudent && (
                      <span className="text-xs font-bold text-brand-primary bg-brand-50 px-2.5 py-1 rounded-xl">
                        {course.progress}% Completed
                      </span>
                    )}
                  </div>

                  {isStudent ? (
                    <div className="mt-4">
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-brand-primary to-cyan-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                        <span className="truncate max-w-[280px]">Next: {course.nextLesson}</span>
                        <button className="text-brand-primary font-semibold hover:underline">Resume Module &rarr;</button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Session: <strong className="text-slate-800">{course.nextSession}</strong></span>
                      <button className="px-3 py-1.5 rounded-lg bg-brand-primary text-white font-semibold text-xs hover:bg-brand-hover transition">
                        Enter Lecture Hall
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: AI Tutor & Schedule */}
          <div className="space-y-6">
            {/* AI Tutor Card */}
            <div className="bg-gradient-to-br from-indigo-900 via-brand-900 to-slate-900 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>EDUMA AI Academic Companion</span>
              </div>
              <h4 className="text-base font-bold font-display">Need instant doubt clearance?</h4>
              <p className="text-xs text-slate-300 mt-1 mb-4 leading-relaxed">
                Ask questions from your course curriculum, summarize textbook chapters, or generate practice exam sets.
              </p>

              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Generate 5 practice MCQs for neural nets..."
                  className="w-full pl-3 pr-20 py-2.5 text-xs rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:bg-white/20 focus:border-cyan-300 transition"
                />
                <button className="absolute right-1.5 top-1.5 px-3 py-1 bg-cyan-400 text-slate-900 rounded-lg text-xs font-bold hover:bg-cyan-300 transition cursor-pointer">
                  Ask AI
                </button>
              </div>
            </div>

            {/* Today's Schedule Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
              <h4 className="text-sm font-bold text-slate-900 font-display flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-brand-primary" />
                <span>Academic Schedule</span>
              </h4>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-center px-2 py-1 bg-white rounded-lg border border-slate-200 text-xs font-bold text-brand-primary">
                    10:00<br/><span className="text-[10px] text-slate-400 font-normal">AM</span>
                  </div>
                  <div className="text-xs">
                    <div className="font-bold text-slate-800">Deep Learning Lab Session</div>
                    <div className="text-slate-500 text-[11px]">Virtual Lab Room #4 • Prof. Sarah Chen</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-center px-2 py-1 bg-white rounded-lg border border-slate-200 text-xs font-bold text-indigo-600">
                    02:30<br/><span className="text-[10px] text-slate-400 font-normal">PM</span>
                  </div>
                  <div className="text-xs">
                    <div className="font-bold text-slate-800">Peer Code Review & Project Sprint</div>
                    <div className="text-slate-500 text-[11px]">Online Collaboration Hub</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
