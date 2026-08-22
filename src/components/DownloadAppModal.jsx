import React from 'react';
import { Smartphone, X, QrCode, CheckCircle2, Download } from 'lucide-react';

export default function DownloadAppModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative overflow-hidden transition-all scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-14 h-14 bg-brand-50 text-brand-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-7 h-7" />
          </div>

          <h3 className="text-xl font-bold text-slate-900 font-display">
            Download EDUMA Mobile App
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-6 leading-relaxed">
            Access your courses, attendance, exam hall tickets, and AI tutor on the go.
          </p>

          {/* QR Code Demo Box */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 inline-block mb-6 shadow-2xs">
            <div className="w-36 h-36 bg-white rounded-xl border border-slate-200 p-2 flex flex-col items-center justify-center mx-auto">
              <QrCode className="w-28 h-28 text-slate-800" />
            </div>
            <div className="text-[11px] font-semibold text-slate-600 mt-2">
              Scan with your phone camera
            </div>
          </div>

          {/* App Store Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button
              onClick={() => {
                alert('Redirecting to Google Play Store (EDUMA Student App)...');
                onClose();
              }}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-md transition cursor-pointer"
            >
              <svg className="w-4 h-4 fill-emerald-400" viewBox="0 0 24 24">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a2.38 2.38 0 0 1-.61-1.636V3.45c0-.623.224-1.2.61-1.636zM15.207 13.414l2.586 2.586-12.01 6.933 9.424-9.519zm0-2.828L5.783 1.067l12.01 6.933-2.586 2.586zm1.414 1.414l3.779-2.182a1.5 1.5 0 0 1 0 2.597l-3.779 2.185-1.414-1.414 1.414-1.186z"/>
              </svg>
              <span>Google Play</span>
            </button>

            <button
              onClick={() => {
                alert('Redirecting to Apple App Store (EDUMA Student App)...');
                onClose();
              }}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-md transition cursor-pointer"
            >
              <svg className="w-4 h-4 fill-cyan-400" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.74 1.04-1.77.92-2.81-.9.04-2 .6-2.65 1.36-.57.65-1.06 1.71-.93 2.73 1.02.08 2.05-.53 2.66-1.28z"/>
              </svg>
              <span>App Store</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Biometric Fingerprint & Face ID Supported</span>
          </div>
        </div>
      </div>
    </div>
  );
}
