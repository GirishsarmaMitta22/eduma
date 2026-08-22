import React, { useState } from 'react';
import { Mail, CheckCircle2, X, ArrowRight, ShieldCheck, RefreshCw, IdCard } from 'lucide-react';

export default function ForgotPasswordModal({ isOpen, onClose, showToast }) {
  const [identifier, setIdentifier] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || identifier.trim().length < 3) {
      setError('Please enter your valid Admission Number or registered email');
      return;
    }
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      showToast({
        type: 'success',
        title: 'Recovery Instructions Dispatched',
        message: `Temporary OTP & reset instructions dispatched for ${identifier}.`
      });
    }, 800);
  };

  const handleReset = () => {
    setIsSent(false);
    setIdentifier('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative overflow-hidden transition-all scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {isSent ? (
          <div className="text-center py-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              Verification Code Sent!
            </h3>
            <p className="text-sm text-slate-600 mt-2 mb-6 leading-relaxed">
              A secure 6-digit OTP and reset link have been dispatched to the registered mobile and email linked with <span className="font-semibold text-slate-800 font-mono">{identifier}</span>.
            </p>
            <div className="p-3.5 bg-slate-50 rounded-xl text-xs text-slate-500 mb-6 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>OTP valid for 15 minutes</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full py-3 rounded-xl bg-brand-primary hover:bg-brand-hover text-white text-sm font-semibold shadow-md transition"
            >
              Return to Login
            </button>
          </div>
        ) : (
          <div>
            <div className="w-12 h-12 bg-brand-50 text-brand-primary rounded-2xl flex items-center justify-center mb-4">
              <IdCard className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              Reset Your Credentials
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-6 leading-relaxed">
              Enter your assigned Admission Number or registered institutional email to receive a password reset link or SMS OTP.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Admission No. or Registered Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <IdCard className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. EDM-2026-8842 or name@eduma.edu"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-100 text-sm text-slate-900 outline-none transition uppercase"
                  />
                </div>
                {error && <p className="mt-1 text-xs text-rose-500 font-medium">{error}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-brand-primary hover:bg-brand-hover text-white text-sm font-semibold shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Dispatching OTP...</span>
                  </>
                ) : (
                  <>
                    <span>Send Verification Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
