import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, Phone, Send, Eye, EyeOff, AlertCircle, Sparkles, Check } from 'lucide-react';

interface AuthSectionProps {
  lang: 'en' | 'am';
  onAuthSuccess: (userProfile: {
    name: string;
    email: string;
    phone: string;
    telegram: string;
    addresses: string[];
    role?: string;
  }) => void;
  registeredUsers: any[];
  onRegisterUser: (user: any) => void;
}

export const AuthSection: React.FC<AuthSectionProps> = ({
  lang,
  onAuthSuccess,
  registeredUsers,
  onRegisterUser,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Register Form States
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regTelegram, setRegTelegram] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  // Success state for visual polish
  const [successMessage, setSuccessMessage] = useState('');

  // Translations
  const t = {
    en: {
      loginTitle: 'Welcome Back',
      loginSubtitle: 'Sign in to your H-Market account to track orders and manage addresses',
      registerTitle: 'Create Account',
      registerSubtitle: 'Join H-Market to enjoy seamless tracking, faster checkouts, and custom offers',
      email: 'Email Address',
      password: 'Password',
      fullName: 'Full Name',
      phoneNumber: 'Phone Number',
      telegramUsername: 'Telegram Username (Optional)',
      loginBtn: 'Sign In',
      registerBtn: 'Create Account',
      or: 'OR',
      demoLogin: 'Quick Demo Sign In',
      demoDesc: 'Use our instant demo profile with preloaded active orders & addresses',
      noAccount: "Don't have an account?",
      haveAccount: 'Already have an account?',
      registerNow: 'Register Now',
      loginNow: 'Sign In Here',
      nameRequired: 'Full Name is required',
      emailInvalid: 'Please enter a valid email address',
      phoneInvalid: 'Please enter a valid phone number',
      passTooShort: 'Password must be at least 6 characters',
      invalidCreds: 'Invalid email or password',
      userExists: 'An account with this email already exists',
      successLogin: 'Successfully signed in! Redirecting...',
      successRegister: 'Account created successfully! Logging you in...',
    },
    am: {
      loginTitle: 'እንኳን ደህና መጡ',
      loginSubtitle: 'የትዕዛዝ ክትትል ለማድረግ እና አድራሻዎችን ለመቆጣጠር ወደ H-Market አካውንትዎ ይግቡ',
      registerTitle: 'አዲስ አካውንት ይፍጠሩ',
      registerSubtitle: 'ለፈጣን ክፍያ እና ለየት ያሉ ቅናሾች የ H-Market አባል ይሁኑ',
      email: 'የኢሜል አድራሻ',
      password: 'የይለፍ ቃል',
      fullName: 'ሙሉ ስም',
      phoneNumber: 'ስልክ ቁጥር',
      telegramUsername: 'የቴሌግራም መለያ (አማራጭ)',
      loginBtn: 'ይግቡ',
      registerBtn: 'አካውንት ይፍጠሩ',
      or: 'ወይም',
      demoLogin: 'በዲሞ አካውንት በፍጥነት ይግቡ',
      demoDesc: 'የትዕዛዝ ታሪክ እና አድራሻዎች በቅድሚያ የተካተቱበትን የዲሞ አካውንት ይጠቀሙ',
      noAccount: 'አካውንት የሎትም?',
      haveAccount: 'አካውንት አለዎት?',
      registerNow: 'አሁን ይመዝገቡ',
      loginNow: 'በዚህ ይግቡ',
      nameRequired: 'ሙሉ ስም ማስገባት ግዴታ ነው',
      emailInvalid: 'እባክዎ ትክክለኛ የኢሜል አድራሻ ያስገቡ',
      phoneInvalid: 'እባክዎ ትክክለኛ የስልክ ቁጥር ያስገቡ',
      passTooShort: 'የይለፍ ቃል ቢያንስ 6 ፊደላት ወይም ቁጥሮች መሆን አለበት',
      invalidCreds: 'የተሳሳተ ኢሜል ወይም የይለፍ ቃል',
      userExists: 'በዚህ ኢሜል አስቀድሞ የተመዘገበ አካውንት አለ',
      successLogin: 'በተሳካ ሁኔታ ገብተዋል! በመቀየር ላይ...',
      successRegister: 'አካውንትዎ በተሳካ ሁኔታ ተፈጥሯል! በመግባት ላይ...',
    },
  }[lang];

  // Handle Login Submit
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail || !loginPassword) {
      setLoginError(lang === 'am' ? 'እባክዎ ሁሉንም መስኮች ይሙሉ' : 'Please fill all fields');
      return;
    }

    // Find user by email or name
    const foundUser = registeredUsers.find(
      (u) =>
        (u.email.toLowerCase() === loginEmail.toLowerCase() ||
         u.name.toLowerCase() === loginEmail.toLowerCase()) &&
        u.password === loginPassword
    );

    if (foundUser) {
      setSuccessMessage(t.successLogin);
      setTimeout(() => {
        onAuthSuccess({
          name: foundUser.name,
          email: foundUser.email,
          phone: foundUser.phone,
          telegram: foundUser.telegram || '',
          addresses: foundUser.addresses || [],
          role: foundUser.role || 'user',
        });
        setSuccessMessage('');
      }, 1500);
    } else {
      // Check if it's a valid email or a registered user's name
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const matchesRegisteredName = registeredUsers.some(
        (u) => u.name.toLowerCase() === loginEmail.toLowerCase()
      );
      if (!emailRegex.test(loginEmail) && !matchesRegisteredName) {
        setLoginError(lang === 'am' ? 'እባክዎ ትክክለኛ የኢሜል አድራሻ ወይም ሙሉ ስም ያስገቡ' : 'Please enter a valid email address or full name');
        return;
      }
      setLoginError(t.invalidCreds);
    }
  };

  // Handle Register Submit
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegErrors({});

    const errors: Record<string, string> = {};

    if (!regName.trim()) {
      errors.name = t.nameRequired;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(regEmail)) {
      errors.email = t.emailInvalid;
    }

    if (regPhone.trim().length < 9) {
      errors.phone = t.phoneInvalid;
    }

    if (regPassword.length < 6) {
      errors.password = t.passTooShort;
    }

    // Check email uniqueness
    const userExists = registeredUsers.some(
      (u) => u.email.toLowerCase() === regEmail.toLowerCase()
    );
    if (userExists) {
      errors.email = t.userExists;
    }

    if (Object.keys(errors).length > 0) {
      setRegErrors(errors);
      return;
    }

    // Create user object
    const newUser = {
      name: regName,
      email: regEmail,
      phone: regPhone,
      telegram: regTelegram.startsWith('@') ? regTelegram : regTelegram ? `@${regTelegram}` : '',
      password: regPassword,
      addresses: [],
    };

    onRegisterUser(newUser);
    setSuccessMessage(t.successRegister);

    setTimeout(() => {
      onAuthSuccess({
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        telegram: newUser.telegram,
        addresses: [],
      });
      setSuccessMessage('');
      // Clean form fields
      setRegName('');
      setRegEmail('');
      setRegPhone('');
      setRegTelegram('');
      setRegPassword('');
    }, 1500);
  };

  // Demo Login Helper
  const handleDemoLogin = () => {
    const demoUser = registeredUsers.find((u) => u.email === 'demo@hmarket.com');
    if (demoUser) {
      setLoginEmail(demoUser.email);
      setLoginPassword(demoUser.password);
      setSuccessMessage(t.successLogin);
      setTimeout(() => {
        onAuthSuccess({
          name: demoUser.name,
          email: demoUser.email,
          phone: demoUser.phone,
          telegram: demoUser.telegram,
          addresses: demoUser.addresses,
        });
        setSuccessMessage('');
      }, 1000);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
      {/* Tab Switcher */}
      <div className="flex border-b border-gray-100 bg-gray-50/50">
        <button
          onClick={() => {
            setActiveTab('login');
            setLoginError('');
            setRegErrors({});
          }}
          className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors relative ${
            activeTab === 'login' ? 'text-[#2563EB] bg-white' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          {lang === 'am' ? 'መግቢያ (Log In)' : 'Sign In'}
          {activeTab === 'login' && (
            <motion.div
              layoutId="authTabLine"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB]"
            />
          )}
        </button>
        <button
          onClick={() => {
            setActiveTab('register');
            setLoginError('');
            setRegErrors({});
          }}
          className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors relative ${
            activeTab === 'register' ? 'text-[#2563EB] bg-white' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          {lang === 'am' ? 'አዲስ አካውንት መፍጠሪያ' : 'Create Account'}
          {activeTab === 'register' && (
            <motion.div
              layoutId="authTabLine"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB]"
            />
          )}
        </button>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Visual Feedback Message */}
        {successMessage ? (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-2xl bg-emerald-50 border border-emerald-100 p-6 text-center space-y-3"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Check className="h-6 w-6 stroke-[3]" />
            </div>
            <p className="text-sm font-bold text-emerald-800">{successMessage}</p>
          </motion.div>
        ) : (
          <>
            {/* Header copy */}
            <div className="space-y-1.5">
              <h3 className="font-sans text-xl font-bold text-slate-900">
                {activeTab === 'login' ? t.loginTitle : t.registerTitle}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {activeTab === 'login' ? t.loginSubtitle : t.registerSubtitle}
              </p>
            </div>

            {/* TAB 1: LOGIN FORM */}
            {activeTab === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                {loginError && (
                  <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-100 p-3 text-xs text-red-600">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    {t.email}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 pl-10 pr-4 py-3 text-xs text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
                      placeholder="name@example.com"
                    />
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                      {t.password}
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 pl-10 pr-10 py-3 text-xs text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
                      placeholder="••••••••"
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3.5 top-3.5 text-gray-400 hover:text-slate-600"
                    >
                      {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-xs font-bold text-white shadow-md hover:bg-blue-700 active:scale-[0.98] transition-all"
                >
                  <span>{t.loginBtn}</span>
                </button>

                {/* Separator */}
                <div className="relative flex items-center justify-center py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-100" />
                  </div>
                  <span className="relative bg-white px-3 text-[10px] font-bold text-gray-400 uppercase">
                    {t.or}
                  </span>
                </div>

                {/* Demo User Login Box */}
                <div className="rounded-2xl border border-dashed border-gray-200 bg-blue-50/20 p-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                        {t.demoLogin}
                      </h4>
                      <p className="text-[10px] text-gray-500 leading-relaxed mt-0.5">
                        {t.demoDesc}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="w-full rounded-xl bg-blue-50 border border-blue-200 py-2.5 text-xs font-bold text-[#2563EB] hover:bg-blue-100 transition-colors"
                  >
                    Demo Log In (demo@hmarket.com)
                  </button>
                </div>

                {/* Toggle tab */}
                <div className="text-center pt-2 text-xs">
                  <span className="text-gray-500">{t.noAccount} </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('register');
                      setLoginError('');
                    }}
                    className="font-bold text-[#2563EB] hover:underline"
                  >
                    {t.registerNow}
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: REGISTER FORM */}
            {activeTab === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    {t.fullName} *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 pl-10 pr-4 py-3 text-xs text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
                      placeholder="e.g. Fasika Solomon"
                    />
                    <User className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                  {regErrors.name && (
                    <p className="text-[10px] font-semibold text-red-500 mt-0.5">{regErrors.name}</p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    {t.email} *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 pl-10 pr-4 py-3 text-xs text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
                      placeholder="name@example.com"
                    />
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                  {regErrors.email && (
                    <p className="text-[10px] font-semibold text-red-500 mt-0.5">{regErrors.email}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    {t.phoneNumber} *
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 pl-10 pr-4 py-3 text-xs text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
                      placeholder="e.g. +251 938 680 030"
                    />
                    <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                  {regErrors.phone && (
                    <p className="text-[10px] font-semibold text-red-500 mt-0.5">{regErrors.phone}</p>
                  )}
                </div>

                {/* Telegram Username */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    {t.telegramUsername}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={regTelegram}
                      onChange={(e) => setRegTelegram(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 pl-10 pr-4 py-3 text-xs text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
                      placeholder="e.g. @username"
                    />
                    <Send className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    {t.password} *
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 pl-10 pr-10 py-3 text-xs text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
                      placeholder="At least 6 characters"
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-3.5 top-3.5 text-gray-400 hover:text-slate-600"
                    >
                      {showRegPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {regErrors.password && (
                    <p className="text-[10px] font-semibold text-red-500 mt-0.5">{regErrors.password}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-xs font-bold text-white shadow-md hover:bg-blue-700 active:scale-[0.98] transition-all"
                >
                  <span>{t.registerBtn}</span>
                </button>

                {/* Toggle tab */}
                <div className="text-center pt-2 text-xs">
                  <span className="text-gray-500">{t.haveAccount} </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('login');
                      setRegErrors({});
                    }}
                    className="font-bold text-[#2563EB] hover:underline"
                  >
                    {t.loginNow}
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
