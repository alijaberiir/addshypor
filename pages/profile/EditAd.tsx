import React, { useState } from 'react';
import { ArrowRight, Wand2, UploadCloud, Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { generateAdDescription } from '../../services/geminiService';
import { Category } from '../../types';
import { useToast } from '../../contexts/ToastContext';
import { StandardInput, CurrencyInput, SelectBox, StandardTextarea } from '../../components/ui/FormElements';

const EditAd: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { showToast } = useToast();
  
  // Simulating fetching data
  const [title, setTitle] = useState('آیفون ۱۳ پرومکس ۲۵۶ گیگابایت');
  const [category, setCategory] = useState<Category | ''>(Category.ELECTRONICS);
  const [keywords, setKeywords] = useState('');
  const [description, setDescription] = useState('گوشی بسیار تمیز...');
  const [price, setPrice] = useState('65000000');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAI = async () => {
    if (!title) return;
    setIsGenerating(true);
    const result = await generateAdDescription(title, keywords || title);
    setDescription(result);
    setIsGenerating(false);
  };

  const handleSave = () => {
    showToast('تغییرات با موفقیت ذخیره شد', 'success');
    navigate('/profile/my-ads');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24 transition-colors">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center justify-between">
        <button onClick={() => navigate('/profile/my-ads')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">ویرایش آگهی</span>
        <div className="w-8" />
      </div>

      <div className="p-4 max-w-md mx-auto space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <SelectBox 
            label="دسته‌بندی"
            value={category}
            onChange={(val) => setCategory(val as Category)}
            options={Object.values(Category).filter(c => c !== Category.ALL).map(c => ({ label: c, value: c }))}
          />

          <StandardInput 
            label="عنوان آگهی"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <CurrencyInput 
            label="قیمت"
            value={price}
            onChange={setPrice}
          />
        </div>

        {/* AI Update */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-5 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
            <button 
              onClick={handleGenerateAI}
              disabled={isGenerating}
              className="w-full py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-500/20 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              {isGenerating ? <Loader2 className="animate-spin" size={16}/> : <Wand2 size={16} />}
              بازنویسی توضیحات با هوش مصنوعی
            </button>
        </div>

        {/* Description */}
        <StandardTextarea 
          label="توضیحات"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Submit Button */}
        <div className="pt-4">
          <button 
            onClick={handleSave}
            className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-green-500/20 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            <UploadCloud size={20} />
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditAd;