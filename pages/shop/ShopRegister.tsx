import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Store, UploadCloud, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import { StandardInput, SelectBox, StandardTextarea } from '../../components/ui/FormElements';

const ShopRegister: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [step, setStep] = useState<'form' | 'success'>('form');

  const [formData, setFormData] = useState({
    shopName: '',
    category: '',
    description: '',
    address: '',
    phone: '',
    logo: null as string | null
  });

  const handleRegister = () => {
    if (!formData.shopName || !formData.category || !formData.phone) {
      showToast('لطفاً فیلدهای ضروری را تکمیل کنید.', 'error');
      return;
    }

    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('has_shop', 'pending'); // Simulating pending status
      setStep('success');
    }, 1000);
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-apple-bg dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mb-6 animate-[bounceIn_0.5s_ease-out]">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">درخواست شما ثبت شد!</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xs leading-6">
          اطلاعات فروشگاه شما برای مدیر سایت ارسال شد. پس از بررسی و تایید، دسترسی شما به پنل فروشندگان فعال خواهد شد.
        </p>
        <button 
          onClick={() => {
             localStorage.setItem('has_shop', 'active'); // For demo purposes, auto activate on click
             navigate('/shop/dashboard');
          }}
          className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-4 rounded-2xl font-bold shadow-xl active:scale-95 transition-transform"
        >
          ورود به پنل (شبیه‌سازی تایید مدیر)
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24">
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">ساخت فروشگاه جدید</span>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl flex gap-3 border border-blue-100 dark:border-blue-900/30">
           <Store className="text-blue-500 shrink-0" size={24} />
           <p className="text-xs text-blue-800 dark:text-blue-200 leading-5">
             با ساخت فروشگاه، می‌توانید محصولات خود را مدیریت کنید، سفارش بگیرید و به هزاران خریدار دسترسی داشته باشید.
           </p>
        </div>

        <div className="space-y-4">
           {/* Logo Upload */}
           <div className="flex justify-center">
             <div className="w-24 h-24 rounded-2xl bg-gray-100 dark:bg-slate-800 border-2 border-dashed border-gray-300 dark:border-slate-600 flex flex-col items-center justify-center text-gray-400 cursor-pointer relative overflow-hidden">
                {formData.logo ? (
                  <img src={formData.logo} className="w-full h-full object-cover" />
                ) : (
                  <>
                    <UploadCloud size={24} />
                    <span className="text-[10px] mt-1">لوگو</span>
                  </>
                )}
                <input 
                  type="file" 
                  className="absolute inset-0 opacity-0" 
                  onChange={(e) => {
                    if (e.target.files?.[0]) setFormData({...formData, logo: URL.createObjectURL(e.target.files[0])})
                  }}
                />
             </div>
           </div>

           <StandardInput 
             label="نام فروشگاه"
             placeholder="مثلا: موبایل مرکزی"
             value={formData.shopName}
             onChange={e => setFormData({...formData, shopName: e.target.value})}
           />

           <SelectBox 
             label="دسته بندی اصلی"
             value={formData.category}
             onChange={val => setFormData({...formData, category: val})}
             options={[
               {label: 'کالای دیجیتال', value: 'digital'},
               {label: 'پوشاک و مد', value: 'fashion'},
               {label: 'خانه و آشپزخانه', value: 'home'},
               {label: 'خودرو و ابزار', value: 'car'},
             ]}
           />

           <StandardInput 
             label="شماره تماس پشتیبانی"
             placeholder="۰۲۱-۱۲۳۴۵۶۷۸"
             value={formData.phone}
             onChange={e => setFormData({...formData, phone: e.target.value})}
             type="tel"
             className="dir-ltr"
           />

           <StandardTextarea 
             label="درباره فروشگاه"
             placeholder="توضیحات کوتاهی در مورد فروشگاه بنویسید..."
             value={formData.description}
             onChange={e => setFormData({...formData, description: e.target.value})}
           />
           
           <StandardInput 
             label="آدرس پستی"
             value={formData.address}
             onChange={e => setFormData({...formData, address: e.target.value})}
           />
        </div>

        <button 
          onClick={handleRegister}
          className="w-full bg-apple-blue text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/20 active:scale-95 transition-transform"
        >
          ثبت درخواست فروشگاه
        </button>
      </div>
    </div>
  );
};

export default ShopRegister;