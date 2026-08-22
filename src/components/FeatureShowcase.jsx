import React from 'react';
import { 
  Sparkles, 
  Brain, 
  QrCode, 
  Video, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2,
  Cpu,
  Smartphone,
  BarChart3
} from 'lucide-react';

export default function FeatureShowcase() {
  return (
    <section id="features" className="w-full max-w-6xl mx-auto my-16 px-4">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-primary text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
          <span>Next-Generation Learning Infrastructure</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight">
          Why Top Universities Choose EDUMA
        </h2>
        <p className="text-slate-500 text-xs sm:text-base mt-2 leading-relaxed">
          Engineered to give students, professors, and academic administrators an ultra-fast, intelligent, and seamless campus workflow.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Bento 1: Adaptive AI (7 cols) */}
        <div className="md:col-span-7 bg-gradient-to-br from-brand-primary via-brand-600 to-indigo-900 rounded-3xl p-8 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700"></div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-semibold text-cyan-200 mb-4">
              <Brain className="w-3.5 h-3.5" />
              <span>AI Learning Companion</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display leading-snug">
              Adaptive Learning Roadmaps Tailored to Every Student
            </h3>
            <p className="text-indigo-100 text-xs sm:text-sm mt-3 leading-relaxed max-w-lg">
              Our neural curriculum engine identifies conceptual bottlenecks in assignments and generates personalized revision summaries, sample quizzes, and video modules.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-cyan-300 font-display">99.4%</div>
              <div className="text-[10px] sm:text-xs text-indigo-100 mt-0.5">Doubt Accuracy</div>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-emerald-300 font-display">3.4x</div>
              <div className="text-[10px] sm:text-xs text-indigo-100 mt-0.5">Faster Revision</div>
            </div>
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-amber-300 font-display">24/7</div>
              <div className="text-[10px] sm:text-xs text-indigo-100 mt-0.5">AI Availability</div>
            </div>
          </div>
        </div>

        {/* Bento 2: Smart Attendance (5 cols) */}
        <div className="md:col-span-5 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-4">
              <QrCode className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              Smart QR & Biometric Attendance
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
              Geo-fenced dynamic QR codes for lecture halls. Instant real-time calculation of eligibility percentages for midterm exams.
            </p>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/60 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-700">Class Attendance Rate</span>
              <span className="text-emerald-600 font-bold">94.8% (Eligible)</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '94.8%' }}></div>
            </div>
            <div className="text-[11px] text-slate-400">Min. required: 75% • 3 excused medical leaves</div>
          </div>
        </div>

        {/* Bento 3: Live Virtual Lecture Theatres (4 cols) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Interactive Virtual Classrooms
            </h3>
            <p className="text-slate-600 text-xs mt-2 leading-relaxed">
              Ultra-low latency HD video streaming, live in-lecture polls, instant whiteboard code sandboxes, and automated transcripts.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-indigo-600">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Automated AI Lecture Summaries</span>
          </div>
        </div>

        {/* Bento 4: CGPA & Predictive Analytics (4 cols) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              CGPA & Career Predictor
            </h3>
            <p className="text-slate-600 text-xs mt-2 leading-relaxed">
              Simulate semester grades to calculate final GPA, analyze subject-wise trends, and get personalized skill recommendations for placements.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-amber-600">
            <BarChart3 className="w-4 h-4 text-amber-500" />
            <span>Dynamic Goal Tracking Active</span>
          </div>
        </div>

        {/* Bento 5: Enterprise Security & Compliance (4 cols) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Bank-Grade Campus Security
            </h3>
            <p className="text-slate-600 text-xs mt-2 leading-relaxed">
              256-bit end-to-end data encryption, ISO 27001 certified cloud infrastructure, and multi-factor biometric authentication.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-600">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>ISO/IEC 27001 & SOC-2 Compliant</span>
          </div>
        </div>

      </div>
    </section>
  );
}
