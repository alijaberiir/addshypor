import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageSquare, Bug } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

const Support: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [msg, setMsg] = useState('');
  const [bugDesc, setBugDesc] = useState('');

  const faqs = [
    { q: 'چگونه آگهی خود را ارتقا دهم؟', a: 'از بخش آگهی‌های من، گزینه ارتقا را انتخاب کنید.' },
    { q: 'آیا ثبت آگهی رایگان است؟', a: 'بله، ثبت آگهی‌های معمولی کاملا رایگان است.' },
    { q: 'چطور با پشتیبانی تماس بگیرم؟', a: 'می‌توانید از فرم زیر استفاده کنید یا با شماره ۰۲۱-۱۲۳۴ تماس بگیرید.' },
  ];

  const handleSubmit = (type: 'contact' | 'bug') => {
    if ((type === 'contact' && !msg) || (type === 'bug' && !bugDesc)) return;
    showToast(type === 'contact' ? 'پیام شما با موفقیت ارسال شد' : 'گزارش باگ ثبت شد. با تشکر!', 'success');
    if (type === 'contact') setMsg('');
    else setBugDesc('');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-10">
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">پشتیبانی و قوانین</span>
      </div>

      <div className="p-4 space-y-6">
        {/* FAQs */}
        <section>
          <h2 className="text-lg font-black text-slate-800 dark:text-white mb-3 px-2">سوالات متداول</h2>
          <div className="space-y-2">
            {faqs.map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 overflow-hidden">
                <details className="group">
                  <summary className="flex justify-between items-center font-bold text-slate-700 dark:text-slate-200 p-4 cursor-pointer list-none">
                    <span>{item.q}</span>
                    <span className="transition group-open:rotate-180">
                      <ChevronDown size={20} />
                    </span>
                  </summary>
                  <div className="text-slate-600 dark:text-slate-400 text-sm leading-6 p-4 pt-0 border-t border-gray-50 dark:border-slate-700 mt-2">
                    {item.a}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section>
          <h2 className="text-lg font-black text-slate-800 dark:text-white mb-3 px-2">تماس با ما</h2>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm">
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              rows={4}
              placeholder="پیام خود را بنویسید..."
              className="w-full bg-gray-50 dark:bg-slate-700 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue/50 transition-all mb-4 dark:text-white"
            ></textarea>
            <button 
              onClick={() => handleSubmit('contact')}
              className="w-full bg-apple-blue text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-transform"
            >
              <MessageSquare size={18} />
              ارسال پیام
            </button>
          </div>
        </section>

        {/* Bug Report */}
        <section>
          <h2 className="text-lg font-black text-slate-800 dark:text-white mb-3 px-2 flex items-center gap-2">
             <Bug className="text-red-500" size={20} />
             گزارش مشکل نرم‌افزاری
          </h2>
          <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-3xl border border-red-100 dark:border-red-900/30 shadow-sm">
            <p className="text-xs text-red-800 dark:text-red-300 mb-3 leading-5">
              اگر با خطایی در برنامه مواجه شدید، لطفا جزئیات آن را برای تیم فنی ارسال کنید تا بررسی شود.
            </p>
            <textarea
              value={bugDesc}
              onChange={(e) => setBugDesc(e.target.value)}
              rows={3}
              placeholder="توضیح خطا..."
              className="w-full bg-white dark:bg-slate-800 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all mb-4 border border-red-100 dark:border-slate-700 dark:text-white"
            ></textarea>
            <button 
              onClick={() => handleSubmit('bug')}
              className="w-full bg-red-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 active:scale-95 transition-transform"
            >
              <Bug size={18} />
              ثبت گزارش
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Support;