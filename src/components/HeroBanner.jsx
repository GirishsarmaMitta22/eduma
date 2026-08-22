import React from 'react';
import { Sparkles, GraduationCap, Users, BookOpen, ShieldCheck, Award } from 'lucide-react';
import edumaLogo from '../assets/eduma-logo.jpg';

export default function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary via-brand-600 to-brand-900 p-8 sm:p-12 text-white shadow-2xl flex flex-col justify-between min-h-[580px]">
      {/* Decorative ambient background shapes */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-indigo-400/25 blur-3xl pointer-events-none"></div>

      {/* Subtle background grid pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', 
          backgroundSize: '24px 24px' 
        }}
      ></div>

      {/* Top Header / Brand Logo showcase */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-xs font-semibold tracking-wide text-white mb-6">
          <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-spin-slow" />
          <span>Next-Gen Smart Learning Ecosystem</span>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="p-2.5 bg-white/95 rounded-2xl shadow-lg shadow-black/10 backdrop-blur-sm border border-white/40 group transition-transform duration-300 hover:scale-105">
            <img 
              src={edumaLogo} 
              alt="EDUMA Logo" 
              className="h-14 sm:h-16 w-auto object-contain drop-shadow-sm" 
            />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">
              EDUMA
            </h1>
            <p className="text-cyan-200 text-xs sm:text-sm font-medium tracking-wider uppercase">
              For Future Education
            </p>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mt-4 leading-tight font-display">
          Unlock your true potential with intelligent learning.
        </h2>
        <p className="mt-3 text-indigo-100 text-sm sm:text-base leading-relaxed max-w-md">
          Join thousands of learners and top educators collaborating on interactive courses, live problem-solving, and AI-tailored study roadmaps.
        </p>
      </div>

      {/* Key feature pills */}
      <div className="relative z-10 my-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
          <div className="p-2 rounded-lg bg-cyan-400/20 text-cyan-300">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <div className="font-semibold text-white">Adaptive AI Tutoring</div>
            <div className="text-indigo-200 text-[11px]">Personalized pace & depth</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
          <div className="p-2 rounded-lg bg-emerald-400/20 text-emerald-300">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <div className="font-semibold text-white">500+ Verified Courses</div>
            <div className="text-indigo-200 text-[11px]">STEM, Humanities & Tech</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
          <div className="p-2 rounded-lg bg-amber-400/20 text-amber-300">
            <Users className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <div className="font-semibold text-white">Live Smart Classrooms</div>
            <div className="text-indigo-200 text-[11px]">Real-time collaborative labs</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
          <div className="p-2 rounded-lg bg-purple-400/20 text-purple-300">
            <Award className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <div className="font-semibold text-white">Certified Badges</div>
            <div className="text-indigo-200 text-[11px]">Globally accredited proof</div>
          </div>
        </div>
      </div>

      {/* Bottom Live Metrics & Social Proof */}
      <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
        <div className="flex -space-x-2 overflow-hidden">
          <img className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-primary" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Avatar" />
          <img className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-primary" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Avatar" />
          <img className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-primary" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Avatar" />
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400 text-slate-900 font-bold text-xs ring-2 ring-brand-primary">
            +50k
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs font-semibold text-white flex items-center justify-end gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-300 inline" /> 100% Secure Portal
          </div>
          <div className="text-[11px] text-indigo-200">ISO/IEC 27001 Certified</div>
        </div>
      </div>
    </div>
  );
}
