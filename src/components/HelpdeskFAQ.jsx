import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock, 
  MapPin,
  IdCard,
  ShieldAlert
} from 'lucide-react';

export default function HelpdeskFAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      q: 'Where do I find my assigned Admission Number / Student ID?',
      a: 'Your Admission Number is printed on your official University Admission Letter, College Fee Receipt, and Smart Student RFID ID Card (Format: EDM-YYYY-XXXX, e.g. EDM-2026-8842). You can also contact the Campus Registrar Desk.'
    },
    {
      q: 'What should I do if my Admission Number or Password is not working?',
      a: 'First check caps-lock and ensure you entered the exact Admission Number format (e.g. EDM-2026-8842). If you forgot your password, click "Forgot Password / PIN" on the login card to receive a reset OTP on your registered phone/email.'
    },
    {
      q: 'How do newly admitted students activate their EDUMA portal access?',
      a: 'Click "Activate / Register Account" on the login screen, select Student role, enter your allotted Admission Number, name, and registered email. Set a strong password to instantly activate your digital dashboard.'
    },
    {
      q: 'Can I access EDUMA on mobile or tablets?',
      a: 'Yes! EDUMA is fully responsive on all mobile browsers and also available via the official EDUMA Campus App on Android (Google Play) and iOS (Apple App Store) with biometric fingerprint/face login support.'
    },
    {
      q: 'How do I download my official semester fee receipt for tax or loan purposes?',
      a: 'Log into your student portal, navigate to the "Smart Fee Desk & Receipts" section, select the desired academic semester, and click "Download Tax Invoice PDF" which includes official digital signatures and QR verification.'
    }
  ];

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="helpdesk" className="w-full max-w-6xl mx-auto my-16 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: FAQ Accordion (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Frequently Asked Questions
              </h3>
              <p className="text-xs text-slate-500">
                Quick answers regarding admission ID, passwords, and portal access
              </p>
            </div>
          </div>

          {/* Search bar within FAQ */}
          <div className="relative my-4">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search help topics (e.g. admission number, fee, password)..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-100 outline-none transition"
            />
          </div>

          {/* Accordion list */}
          <div className="space-y-3 mt-4">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-brand-primary/40 bg-brand-50/20' : 'border-slate-200/80 bg-slate-50/50 hover:bg-slate-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-brand-primary flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: 24/7 Campus IT Support Desk (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-brand-primary to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none"></div>

            <h3 className="text-xl font-bold font-display flex items-center gap-2">
              <Phone className="w-5 h-5 text-cyan-300" />
              <span>Campus IT & Helpdesk</span>
            </h3>
            <p className="text-xs text-indigo-100 mt-1 mb-6 leading-relaxed">
              Our technical support team is available 24/7 for students, faculty, and administrative staff.
            </p>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
                <Phone className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-indigo-200 font-medium">Toll-Free Campus Helpline</div>
                  <div className="font-bold text-white font-mono text-sm">+1 (800) 555-EDUMA / 1800-425-3386</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
                <Mail className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-indigo-200 font-medium">Official IT Support Email</div>
                  <div className="font-bold text-white font-mono">support@eduma.edu / itdesk@campus.edu</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
                <MapPin className="w-4 h-4 text-amber-300 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-indigo-200 font-medium">Physical Helpdesk Location</div>
                  <div className="font-bold text-white">Central Technology Center, Ground Floor (Block-B)</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
                <Clock className="w-4 h-4 text-purple-300 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-indigo-200 font-medium">Office Walk-in Hours</div>
                  <div className="font-bold text-white">Monday – Saturday: 08:30 AM – 06:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
