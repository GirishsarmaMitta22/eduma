import React, { useState } from 'react';
import HeroBanner from './components/HeroBanner';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import DashboardView from './components/DashboardView';
import AnnouncementsTicker from './components/AnnouncementsTicker';
import CampusServicesGrid from './components/CampusServicesGrid';
import FeatureShowcase from './components/FeatureShowcase';
import HelpdeskFAQ from './components/HelpdeskFAQ';
import CampusFooter from './components/CampusFooter';
import Toast from './components/Toast';
import { 
  GraduationCap, 
  School, 
  Layers, 
  Sparkles, 
  Bell, 
  HelpCircle, 
  ChevronDown, 
  ShieldCheck 
} from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authView, setAuthView] = useState('login'); // 'login' | 'register'
  const [role, setRole] = useState('student'); // 'student' | 'educator'
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = ({ type, title, message }) => {
    setToast({ type, title, message });
  };

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    showToast({
      type: 'success',
      title: 'Portal Access Granted',
      message: `Signed in as ${userData.name} (${userData.admissionNo}).`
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

  const handleServiceSelect = (serviceName) => {
    showToast({
      type: 'info',
      title: `${serviceName} Access`,
      message: `Please sign in with your Admission Number to enter ${serviceName}.`
    });
    const loginElem = document.getElementById('login-section');
    if (loginElem) {
      loginElem.scrollIntoView({ behavior: 'smooth' });
    }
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

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        showToast={showToast}
      />

      {/* Top Floating Glass Navigation Header */}
      <header className="sticky top-3 z-40 max-w-6xl w-full mx-auto px-4">
        <div className="glass-card rounded-2xl px-4 sm:px-6 py-3 shadow-lg shadow-black/5 flex items-center justify-between gap-4 border border-white/80">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="p-1.5 bg-white rounded-xl shadow-2xs border border-slate-100 group-hover:scale-105 transition">
              <img src="/eduma-logo.jpg" alt="EDUMA Logo" className="h-8 w-auto object-contain" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 font-display text-base sm:text-lg tracking-tight">EDUMA</span>
              <span className="text-[10px] text-brand-primary font-bold uppercase tracking-wider block leading-none">For Future</span>
            </div>
          </a>

          {/* Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            <a href="#services" className="hover:text-brand-primary transition flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" /> Services
            </a>
            <a href="#notices" className="hover:text-brand-primary transition flex items-center gap-1">
              <Bell className="w-3.5 h-3.5 text-rose-500" /> Notices
            </a>
            <a href="#features" className="hover:text-brand-primary transition flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" /> Technology
            </a>
            <a href="#helpdesk" className="hover:text-brand-primary transition flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" /> Helpdesk
            </a>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-2">
            <a
              href="#login-section"
              onClick={() => setRole('student')}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-brand-primary bg-brand-50 hover:bg-brand-100 border border-brand-200/80 transition flex items-center gap-1.5 cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Portal</span>
            </a>
            <a
              href="#login-section"
              onClick={() => setRole('educator')}
              className="hidden sm:flex px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-brand-primary hover:bg-white/80 border border-slate-200 transition items-center gap-1.5 cursor-pointer"
            >
              <School className="w-3.5 h-3.5" />
              <span>Faculty</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Hero & Auth Section Container */}
      <main id="login-section" className="w-full max-w-6xl mx-auto px-4 pt-6 sm:pt-10 pb-12 relative z-10">
        <div className="glass-card rounded-[32px] shadow-2xl shadow-brand-primary/10 overflow-hidden border border-white/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
            
            {/* Left Column: Hero Showcase */}
            <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
              <HeroBanner />
            </div>

            {/* Right Column: Form Container */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-white/70 backdrop-blur-md">
              <div>
                {/* Mobile-only logo header */}
                <div className="lg:hidden flex items-center gap-3 mb-6 pb-4 border-b border-slate-200/80">
                  <img src="/eduma-logo.jpg" alt="EDUMA Logo" className="h-10 w-auto object-contain" />
                  <div>
                    <h2 className="font-extrabold text-slate-900 font-display text-lg">EDUMA</h2>
                    <p className="text-[11px] text-brand-primary font-bold uppercase tracking-wider">For Future</p>
                  </div>
                </div>

                {/* Header title */}
                <div className="mb-5">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                      {authView === 'login' ? 'Campus Portal Login' : 'Activate Portal Account'}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                    {authView === 'login'
                      ? 'Sign in with your allotted Admission Number or Faculty ID'
                      : 'Complete digital registration for your student or faculty profile'}
                  </p>
                </div>

                {/* Active Form */}
                {authView === 'login' ? (
                  <LoginForm
                    onLogin={handleLogin}
                    onSwitchToRegister={() => setAuthView('register')}
                    onOpenForgotPassword={() => setIsForgotModalOpen(true)}
                    role={role}
                    setRole={setRole}
                    showToast={showToast}
                  />
                ) : (
                  <RegisterForm
                    onRegister={handleRegister}
                    onSwitchToLogin={() => setAuthView('login')}
                    role={role}
                    setRole={setRole}
                    showToast={showToast}
                  />
                )}
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>256-Bit SSL Encrypted Campus Node</span>
                </div>
                <a href="#helpdesk" className="hover:text-brand-primary font-semibold transition">
                  Help & Support &darr;
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Downstairs Section 1: Live Campus Notices & Circulars */}
      <AnnouncementsTicker />

      {/* Downstairs Section 2: Integrated Campus Micro-Services */}
      <CampusServicesGrid onSelectService={handleServiceSelect} />

      {/* Downstairs Section 3: Platform Feature Bento Grid */}
      <FeatureShowcase />

      {/* Downstairs Section 4: Interactive Helpdesk & FAQ */}
      <HelpdeskFAQ />

      {/* Downstairs Section 5: Full Institutional Footer & Badges */}
      <CampusFooter />
    </div>
  );
}
