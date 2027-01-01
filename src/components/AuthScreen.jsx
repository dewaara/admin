import React, { useState } from 'react';
import { Eye, EyeOff, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';
import { DEMO_CREDENTIALS } from '../data/mockData';

export default function AuthScreen({ onLoginSuccess }) {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback(null);

    if (tab === 'login') {
      if (
        email.trim().toLowerCase() === DEMO_CREDENTIALS.email.toLowerCase() &&
        password === DEMO_CREDENTIALS.password
      ) {
        onLoginSuccess({
          name: 'Priya S.',
          role: 'Admin',
          salonName: 'Naturals Salon',
          email: DEMO_CREDENTIALS.email,
        });
      } else {
        setFeedback({
          type: 'error',
          text: `Invalid credentials.`,
        });
      }
      return;
    }

    if (tab === 'register') {
      if (!fullName.trim() || !email.trim() || !password.trim()) {
        setFeedback({ type: 'error', text: 'Please fill in all fields.' });
        return;
      }
      setFeedback({ type: 'success', text: 'Partner account created! Switching to Login...' });
      setTimeout(() => {
        setTab('login');
        setFeedback(null);
      }, 1100);
      return;
    }

    if (tab === 'forgot') {
      if (!email.trim()) {
        setFeedback({ type: 'error', text: 'Enter your registered email address.' });
        return;
      }
      setFeedback({ type: 'success', text: `Password reset link sent to ${email}.` });
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden select-none">
      <div className="h-[52vh] w-full bg-[#1E90A0]" />
      <div className="h-[48vh] w-full bg-[#DCEBF2]" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        <div
          className="w-full max-w-[380px] rounded-[22px] border border-white/50 shadow-[0_18px_45px_rgba(15,23,42,0.18)] backdrop-blur-md px-6 py-7 sm:px-8"
          style={{
            background:
              'linear-gradient(180deg, rgba(220,235,242,0.55) 0%, rgba(235,245,250,0.88) 52%, rgba(238,244,247,0.96) 100%)',
          }}
        >
          <div className="flex items-center justify-center gap-6 mb-6 text-xs sm:text-sm font-semibold">
            {['login', 'register', 'forgot'].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTab(key);
                  setFeedback(null);
                }}
                className={`pb-1 transition-all cursor-pointer ${
                  tab === key
                    ? 'text-[#0F172A] border-b-2 border-[#0F172A]'
                    : 'text-[#0E5A67] hover:text-[#0F172A]'
                }`}
              >
                {key === 'login' ? 'Login' : key === 'register' ? 'Register' : 'Forgot Password'}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              className={`mb-4 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                feedback.type === 'error'
                  ? 'bg-red-500/15 text-red-900 border border-red-400/40'
                  : 'bg-teal-600/15 text-teal-950 border border-teal-500/40'
              }`}
            >
              {feedback.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 text-red-700" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-teal-700" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {tab === 'register' && (
              <input
                type="text"
                placeholder="Salon / Owner Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-md border border-[#9BB8C4] bg-white/55 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder-[#3B5966] outline-none focus:border-[#0F172A] focus:bg-white/85 transition"
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-md border border-[#9BB8C4] bg-white/55 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder-[#3B5966] outline-none focus:border-[#0F172A] focus:bg-white/85 transition"
            />

            {tab !== 'forgot' && (
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-md border border-[#9BB8C4] bg-white/55 px-3.5 py-2.5 pr-10 text-sm text-[#0F172A] placeholder-[#3B5966] outline-none focus:border-[#0F172A] focus:bg-white/85 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F172A]/70 hover:text-[#0F172A] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            )}

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="min-w-[132px] rounded-full bg-[#0F172A] px-7 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-black active:scale-[0.98] transition cursor-pointer"
              >
                {tab === 'login' ? 'Login' : tab === 'register' ? 'Create Account' : 'Send Reset Link'}
              </button>
            </div>
          </form>

          <div className="mt-5 pt-3 border-t border-[#9BB8C4]/40 flex flex-col items-center gap-1.5 text-[11px] text-[#1E3A46]">
            <div className="flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#0F172A]" />
              <span>
                Demo: <strong>{DEMO_CREDENTIALS.email}</strong> /{' '}
                <strong>{DEMO_CREDENTIALS.password}</strong>
              </span>
            </div>
            {/* <button
              type="button"
              onClick={() => {
                setTab('login');
                setEmail(DEMO_CREDENTIALS.email);
                setPassword(DEMO_CREDENTIALS.password);
                setFeedback(null);
              }}
              className="text-[#0E5A67] underline font-semibold hover:text-[#0F172A] cursor-pointer"
            >
              Auto-fill Demo Credentials
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
}