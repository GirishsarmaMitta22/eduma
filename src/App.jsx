import React, { useState } from 'react';
import HeroBanner from './components/HeroBanner';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import DashboardView from './components/DashboardView';
import Toast from './components/Toast';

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
      title: 'Welcome Back!',
      message: `Signed in successfully as ${userData.name}.`
    });
  };

  const handleRegister = (userData) => {
    setCurrentUser(userData);
    showToast({
      type: 'success',
      title: 'Registration Complete!',
      message: `Welcome to EDUMA, ${userData.name}! Your learning portal is ready.`
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast({
      type: 'info',
      title: 'Signed Out',
      message: 'You have been safely signed out of EDUMA.'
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
    <div className="min-h-screen bg-mesh-gradient flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 relative overflow-x-hidden">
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

      {/* Main Container Card */}
      <div className="w-full max-w-6xl relative z-10 my-auto">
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
                <div className="mb-6">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                      {authView === 'login' ? 'Sign in to EDUMA' : 'Create an Account'}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                    {authView === 'login'
                      ? 'Access your personalized smart learning ecosystem & resources'
                      : 'Join the next generation of online learning and education'}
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
              <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
                <div>&copy; {new Date().getFullYear()} EDUMA Inc. All rights reserved.</div>
                <div className="flex items-center gap-3">
                  <a href="#privacy" className="hover:text-slate-600 transition">Privacy Policy</a>
                  <span>•</span>
                  <a href="#terms" className="hover:text-slate-600 transition">Terms of Service</a>
                  <span>•</span>
                  <a href="#help" className="hover:text-slate-600 transition">Help Center</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
