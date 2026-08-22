import React from 'react';
import { 
  GraduationCap, 
  CreditCard, 
  FileCheck, 
  BookOpen, 
  Briefcase, 
  Bus, 
  ArrowUpRight, 
  ShieldCheck, 
  Sparkles,
  Layers
} from 'lucide-react';

export default function CampusServicesGrid({ onSelectService }) {
  const services = [
    {
      id: 'erp',
      title: 'Student Academic ERP',
      tagline: 'Grades & Academic Credits',
      desc: 'View cumulative CGPA, semester grade sheets, credit audit, and syllabus progression in real-time.',
      icon: <GraduationCap className="w-6 h-6 text-brand-primary" />,
      bgIcon: 'bg-brand-50 border-brand-100',
      badge: 'Active Term',
      badgeColor: 'bg-blue-50 text-blue-700',
      actionText: 'Access ERP'
    },
    {
      id: 'fees',
      title: 'Smart Fee Desk & Receipts',
      tagline: 'Instant Zero-Fee UPI / Cards',
      desc: 'Pay semester tuition, lab dues, exam registration fees, and download instant GST-compliant receipts.',
      icon: <CreditCard className="w-6 h-6 text-emerald-600" />,
      bgIcon: 'bg-emerald-50 border-emerald-100',
      badge: 'Zero Convenience Fee',
      badgeColor: 'bg-emerald-50 text-emerald-700',
      actionText: 'Pay Tuition'
    },
    {
      id: 'exams',
      title: 'Exam Hall Ticket & Results',
      tagline: 'Admit Card & Re-evaluation',
      desc: 'Download digitally signed examination hall tickets, view provisional marks, and apply for re-evaluation.',
      icon: <FileCheck className="w-6 h-6 text-indigo-600" />,
      bgIcon: 'bg-indigo-50 border-indigo-100',
      badge: 'Fall 2026 Ready',
      badgeColor: 'bg-indigo-50 text-indigo-700',
      actionText: 'Get Hall Ticket'
    },
    {
      id: 'library',
      title: 'Digital E-Library & Journals',
      tagline: 'IEEE, Springer & 50k+ E-Books',
      desc: 'Direct remote access to global research repositories, textbook PDFs, ACM digital library, and thesis papers.',
      icon: <BookOpen className="w-6 h-6 text-amber-600" />,
      bgIcon: 'bg-amber-50 border-amber-100',
      badge: '24/7 Remote Access',
      badgeColor: 'bg-amber-50 text-amber-700',
      actionText: 'Search Library'
    },
    {
      id: 'placements',
      title: 'Career & Placement Cell',
      tagline: 'Campus Drives & Internships',
      desc: 'Register for on-campus recruitment drives, build AI-optimized resumes, and practice with mock interview bot.',
      icon: <Briefcase className="w-6 h-6 text-purple-600" />,
      bgIcon: 'bg-purple-50 border-purple-100',
      badge: '180+ Partner Companies',
      badgeColor: 'bg-purple-50 text-purple-700',
      actionText: 'View Job Drives'
    },
    {
      id: 'hostel-transport',
      title: 'Transport & Hostel Services',
      tagline: 'Live GPS Bus Tracking & Mess',
      desc: 'Track university shuttle buses in real-time on live map, view hostel room allocation, and weekly mess menus.',
      icon: <Bus className="w-6 h-6 text-rose-600" />,
      bgIcon: 'bg-rose-50 border-rose-100',
      badge: 'Live GPS Active',
      badgeColor: 'bg-rose-50 text-rose-700',
      actionText: 'Track Bus'
    }
  ];

  return (
    <section id="services" className="w-full max-w-6xl mx-auto my-12 px-4">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/80 text-brand-primary text-xs font-bold uppercase tracking-wider mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Integrated Campus Micro-Portals</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Essential Student & Faculty Services
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Single-sign-on access to all academic, financial, administrative, and campus facilities powered by EDUMA.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Unified Admission ID Authentication</span>
        </div>
      </div>

      {/* Grid of 6 Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((svc) => (
          <div
            key={svc.id}
            className="glass-card rounded-3xl p-6 border border-slate-200/80 hover:border-brand-primary/50 hover:shadow-xl hover:shadow-brand-primary/10 transition-all duration-300 flex flex-col justify-between group bg-white/80"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className={`p-3 rounded-2xl border ${svc.bgIcon} group-hover:scale-110 transition-transform duration-300`}>
                  {svc.icon}
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${svc.badgeColor}`}>
                  {svc.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 font-display group-hover:text-brand-primary transition">
                {svc.title}
              </h3>
              <p className="text-xs font-semibold text-slate-400 mt-0.5">
                {svc.tagline}
              </p>
              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                {svc.desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">SSO Connected</span>
              <a
                href="#login"
                onClick={() => onSelectService(svc.title)}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-deep transition group-hover:translate-x-1"
              >
                <span>{svc.actionText}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
