import React, { useState } from 'react';
import { Bell, ChevronRight, Calendar, AlertCircle, FileText, Sparkles, ExternalLink } from 'lucide-react';

export default function AnnouncementsTicker() {
  const [activeCategory, setActiveCategory] = useState('all');

  const announcements = [
    {
      id: 1,
      category: 'exam',
      badge: 'URGENT',
      badgeColor: 'bg-rose-100 text-rose-700 border-rose-200',
      title: 'Fall Semester End-Term Examination Schedule & Hall Tickets Published',
      date: 'Aug 22, 2026',
      desc: 'All undergraduate and postgraduate students can download their digital hall ticket using their Admission Number.',
      link: '#services'
    },
    {
      id: 2,
      category: 'admissions',
      badge: 'NEW',
      badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      title: 'Academic Year 2026-27 Merit Scholarship Applications Open',
      date: 'Aug 20, 2026',
      desc: 'Students with CGPA 8.5+ can submit online scholarship applications before September 15 via the Student ERP.',
      link: '#services'
    },
    {
      id: 3,
      category: 'events',
      badge: 'EVENT',
      badgeColor: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      title: 'EDUMA National AI & Robotics Hackathon 2026 Registration',
      date: 'Aug 18, 2026',
      desc: 'Annual 48-hour hackathon with cash prizes over $25,000. Form your student teams now!',
      link: '#features'
    },
    {
      id: 4,
      category: 'academic',
      badge: 'CIRCULAR',
      badgeColor: 'bg-amber-100 text-amber-700 border-amber-200',
      title: 'Mandatory 75% Biometric Attendance Policy for Midterm Eligibility',
      date: 'Aug 15, 2026',
      desc: 'Check your real-time attendance percentage through your student portal profile before Friday.',
      link: '#login'
    }
  ];

  const filteredAnnouncements = activeCategory === 'all' 
    ? announcements 
    : announcements.filter(a => a.category === activeCategory);

  return (
    <section id="notices" className="w-full max-w-6xl mx-auto my-12 px-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/50 relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-1/4 w-80 h-32 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold">
              <Bell className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display">
                  Official Campus Circulars & Live Notices
                </h3>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Real-time official announcements, exam updates, and academic notifications
              </p>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'All Updates' },
              { id: 'exam', label: 'Examinations' },
              { id: 'admissions', label: 'Scholarships' },
              { id: 'events', label: 'Hackathons' },
              { id: 'academic', label: 'Circulars' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {filteredAnnouncements.map((item) => (
            <div 
              key={item.id}
              className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:bg-white hover:border-brand-200 hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-brand-primary transition leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400 font-mono">Ref: EDUMA-PUB-2026-{item.id}</span>
                <a 
                  href={item.link} 
                  className="font-bold text-brand-primary hover:text-brand-deep flex items-center gap-1 group-hover:translate-x-0.5 transition"
                >
                  <span>Read Full Circular</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
