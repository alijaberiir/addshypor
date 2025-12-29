import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Camera, Check, UploadCloud, AlertCircle } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import { useAuth } from '../../contexts/AuthContext';

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { phoneNumber } = useAuth();
  
  // Form State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nationalCode, setNationalCode] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  
  // Images
  const [frontCard, setFrontCard] = useState<string | null>(null);
  const [backCard, setBackCard] = useState<string | null>(null);
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setImg: (url: string) => void) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setImg(url);
    }
  };

  const handleSave = () => {
    if (!firstName || !lastName || !nationalCode) {
      showToast('لطفا فیلدهای الزامی (نام، نام خانوادگی، کد ملی) را پر کنید.', 'error');
      return;
    }
    if (nationalCode.length !== 10) {
      showToast('کد ملی باید ۱۰ رقم باشد.', 'error');
      return;
    }

    // Logic to save data would go here
    showToast('اطلاعات پروفایل با موفقیت بروزرسانی شد', 'success');
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center justify-between">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">ویرایش مشخصات</span>
        <button onClick={handleSave} className="p-2 text-apple-blue font-bold text-sm">
          ذخیره
        </button>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-6">
        
        {/* Verification Status */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-900/30 p-4 rounded-2xl flex gap-3">
          <AlertCircle className="text-yellow-600 dark:text-yellow-500 shrink-0" size={24} />
          <p className="text-xs text-yellow-800 dark:text-yellow-400 leading-5">
            برای دریافت تیک آبی تایید هویت، لطفا نام و کد ملی خود را دقیق وارد کرده و تصاویر کارت ملی را بارگذاری نمایید.
          </p>
        </div>

        {/* Personal Info */}
        <section className="space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm px-1">اطلاعات فردی</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">نام <span className="text-red-500">*</span></label>
               <input 
                 type="text" 
                 value={firstName} 
                 onChange={e => setFirstName(e.target.value)}
                 className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-apple-blue outline-none text-slate-800 dark:text-white"
               />
            </div>
            <div>
               <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">نام خانوادگی <span className="text-red-500">*</span></label>
               <input 
                 type="text" 
                 value={lastName} 
                 onChange={e => setLastName(e.target.value)}
                 className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-apple-blue outline-none text-slate-800 dark:text-white"
               />
            </div>
          </div>
          
          <div>
             <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">کد ملی <span className="text-red-500">*</span></label>
             <input 
               type="tel" 
               maxLength={10}
               value={nationalCode} 
               onChange={e => setNationalCode(e.target.value)}
               className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-apple-blue outline-none text-slate-800 dark:text-white dir-ltr text-right"
             />
          </div>

          <div>
             <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">ایمیل (اختیاری)</label>
             <input 
               type="email" 
               value={email} 
               onChange={e => setEmail(e.target.value)}
               className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-apple-blue outline-none text-slate-800 dark:text-white dir-ltr text-right"
             />
          </div>
          
           <div>
             <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">شماره موبایل (غیرقابل تغییر)</label>
             <input 
               type="tel" 
               value={phoneNumber || ''} 
               disabled
               className="w-full p-3 rounded-xl bg-gray-100 dark:bg-slate-700 border border-transparent text-gray-500 dark:text-gray-400 dir-ltr text-right"
             />
          </div>
        </section>

        {/* Address */}
        <section className="space-y-4 pt-4 border-t border-gray-200 dark:border-slate-700">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm px-1">آدرس و سکونت</h3>
          <div>
             <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">آدرس محل سکونت</label>
             <textarea 
               rows={2}
               value={address} 
               onChange={e => setAddress(e.target.value)}
               className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-apple-blue outline-none text-slate-800 dark:text-white text-sm"
             />
          </div>
          <div>
             <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">کد پستی</label>
             <input 
               type="tel" 
               maxLength={10}
               value={postalCode} 
               onChange={e => setPostalCode(e.target.value)}
               className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-apple-blue outline-none text-slate-800 dark:text-white dir-ltr text-right"
             />
          </div>
        </section>

        {/* ID Card Scans */}
        <section className="space-y-4 pt-4 border-t border-gray-200 dark:border-slate-700">
           <h3 className="font-bold text-slate-900 dark:text-white text-sm px-1">تصاویر کارت ملی (جهت احراز هویت)</h3>
           <div className="grid grid-cols-2 gap-4">
             
             {/* Front */}
             <div className="relative aspect-[1.6] rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 flex flex-col items-center justify-center overflow-hidden hover:border-apple-blue transition-colors">
                {frontCard ? (
                  <img src={frontCard} className="w-full h-full object-cover" alt="Front" />
                ) : (
                  <div className="flex flex-col items-center text-gray-400 dark:text-gray-500">
                    <Camera size={24} />
                    <span className="text-[10px] mt-1">روی کارت</span>
                  </div>
                )}
                <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleImageUpload(e, setFrontCard)} />
             </div>

             {/* Back */}
             <div className="relative aspect-[1.6] rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 flex flex-col items-center justify-center overflow-hidden hover:border-apple-blue transition-colors">
                {backCard ? (
                  <img src={backCard} className="w-full h-full object-cover" alt="Back" />
                ) : (
                  <div className="flex flex-col items-center text-gray-400 dark:text-gray-500">
                    <Camera size={24} />
                    <span className="text-[10px] mt-1">پشت کارت</span>
                  </div>
                )}
                <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleImageUpload(e, setBackCard)} />
             </div>

           </div>
        </section>
      </div>
    </div>
  );
};

export default EditProfile;