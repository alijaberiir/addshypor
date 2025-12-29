import React, { useState, useRef, useEffect } from 'react';
import { Phone, ChevronLeft, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState<string[]>(['', '', '', '']);
  const navigate = useNavigate();
  const { login } = useAuth();
  
  // Refs for inputs
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (step === 2) {
      // Focus first input when entering step 2
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [step]);

  const handleSendCode = () => {
    if (phone.length >= 10) {
      setStep(2);
    }
  };

  const handleVerify = async () => {
    const codeString = code.join('');
    const success = await login(phone, codeString);
    if (success) {
      navigate('/profile');
    } else {
      alert('کد وارد شده صحیح نیست');
    }
  };

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1); // Take only last char
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto focus next
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 p-6 flex flex-col pb-24 transition-colors">
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full animate-[fadeIn_0.5s_ease-out]">
        
        {/* Header Icon */}
        <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm mb-6 flex items-center justify-center mx-auto border border-gray-100 dark:border-slate-700">
           {step === 1 ? <Phone className="text-apple-blue" size={32}/> : <Lock className="text-apple-blue" size={32}/>}
        </div>

        <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-2 text-center">
          {step === 1 ? 'ورود به حساب کاربری' : 'کد تایید را وارد کنید'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 text-center leading-6">
          {step === 1 
            ? 'برای استفاده از تمام امکانات، لطفا شماره موبایل خود را وارد کنید.' 
            : `کد ۴ رقمی پیامک شده به ${phone} را وارد کنید.`}
        </p>

        {step === 1 ? (
          <div className="space-y-4 animate-[slideUp_0.3s_ease-out]">
            <div className="relative group">
              <div className="absolute right-4 top-4 text-gray-400 group-focus-within:text-apple-blue transition-colors">
                 <Phone size={20} />
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="شماره موبایل (مثلا: ۰۹۱۲۳۴۵۶۷۸۹)"
                className="w-full bg-white dark:bg-slate-800 h-14 rounded-2xl pr-12 pl-4 text-lg text-left dir-ltr font-bold outline-none border border-gray-200 dark:border-slate-700 focus:border-apple-blue focus:ring-4 focus:ring-apple-blue/10 transition-all dark:text-white"
                autoFocus
              />
            </div>
            <button 
              onClick={handleSendCode}
              disabled={phone.length < 10}
              className="w-full h-14 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] transition-all flex items-center justify-between px-6 shadow-xl shadow-slate-900/10 dark:shadow-white/5"
            >
              <span>دریافت کد تایید</span>
              <ChevronLeft />
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-[slideUp_0.3s_ease-out]">
            <div className="flex gap-4 justify-center dir-ltr">
              {[0, 1, 2, 3].map((idx) => (
                <input
                  key={idx}
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  type="tel" // better for mobile numeric keyboard
                  maxLength={1}
                  className="w-16 h-20 rounded-2xl bg-white dark:bg-slate-800 text-center text-3xl font-bold border border-gray-200 dark:border-slate-700 focus:border-apple-blue focus:ring-4 focus:ring-apple-blue/10 outline-none transition-all focus:scale-110 shadow-sm dark:text-white"
                  value={code[idx]}
                  onChange={(e) => handleCodeChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                />
              ))}
            </div>
             <button 
              onClick={handleVerify}
              disabled={code.some(c => !c)}
              className="w-full h-14 bg-apple-blue text-white rounded-2xl font-bold text-lg disabled:opacity-50 active:scale-[0.98] transition-all shadow-xl shadow-blue-500/20"
            >
              تایید و ورود
            </button>
            <button onClick={() => setStep(1)} className="w-full text-center text-sm text-gray-400 hover:text-slate-700 dark:hover:text-white transition-colors py-2">
              تغییر شماره موبایل
            </button>
          </div>
        )}
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  );
};

export default Login;