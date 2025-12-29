import React, { useState } from 'react';
import { ArrowRight, Wand2, Camera, UploadCloud, Loader2, ChevronDown, CheckCircle2, Car, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { generateAdDescription } from '../services/geminiService';
import { Category } from '../types';
import { StandardInput, CurrencyInput, SelectBox, RadioGroup, StandardTextarea } from '../components/ui/FormElements';

// Sub-categories for dynamic rendering
const SUB_CATEGORIES: Record<string, string[]> = {
  [Category.VEHICLES]: ['سواری', 'موتورسیکلت', 'سنگین', 'قطعات'],
  [Category.ELECTRONICS]: ['موبایل', 'تبلت', 'لپ‌تاپ', 'کنسول'],
};

// Car Paint Schematic Component
const CarPaintSelector: React.FC<{ value: string[], onChange: (parts: string[]) => void }> = ({ value, onChange }) => {
  const parts = [
    { id: 'hood', label: 'کاپوت', d: 'M100 60 L140 60 L135 110 L105 110 Z' }, // Top
    { id: 'roof', label: 'سقف', d: 'M105 115 L135 115 L135 160 L105 160 Z' }, // Middle
    { id: 'trunk', label: 'صندوق', d: 'M105 165 L135 165 L140 190 L100 190 Z' }, // Bottom
    
    { id: 'fender_fl', label: 'گلگیر جلو چپ', d: 'M60 60 L95 60 L95 100 L60 80 Z' },
    { id: 'fender_fr', label: 'گلگیر جلو راست', d: 'M145 60 L180 60 L180 80 L145 100 Z' },
    
    { id: 'door_fl', label: 'درب جلو چپ', d: 'M60 85 L95 105 L95 140 L60 140 Z' },
    { id: 'door_fr', label: 'درب جلو راست', d: 'M145 105 L180 85 L180 140 L145 140 Z' },
    
    { id: 'door_bl', label: 'درب عقب چپ', d: 'M60 145 L95 145 L95 180 L70 180 Z' },
    { id: 'door_br', label: 'درب عقب راست', d: 'M145 145 L180 145 L170 180 L145 180 Z' },

    { id: 'fender_bl', label: 'گلگیر عقب چپ', d: 'M70 185 L95 185 L95 200 L80 200 Z' },
    { id: 'fender_br', label: 'گلگیر عقب راست', d: 'M145 185 L170 185 L160 200 L145 200 Z' },
  ];

  const togglePart = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter(p => p !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-4 flex flex-col items-center border border-gray-100 dark:border-slate-700">
      <p className="text-xs text-gray-500 mb-2">برای انتخاب قطعات رنگ‌دار روی تصویر کلیک کنید</p>
      <div className="relative w-48 h-64">
        <svg viewBox="0 0 240 250" className="w-full h-full drop-shadow-sm">
           {/* Base Car Shape for outline */}
           <path d="M50 80 L50 180 L70 200 L170 200 L190 180 L190 80 L170 60 L70 60 Z" fill="#e2e8f0" stroke="none" />
           
           {parts.map(part => {
             const isSelected = value.includes(part.id);
             return (
               <path 
                 key={part.id}
                 d={part.d}
                 fill={isSelected ? '#ef4444' : '#ffffff'}
                 stroke="#94a3b8"
                 strokeWidth="2"
                 onClick={() => togglePart(part.id)}
                 className="cursor-pointer transition-colors hover:fill-red-100"
               />
             )
           })}
        </svg>
      </div>
      <div className="flex gap-4 mt-2 text-xs">
         <div className="flex items-center gap-1">
           <div className="w-3 h-3 bg-white border border-slate-400 rounded-sm"></div>
           <span className="text-slate-600 dark:text-slate-400">بی‌رنگ</span>
         </div>
         <div className="flex items-center gap-1">
           <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
           <span className="text-slate-600 dark:text-slate-400">رنگ‌دار</span>
         </div>
      </div>
    </div>
  );
};

const PostAd: React.FC = () => {
  const navigate = useNavigate();
  
  // Basic Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category | ''>('');
  const [subCategory, setSubCategory] = useState('');
  const [keywords, setKeywords] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [images, setImages] = useState<string[]>([]);
  
  // AI State
  const [isGenerating, setIsGenerating] = useState(false);

  // Dynamic Fields State
  const [carDetails, setCarDetails] = useState({
    brand: '',
    year: '',
    color: '',
    mileage: '',
    fuel: 'benzin',
    chassisFront: 'plomb',
    chassisRear: 'plomb',
    bodyStatus: 'no-paint', // 'no-paint' | 'with-paint'
    paintedParts: [] as string[],
    expertSheet: null as string | null
  });

  const [mobileDetails, setMobileDetails] = useState({
    brand: '',
    ram: '',
    storage: '',
    simCount: '2'
  });

  const handleGenerateAI = async () => {
    if (!title || !keywords) {
      alert('لطفا عنوان و کلمات کلیدی را وارد کنید');
      return;
    }
    setIsGenerating(true);
    // Include dynamic details in prompt context
    const context = subCategory === 'سواری' 
      ? `خودرو ${carDetails.brand} مدل ${carDetails.year}، ${carDetails.mileage} کیلومتر، بدنه ${carDetails.bodyStatus === 'no-paint' ? 'بیرنگ' : 'رنگ دار'}`
      : '';
    
    const result = await generateAdDescription(title, `${keywords} ${context}`);
    setDescription(result);
    setIsGenerating(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setImages([...images, url]);
    }
  };

  const handleExpertSheetUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setCarDetails({...carDetails, expertSheet: url});
    }
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24 transition-colors">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">ثبت آگهی جدید</span>
        <div className="w-8" />
      </div>

      <div className="p-4 max-w-md mx-auto space-y-6">
        
        {/* Image Upload */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block px-1">تصاویر آگهی</label>
          <div className="flex gap-3 overflow-x-auto py-2 no-scrollbar">
            <label className="flex-shrink-0 w-24 h-24 rounded-2xl border-2 border-dashed border-gray-300 dark:border-slate-600 flex flex-col items-center justify-center text-gray-400 dark:text-slate-500 bg-gray-50 dark:bg-slate-800 cursor-pointer active:scale-95 transition-transform hover:border-apple-blue hover:text-apple-blue">
              <Camera size={24} />
              <span className="text-[10px] mt-1">افزودن عکس</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
            {images.map((img, idx) => (
              <div key={idx} className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-sm flex-shrink-0 group border border-gray-100 dark:border-slate-700">
                <img src={img} alt="upload" className="w-full h-full object-cover" />
                <button onClick={() => setImages(images.filter((_, i) => i !== idx))} className="absolute top-1 left-1 bg-red-500/80 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                   <ChevronDown size={12} className="rotate-45" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-4">
          <SelectBox 
            label="دسته‌بندی"
            value={category}
            onChange={(val) => {
               setCategory(val as Category);
               setSubCategory('');
            }}
            options={Object.values(Category).filter(c => c !== Category.ALL).map(c => ({ label: c, value: c }))}
          />

          {/* Sub Category */}
          {category && SUB_CATEGORIES[category] && (
            <div className="animate-[slideDown_0.3s_ease-out]">
              <SelectBox 
                label="زیر دسته"
                value={subCategory}
                onChange={(val) => setSubCategory(val)}
                options={SUB_CATEGORIES[category].map(s => ({ label: s, value: s }))}
              />
            </div>
          )}
        </div>

        {/* Dynamic Fields: CAR (Passenger) */}
        {category === Category.VEHICLES && subCategory === 'سواری' && (
          <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-4 animate-[fadeIn_0.5s_ease-out]">
             <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-slate-700">
               <Car size={18} className="text-apple-blue"/>
               مشخصات خودرو
             </h3>
             
             <div className="grid grid-cols-2 gap-4">
                <StandardInput 
                  label="مدل" 
                  placeholder="مثلا: ۲۰۶" 
                  value={carDetails.brand} 
                  onChange={e => setCarDetails({...carDetails, brand: e.target.value})}
                />
                <StandardInput 
                  label="سال تولید" 
                  type="number"
                  placeholder="۱۳۹۹" 
                  className="dir-ltr"
                  value={carDetails.year} 
                  onChange={e => setCarDetails({...carDetails, year: e.target.value})}
                />
                <StandardInput 
                  label="رنگ" 
                  value={carDetails.color} 
                  onChange={e => setCarDetails({...carDetails, color: e.target.value})}
                />
                <CurrencyInput 
                  label="کیلومتر"
                  value={carDetails.mileage}
                  onChange={(val) => setCarDetails({...carDetails, mileage: val})}
                  unit="km"
                />
             </div>

             {/* Chassis */}
             <div className="grid grid-cols-2 gap-4">
                <SelectBox 
                  label="شاسی جلو"
                  value={carDetails.chassisFront}
                  onChange={val => setCarDetails({...carDetails, chassisFront: val})}
                  options={[
                    {label: 'پلمپ', value: 'plomb'},
                    {label: 'ضربه خورده', value: 'damaged'},
                    {label: 'رنگ شده', value: 'painted'},
                  ]}
                />
                <SelectBox 
                  label="شاسی عقب"
                  value={carDetails.chassisRear}
                  onChange={val => setCarDetails({...carDetails, chassisRear: val})}
                  options={[
                    {label: 'پلمپ', value: 'plomb'},
                    {label: 'ضربه خورده', value: 'damaged'},
                    {label: 'رنگ شده', value: 'painted'},
                  ]}
                />
             </div>

             {/* Body Paint */}
             <div>
                <RadioGroup 
                  label="وضعیت بدنه"
                  value={carDetails.bodyStatus}
                  onChange={(val) => setCarDetails({...carDetails, bodyStatus: val})}
                  options={[
                    {label: 'بدون رنگ', value: 'no-paint'},
                    {label: 'رنگ‌دار', value: 'with-paint'}
                  ]}
                />

                {/* Schematic */}
                {carDetails.bodyStatus === 'with-paint' && (
                  <div className="mt-4">
                     <CarPaintSelector 
                        value={carDetails.paintedParts} 
                        onChange={(parts) => setCarDetails({...carDetails, paintedParts: parts})} 
                     />
                  </div>
                )}
             </div>

             {/* Expert Sheet Upload */}
             <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2 px-1">برگه کارشناسی رنگ (اختیاری)</label>
                <div 
                   onClick={() => document.getElementById('expert-upload')?.click()}
                   className="border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer hover:border-apple-blue transition-colors bg-gray-50 dark:bg-slate-800"
                >
                   {carDetails.expertSheet ? (
                     <div className="relative w-full h-32 rounded-lg overflow-hidden">
                        <img src={carDetails.expertSheet} className="w-full h-full object-cover" alt="Expert Report" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-bold">تغییر تصویر</div>
                     </div>
                   ) : (
                     <>
                        <Upload size={24} className="text-gray-400 mb-2" />
                        <span className="text-xs text-gray-500">آپلود تصویر کارشناسی</span>
                     </>
                   )}
                   <input id="expert-upload" type="file" className="hidden" accept="image/*" onChange={handleExpertSheetUpload} />
                </div>
             </div>
          </div>
        )}

        {/* Dynamic Fields: Mobile */}
        {category === Category.ELECTRONICS && subCategory === 'موبایل' && (
           <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-4 animate-[fadeIn_0.5s_ease-out]">
              <h3 className="font-bold text-slate-900 dark:text-white pb-2 border-b border-gray-100 dark:border-slate-700">مشخصات موبایل</h3>
              <div className="grid grid-cols-2 gap-4">
                 <StandardInput 
                   label="برند"
                   value={mobileDetails.brand} 
                   onChange={e => setMobileDetails({...mobileDetails, brand: e.target.value})} 
                 />
                 <SelectBox 
                    label="تعداد سیم‌کارت"
                    value={mobileDetails.simCount} 
                    onChange={val => setMobileDetails({...mobileDetails, simCount: val})}
                    options={[
                      {label: 'تک سیم', value: '1'},
                      {label: 'دو سیم', value: '2'},
                    ]}
                 />
                 <SelectBox 
                    label="حافظه داخلی"
                    value={mobileDetails.storage} 
                    onChange={val => setMobileDetails({...mobileDetails, storage: val})}
                    options={[
                      {label: '64 GB', value: '64'},
                      {label: '128 GB', value: '128'},
                      {label: '256 GB', value: '256'},
                      {label: '512 GB', value: '512'},
                    ]}
                 />
                 <SelectBox 
                    label="مقدار رم"
                    value={mobileDetails.ram} 
                    onChange={val => setMobileDetails({...mobileDetails, ram: val})}
                    options={[
                      {label: '4 GB', value: '4'},
                      {label: '6 GB', value: '6'},
                      {label: '8 GB', value: '8'},
                      {label: '12 GB', value: '12'},
                    ]}
                 />
              </div>
           </div>
        )}

        {/* Common Fields */}
        <div className="space-y-4">
          <StandardInput 
            label="عنوان آگهی"
            placeholder="مثلا: آیفون ۱۳ پرو مکس"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <CurrencyInput 
            label="قیمت"
            value={price}
            onChange={setPrice}
            placeholder="۰ (توافقی)"
          />
        </div>

        {/* AI Generator Section */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-5 rounded-3xl border border-indigo-100 dark:border-indigo-900/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
              <Wand2 size={16} />
            </div>
            <h3 className="font-bold text-indigo-900 dark:text-indigo-200 text-sm">تولید هوشمند توضیحات</h3>
          </div>
          
          <div className="space-y-3">
            <StandardInput 
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="ویژگی‌های کلیدی (مثلا: تخفیف پای معامله)"
              className="bg-transparent" // Override default styling if needed
            />
            <button 
              onClick={handleGenerateAI}
              disabled={isGenerating}
              className="w-full py-3.5 bg-indigo-600 text-white rounded-2xl text-sm font-bold shadow-md shadow-indigo-500/20 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              {isGenerating ? <Loader2 className="animate-spin" size={16}/> : <Wand2 size={16} />}
              {isGenerating ? 'در حال نوشتن...' : 'تولید متن با هوش مصنوعی'}
            </button>
          </div>
        </div>

        {/* Description */}
        <StandardTextarea 
          label="توضیحات کامل"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="توضیحات آگهی را بنویسید..."
        />

        {/* Submit Button */}
        <div className="pt-4">
          <button className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-slate-900/20 active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
            <UploadCloud size={20} />
            انتشار آگهی
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default PostAd;