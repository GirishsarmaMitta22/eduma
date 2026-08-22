import React, { useState } from 'react';
import { 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  UserCheck, 
  ShieldAlert, 
  IdCard, 
  HelpCircle,
  Sparkles
} from 'lucide-react';

export default function LoginForm({ 
  onLogin, 
  onSwitchToRegister, 
  onOpenForgotPassword, 
  showToast 
}) {
  const [admissionNo, setAdmissionNo] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!admissionNo.trim()) {
      newErrors.admissionNo = 'Admission Number is required';
    } else if (admissionNo.trim().length < 3) {
      newErrors.admissionNo = 'Please enter a valid Admission Number';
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
        message: 'Please enter your Admission Number and Password.'
      });
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        admissionNo: admissionNo.toUpperCase(),
        name: 'Alex Rivera',
        email: 'alex.rivera@eduma.edu',
        role: 'student',
        department: 'Computer Science & AI (Year 3)',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
        loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 750);
  };

  return (
    <div className="w-full">
      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Admission Number */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Admission Number
            </label>
            <span className="text-[11px] text-slate-400 font-mono">
              e.g. EDM-2026-8842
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
              placeholder="Enter Admission Number"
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
              Password
            </label>
            <button
              type="button"
              onClick={onOpenForgotPassword}
              className="text-xs font-medium text-brand-primary hover:text-brand-deep hover:underline transition cursor-pointer"
            >
              Forgot password?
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
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition cursor-pointer"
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
            <span className="text-xs text-slate-600 font-medium">Keep me signed in</span>
          </label>
          <span className="text-[11px] text-emerald-600 font-medium bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <UserCheck className="w-3 h-3" /> 256-bit Encrypted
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
              <span>Signing In...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Register link */}
      <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
        New student?{' '}
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="font-bold text-brand-primary hover:text-brand-deep hover:underline transition cursor-pointer"
        >
          Activate / Register Account
        </button>
      </div>
    </div>
  );
}
