import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, GraduationCap, School, ShieldAlert, IdCard, Sparkles } from 'lucide-react';

export default function RegisterForm({ onRegister, onSwitchToLogin, role, setRole, showToast }) {
  const [formData, setFormData] = useState({
    fullName: '',
    admissionNo: '',
    email: '',
    password: '',
    confirmPassword: '',
    academicField: '',
    agreeTerms: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const calculatePasswordStrength = (pass) => {
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };

  const strengthScore = calculatePasswordStrength(formData.password);

  const getStrengthLabel = () => {
    if (!formData.password) return { text: '', color: 'bg-slate-200' };
    if (strengthScore <= 1) return { text: 'Weak', color: 'bg-rose-500' };
    if (strengthScore === 2) return { text: 'Fair', color: 'bg-amber-500' };
    if (strengthScore === 3) return { text: 'Good', color: 'bg-blue-500' };
    return { text: 'Strong', color: 'bg-emerald-500' };
  };

  const generateSuggestedId = () => {
    const prefix = role === 'student' ? 'EDM-2026-' : 'FAC-EDM-';
    const rand = Math.floor(1000 + Math.random() * 9000);
    setFormData(prev => ({ ...prev, admissionNo: `${prefix}${rand}` }));
    if (errors.admissionNo) setErrors({ ...errors, admissionNo: null });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.admissionNo.trim()) {
      newErrors.admissionNo = role === 'student' ? 'Admission / Roll No is required' : 'Faculty ID is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Registered email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the institutional terms to proceed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast({
        type: 'warning',
        title: 'Incomplete Registration',
        message: 'Please complete all required fields.'
      });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onRegister({
        admissionNo: formData.admissionNo.toUpperCase(),
        email: formData.email,
        name: formData.fullName,
        role,
        department: formData.academicField || (role === 'student' ? 'Computer Science & Engineering' : 'Department of Information Science'),
        avatar: role === 'student'
          ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
          : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
        loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 900);
  };

  return (
    <div className="w-full">
      {/* Role Selection */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Activate Account As
        </label>
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100/90 rounded-2xl border border-slate-200/80">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              role === 'student'
                ? 'bg-white text-brand-primary shadow-sm shadow-slate-200 border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Student</span>
          </button>
          <button
            type="button"
            onClick={() => setRole('educator')}
            className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              role === 'educator'
                ? 'bg-white text-brand-primary shadow-sm shadow-slate-200 border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <School className="w-4 h-4" />
            <span>Faculty</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Full Official Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: null });
              }}
              placeholder="e.g. Maya Lin"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all outline-none ${
                errors.fullName 
                  ? 'border-rose-300 bg-rose-50/30 text-rose-900' 
                  : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-100 text-slate-900'
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
              <ShieldAlert className="w-3.5 h-3.5" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Admission Number / Faculty ID */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-700">
              {role === 'student' ? 'Assigned Admission / Roll Number' : 'Official Faculty / Employee ID'}
            </label>
            <button
              type="button"
              onClick={generateSuggestedId}
              className="text-[11px] font-semibold text-brand-primary hover:underline flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-cyan-500" /> Auto-generate ID
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <IdCard className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={formData.admissionNo}
              onChange={(e) => {
                setFormData({ ...formData, admissionNo: e.target.value });
                if (errors.admissionNo) setErrors({ ...errors, admissionNo: null });
              }}
              placeholder={role === 'student' ? 'e.g. EDM-2026-9104' : 'e.g. FAC-EDM-4021'}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all outline-none font-mono uppercase tracking-wide ${
                errors.admissionNo 
                  ? 'border-rose-300 bg-rose-50/30 text-rose-900' 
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

        {/* Registered Email */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Institutional or Contact Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: null });
              }}
              placeholder="e.g. student@eduma.edu"
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all outline-none ${
                errors.email 
                  ? 'border-rose-300 bg-rose-50/30 text-rose-900' 
                  : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-100 text-slate-900'
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-rose-500 flex items-center gap-1 font-medium">
              <ShieldAlert className="w-3.5 h-3.5" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Academic Program */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            {role === 'student' ? 'Degree Program / Branch' : 'Teaching Department'}
          </label>
          <input
            type="text"
            value={formData.academicField}
            onChange={(e) => setFormData({ ...formData, academicField: e.target.value })}
            placeholder={role === 'student' ? 'e.g. B.Tech Computer Science (3rd Sem)' : 'e.g. Dept of Computing & AI'}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-4 focus:ring-brand-100 text-sm text-slate-900 outline-none transition-all"
          />
        </div>

        {/* Password & Confirm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Create Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  if (errors.password) setErrors({ ...errors, password: null });
                }}
                placeholder="Min 6 chars"
                className={`w-full px-3 py-2.5 rounded-xl border text-sm transition-all outline-none ${
                  errors.password 
                    ? 'border-rose-300 bg-rose-50/30 text-rose-900' 
                    : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-100 text-slate-900'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-[11px] text-rose-500 font-medium">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Confirm Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => {
                setFormData({ ...formData, confirmPassword: e.target.value });
                if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null });
              }}
              placeholder="Re-enter password"
              className={`w-full px-3 py-2.5 rounded-xl border text-sm transition-all outline-none ${
                errors.confirmPassword 
                  ? 'border-rose-300 bg-rose-50/30 text-rose-900' 
                  : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-100 text-slate-900'
              }`}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-[11px] text-rose-500 font-medium">{errors.confirmPassword}</p>
            )}
          </div>
        </div>

        {/* Terms agreement */}
        <div className="pt-1">
          <label className="flex items-start gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={formData.agreeTerms}
              onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary cursor-pointer"
            />
            <span className="text-xs text-slate-600 leading-tight">
              I agree to institutional terms & cyber usage guidelines
            </span>
          </label>
          {errors.agreeTerms && (
            <p className="mt-1 text-xs text-rose-500 font-medium">{errors.agreeTerms}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-600 hover:from-brand-hover hover:to-brand-700 text-white font-semibold text-sm shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/40 focus:ring-4 focus:ring-brand-200 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
        >
          {isLoading ? (
            <span>Activating Account...</span>
          ) : (
            <>
              <span>Register & Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Login */}
      <div className="mt-4 text-center text-xs text-slate-600">
        Already registered?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-bold text-brand-primary hover:text-brand-deep hover:underline transition"
        >
          Sign in with Admission ID
        </button>
      </div>
    </div>
  );
}
