import React from 'react';
import edumaLogo from '../assets/eduma-logo.jpg';
import { 
  ShieldCheck, 
  Award, 
  Lock, 
  Smartphone, 
  ExternalLink, 
  Heart, 
  Globe,
  CheckCircle2
} from 'lucide-react';

export default function CampusFooter() {
  return (
    <footer className="w-full bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800 relative z-10">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Accreditation & Security Trust Badges Bar */}
        <div className="pb-12 mb-12 border-b border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <ShieldCheck className="w-6 h-6 text-cyan-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">ISO/IEC 27001</div>
              <div className="text-[11px] text-slate-400">Information Security Certified</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <Award className="w-6 h-6 text-amber-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">NAAC A++ Accredited</div>
              <div className="text-[11px] text-slate-400">Highest Institutional Rating</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">NEP 2020 Aligned</div>
              <div className="text-[11px] text-slate-400">Choice-Based Credit System</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <Lock className="w-6 h-6 text-purple-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">256-Bit SSL Encrypted</div>
              <div className="text-[11px] text-slate-400">Protected Student Data</div>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Info (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-2xl shadow-xs">
                <img src={edumaLogo} alt="EDUMA Logo" className="h-10 w-auto object-contain" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white font-display">EDUMA</span>
                <p className="text-[11px] text-cyan-400 font-bold uppercase tracking-wider">For Future Education</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Empowering students, researchers, and global faculty with unified smart learning management, AI study assistants, and cloud campus ERP solutions.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#android" className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition">
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                <span>Google Play</span>
              </a>
              <a href="#ios" className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition">
                <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                <span>App Store</span>
              </a>
            </div>
          </div>

          {/* Column 1: Portals */}
          <div className="text-xs space-y-2.5">
            <div className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Academic Portals</div>
            <div><a href="#services" className="hover:text-white transition">Student ERP & Grades</a></div>
            <div><a href="#services" className="hover:text-white transition">Exam Hall Tickets</a></div>
            <div><a href="#services" className="hover:text-white transition">Digital Research Library</a></div>
            <div><a href="#services" className="hover:text-white transition">Fee Payment Desk</a></div>
            <div><a href="#services" className="hover:text-white transition">Hostel & Bus Tracker</a></div>
          </div>

          {/* Column 2: Governance & Student Welfare */}
          <div className="text-xs space-y-2.5">
            <div className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Campus Welfare</div>
            <div><a href="#helpdesk" className="hover:text-white transition">Anti-Ragging Squad</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Student Grievance Cell</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Internal Complaints Committee</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Merit Scholarships Cell</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Campus Placement Office</a></div>
          </div>

          {/* Column 3: Support */}
          <div className="text-xs space-y-2.5">
            <div className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Help & Contact</div>
            <div><a href="#helpdesk" className="hover:text-white transition">IT Helpdesk Support</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Admission No. Verification</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Password & PIN Reset</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Campus Map & Bus Routes</a></div>
            <div><a href="#helpdesk" className="hover:text-white transition">Privacy Policy & Terms</a></div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} EDUMA Smart Learning Systems. All academic rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="#privacy" className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-slate-300">Terms of Service</a>
            <span>•</span>
            <a href="#security" className="hover:text-slate-300">Cyber Security</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
