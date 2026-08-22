import React, { useState } from 'react';
import HeroBanner from './components/HeroBanner';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import DownloadAppModal from './components/DownloadAppModal';
import DashboardView from './components/DashboardView';
import HelpdeskFAQ from './components/HelpdeskFAQ';
import CampusFooter from './components/CampusFooter';
import Toast from './components/Toast';
import edumaLogo from './assets/eduma-logo.jpg';
import { Smartphone, ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authView, setAuthView] = useState('login'); // 'login' | 'register'
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = ({ type, title, message }) => {
    setToast({ type, title, message });
  };

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    showToast({
      type: 'success',
      title: 'Portal Access Granted',
      message: `Signed in successfully with Admission ID ${userData.admissionNo}.`
    });
  };

  const handleRegister = (userData) => {
    setCurrentUser(userData);
    showToast({
      type: 'success',
      title: 'Account Activated!',
      message: `Welcome to EDUMA, ${userData.name}! Your Admission ID is ${userData.admissionNo}.`
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast({
      type: 'info',
      title: 'Session Ended',
      message: 'You have been safely signed out.'
    });
  };

  // If user is authenticated, render the interactive demo dashboard
  if (currentUser) {
    return (
      <>
        <Toast toast={toast} onClose={() => setToast(null)} />
        <DashboardView user={currentUser} onLogout={handleLogout} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-mesh-gradient flex flex-col relative overflow-x-hidden scroll-smooth">
      {/* Dynamic Animated Ambient Background Blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl pointer-events-none animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-300/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Modals */}
      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        showToast={showToast}
      />

      <DownloadAppModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />

      {/* Header: Left = EDUMA Logo & Name, Right = Download App button ONLY */}
      <header className="sticky top-3 z-40 max-w-6xl w-full mx-auto px-4">
        <div className="glass-card rounded-2xl px-4 sm:px-6 py-3 shadow-lg shadow-black/5 flex items-center justify-between gap-4 border border-white/80">
          {/* Left: EDUMA Logo and Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="p-1.5 bg-white rounded-xl shadow-2xs border border-slate-100 group-hover:scale-105 transition">
              <img src={edumaLogo} alt="EDUMA Logo" className="h-9 w-auto object-contain" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 font-display text-lg sm:text-xl tracking-tight">EDUMA</span>
              <span className="text-[10px] text-brand-primary font-bold uppercase tracking-wider block leading-none">For Future</span>
            </div>
          </a>

          {/* Right: Download App Button ONLY */}
          <div>
            <button
              onClick={() => setIsDownloadModalOpen(true)}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-primary to-brand-600 hover:from-brand-hover hover:to-brand-700 shadow-md shadow-brand-primary/20 hover:shadow-brand-primary/35 transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-cyan-200" />
              <span>Download App</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Landing & Login Section */}
      <main id="login-section" className="w-full max-w-6xl mx-auto px-4 pt-6 sm:pt-10 pb-12 relative z-10">
        <div className="glass-card rounded-[32px] shadow-2xl shadow-brand-primary/10 overflow-hidden border border-white/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[660px]">
            
            {/* Left Column: Brand Hero Showcase */}
            <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
              <HeroBanner />
            </div>

            {/* Right Column: Clean Login Form */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-white/70 backdrop-blur-md">
              <div>
                {/* Mobile-only logo header */}
                <div className="lg:hidden flex items-center gap-3 mb-6 pb-4 border-b border-slate-200/80">
                  <img src={edumaLogo} alt="EDUMA Logo" className="h-10 w-auto object-contain" />
                  <div>
                    <h2 className="font-extrabold text-slate-900 font-display text-lg">EDUMA</h2>
                    <p className="text-[11px] text-brand-primary font-bold uppercase tracking-wider">For Future</p>
                  </div>
                </div>

                {/* Header title */}
                <div className="mb-6">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                    {authView === 'login' ? 'Welcome to EDUMA Learning' : 'Activate Portal Account'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                    {authView === 'login'
                      ? 'Enter your assigned Admission Number and password to access the learning portal'
                      : 'Complete your registration using your allotted student Admission Number'}
                  </p>
                </div>

                {/* Active Form */}
                {authView === 'login' ? (
                  <LoginForm
                    onLogin={handleLogin}
                    onSwitchToRegister={() => setAuthView('register')}
                    onOpenForgotPassword={() => setIsForgotModalOpen(true)}
                    showToast={showToast}
                  />
                ) : (
                  <RegisterForm
                    onRegister={handleRegister}
                    onSwitchToLogin={() => setAuthView('login')}
                    showToast={showToast}
                  />
                )}
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>256-Bit SSL Encrypted Campus Portal</span>
                </div>
                <a href="#helpdesk" className="hover:text-brand-primary font-semibold transition">
                  Helpdesk & FAQs &darr;
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Downstairs Section: FAQs & Campus IT Helpdesk ONLY */}
      <HelpdeskFAQ />

      {/* Footer */}
      <CampusFooter />
    </div>
  );
}
