import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Copy, Users, Gift, Check } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

const Referral: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const myCode = 'SH-9821';
  const [friendCode, setFriendCode] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(myCode);
    setCopied(true);
    showToast('کد معرف کپی شد', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmitCode = () => {
    if (friendCode.length < 4) return;
    showToast('کد معرف با موفقیت ثبت شد', 'success');
    setFriendCode('');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900">
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">کد معرف</span>
      </div>

      <div className="p-4 space-y-8">
        
        {/* Header Illustration */}
        <div className="text-center py-6">
           <div className="w-20 h-20 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
             <Gift size={40} />
           </div>
           <h2 className="text-xl font-black text-slate-900 dark:text-white mb-2">دعوت کن، جایزه بگیر!</h2>
           <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">
             با دعوت هر یک از دوستان خود به شیپور، ۲۰,۰۰۰ تومان اعتبار کیف پول دریافت کنید.
           </p>
        </div>

        {/* My Code */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm text-center">
           <p className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">کد معرف شما</p>
           <div 
             onClick={handleCopy}
             className="bg-gray-50 dark:bg-slate-700 rounded-xl p-4 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform border border-dashed border-gray-300 dark:border-slate-600 hover:border-apple-blue"
           >
             <span className="text-2xl font-black text-slate-800 dark:text-white tracking-widest dir-ltr">{myCode}</span>
             <div className={`p-2 rounded-lg ${copied ? 'bg-green-100 text-green-600' : 'bg-white dark:bg-slate-600 text-gray-500'}`}>
               {copied ? <Check size={20} /> : <Copy size={20} />}
             </div>
           </div>
        </div>

        {/* Enter Friend Code */}
        <div>
           <h3 className="font-bold text-slate-800 dark:text-white mb-3 px-2">کد معرف دوستان</h3>
           <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm flex gap-2">
             <input 
               type="text" 
               value={friendCode}
               onChange={e => setFriendCode(e.target.value.toUpperCase())}
               placeholder="کد را وارد کنید..."
               className="flex-1 bg-gray-50 dark:bg-slate-700 rounded-xl px-4 font-bold text-center outline-none focus:ring-2 focus:ring-apple-blue/50 uppercase placeholder-gray-400 dark:text-white"
             />
             <button 
               onClick={handleSubmitCode}
               disabled={!friendCode}
               className="bg-slate-900 dark:bg-apple-blue text-white px-6 rounded-xl font-bold disabled:opacity-50"
             >
               ثبت
             </button>
           </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-gray-100 dark:border-slate-700 text-center">
              <Users className="mx-auto text-blue-500 mb-2" size={24} />
              <div className="font-black text-xl text-slate-800 dark:text-white">۱۲</div>
              <div className="text-xs text-gray-400">دوستان دعوت شده</div>
           </div>
           <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-gray-100 dark:border-slate-700 text-center">
              <Gift className="mx-auto text-green-500 mb-2" size={24} />
              <div className="font-black text-xl text-slate-800 dark:text-white">۲۴۰,۰۰۰</div>
              <div className="text-xs text-gray-400">درآمد (تومان)</div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Referral;