import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Link as LinkIcon, Instagram, Database, Download, Upload, Check } from 'lucide-react';
import { StandardInput } from '../../components/ui/FormElements';
import { useToast } from '../../contexts/ToastContext';

const ShopSettings: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [wooUrl, setWooUrl] = useState('');
  const [wooKey, setWooKey] = useState('');
  const [instaId, setInstaId] = useState('');

  const handleSaveWoo = () => {
    if(!wooUrl) return;
    showToast('اتصال به ووکامرس برقرار شد.', 'success');
  };

  const handleExport = (type: 'csv' | 'excel') => {
    showToast(`فایل ${type.toUpperCase()} محصولات با موفقیت ایجاد و دانلود شد.`, 'success');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24">
       {/* Header */}
       <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center justify-between">
        <button onClick={() => navigate('/shop/dashboard')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">تنظیمات پیشرفته</span>
        <div className="w-8" />
      </div>

      <div className="p-4 max-w-lg mx-auto space-y-8">
        
        {/* WooCommerce Integration */}
        <section>
           <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-lg flex items-center justify-center">
                 <LinkIcon size={18} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white">اتصال به وب‌سایت (ووکامرس)</h3>
           </div>
           
           <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-4">
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-5">
                با اتصال وب‌سایت خود، موجودی و قیمت محصولات به صورت خودکار همگام‌سازی می‌شود.
              </p>
              <StandardInput 
                 label="آدرس وب‌سایت" 
                 placeholder="https://myshop.com" 
                 value={wooUrl}
                 onChange={e => setWooUrl(e.target.value)}
                 className="dir-ltr text-left"
              />
              <StandardInput 
                 label="کلید مصرف کننده (Consumer Key)" 
                 value={wooKey}
                 onChange={e => setWooKey(e.target.value)}
                 type="password"
              />
              <button 
                onClick={handleSaveWoo}
                className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-3 rounded-xl font-bold text-sm"
              >
                بررسی و اتصال
              </button>
           </div>
        </section>

        {/* Social Media */}
        <section>
           <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-lg flex items-center justify-center">
                 <Instagram size={18} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white">شبکه‌های اجتماعی</h3>
           </div>
           
           <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-4">
              <StandardInput 
                 label="آیدی اینستاگرام" 
                 placeholder="@myshop" 
                 value={instaId}
                 onChange={e => setInstaId(e.target.value)}
                 className="dir-ltr text-left"
                 icon={<Instagram size={16} />}
              />
              <button className="w-full bg-pink-500 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-pink-500/20">
                ذخیره
              </button>
           </div>
        </section>

        {/* Data Management */}
        <section>
           <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg flex items-center justify-center">
                 <Database size={18} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white">مدیریت داده‌ها</h3>
           </div>
           
           <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleExport('excel')}
                className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-50 dark:bg-slate-700 rounded-2xl hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors"
              >
                <Download size={24} className="text-green-600" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">خروجی اکسل</span>
              </button>
              <button 
                onClick={() => handleExport('csv')}
                className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-50 dark:bg-slate-700 rounded-2xl hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors"
              >
                <Download size={24} className="text-blue-600" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">خروجی CSV</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-50 dark:bg-slate-700 rounded-2xl hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors col-span-2">
                <Upload size={24} className="text-gray-500" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">ورود محصولات (Import)</span>
              </button>
           </div>
        </section>

      </div>
    </div>
  );
};

export default ShopSettings;