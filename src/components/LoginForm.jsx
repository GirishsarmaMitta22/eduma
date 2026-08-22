import React, { useState } from 'react';
import { 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  UserCheck, 
  GraduationCap, 
  School, 
  ShieldAlert, 
  Sparkles, 
  IdCard, 
  KeyRound,
  HelpCircle
} from 'lucide-react';

export default function LoginForm({ 
  onLogin, 
  onSwitchToRegister, 
  onOpenForgotPassword, 
  role, 
  setRole,
  showToast 
}) {
  const [admissionNo, setAdmissionNo] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleQuickDemo = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'student') {
      setAdmissionNo('EDM-2026-8842');
      setPassword('EdumaPass2026!');
    } else {
      setAdmissionNo('FAC-EDM-1092');
      setPassword('EducatorSecure2026!');
    }
    setErrors({});
    showToast({
      type: 'info',
      title: 'Demo ID Loaded',
      message: `Populated ${selectedRole === 'student' ? 'Student Admission No (EDM-2026-8842)' : 'Faculty ID (FAC-EDM-1092)'}.`
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!admissionNo.trim()) {
      newErrors.admissionNo = role === 'student' 
        ? 'Admission number is required' 
        : 'Faculty / Employee ID is required';
    } else if (admissionNo.trim().length < 4) {
      newErrors.admissionNo = 'Please enter a valid ID format (min. 4 characters)';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast({
        type: 'warning',
        title: 'Validation Notice',
        message: 'Please provide valid credentials to sign in.'
      });
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const isStudent = role === 'student';
      onLogin({
        admissionNo: admissionNo.toUpperCase(),
        name: isStudent ? 'Alex Rivera' : 'Prof. Sarah Chen',
        email: isStudent ? 'alex.rivera@eduma.edu' : 'sarah.chen@eduma.edu',
        role,
        department: isStudent ? 'Computer Science & AI (Year 3)' : 'Department of Artificial Intelligence',
        avatar: isStudent 
          ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
          : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
        loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 800);
  };

  return (
    <div className="w-full">
      {/* Role Toggle Switch */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Select Portal Access
          </label>
          <span className="text-xs text-brand-600 font-medium bg-brand-50 px-2.5 py-0.5 rounded-md border border-brand-100">
            {role === 'student' ? '🎓 Student Portal' : '🏫 Educator & Faculty'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100/90 rounded-2xl border border-slate-200/80">
          <button
            type="button"
            onClick={() => {
              setRole('student');
              setErrors({});
            }}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              role === 'student'
                ? 'bg-white text-brand-primary shadow-sm shadow-slate-200 border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <GraduationCap className={`w-4 h-4 ${role === 'student' ? 'text-brand-primary' : 'text-slate-400'}`} />
            <span>Student Login</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('educator');
              setErrors({});
            }}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              role === 'educator'
                ? 'bg-white text-brand-primary shadow-sm shadow-slate-200 border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <School className={`w-4 h-4 ${role === 'educator' ? 'text-brand-primary' : 'text-slate-400'}`} />
            <span>Faculty Login</span>
          </button>
        </div>
      </div>

      {/* Demo Quick Fills Pill Bar */}
      <div className="mb-5 p-3 bg-gradient-to-r from-indigo-50/80 via-brand-50/60 to-cyan-50/60 rounded-2xl border border-indigo-100 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 text-xs text-indigo-900 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Quick Demo ID:</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleQuickDemo('student')}
            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-600 hover:text-white transition shadow-2xs"
          >
            Student (EDM-2026-8842)
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemo('educator')}
            className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-600 hover:text-white transition shadow-2xs"
          >
            Faculty (FAC-EDM-1092)
          </button>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Admission Number / Faculty ID */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {role === 'student' ? 'Admission / Roll Number' : 'Faculty / Staff ID'}
            </label>
            <span className="text-[11px] text-slate-400">
              {role === 'student' ? 'e.g. EDM-2026-8842' : 'e.g. FAC-EDM-1092'}
            </span>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <IdCard className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={admissionNo}
              onChange={(e) => {
                setAdmissionNo(e.target.value);
                if (errors.admissionNo) setErrors({ ...errors, admissionNo: null });
              }}
              placeholder={role === 'student' ? 'Enter Admission Number (e.g. EDM-2026-8842)' : 'Enter Faculty ID (e.g. FAC-EDM-1092)'}
              className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm transition-all outline-none uppercase font-mono tracking-wide ${
                errors.admissionNo 
                  ? 'border-rose-300 bg-rose-50/30 focus:border-rose-500 focus:ring-4 focus:ring-rose-100 text-rose-900' 
                  : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-100 text-slate-900'
              }`}
            />
          </div>
          {errors.admissionNo && (
            <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
              <ShieldAlert className="w-3.5 h-3.5" />
              {errors.admissionNo}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Secret Password
            </label>
            <button
              type="button"
              onClick={onOpenForgotPassword}
              className="text-xs font-medium text-brand-primary hover:text-brand-deep hover:underline transition"
            >
              Forgot Password / PIN?
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: null });
              }}
              placeholder="••••••••••••"
              className={`w-full pl-10 pr-11 py-3 rounded-xl border text-sm transition-all outline-none ${
                errors.password 
                  ? 'border-rose-300 bg-rose-50/30 focus:border-rose-500 focus:ring-4 focus:ring-rose-100 text-rose-900' 
                  : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-100 text-slate-900'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
              <ShieldAlert className="w-3.5 h-3.5" />
              {errors.password}
            </p>
          )}
        </div>

        {/* Remember me & Secure Session */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary transition cursor-pointer"
            />
            <span className="text-xs text-slate-600 font-medium">Remember on this device</span>
          </label>
          <span className="text-[11px] text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
            <UserCheck className="w-3 h-3" /> SSL Secured
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-600 hover:from-brand-hover hover:to-brand-700 text-white font-semibold text-sm shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/40 focus:ring-4 focus:ring-brand-200 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Verifying Credentials...</span>
            </>
          ) : (
            <>
              <span>Sign In with Admission ID</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Alternative SSO / Smart Card Login */}
      <div className="mt-5 pt-4 border-t border-slate-200/80">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span>Need help finding Admission ID?</span>
          <a href="#helpdesk" className="text-brand-primary hover:underline font-medium flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> ID Assistance
          </a>
        </div>
      </div>

      {/* Switch to Register link */}
      <div className="mt-4 text-center text-xs text-slate-600">
        New Student or Faculty member?{' '}
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="font-bold text-brand-primary hover:text-brand-deep hover:underline transition"
        >
          Activate / Register Account
        </button>
      </div>
    </div>
  );
}
