import React, { useState } from 'react';
import { AppSettings } from '../types';
import { Save, Building, Calendar, CreditCard, Palette, Upload, Image as ImageIcon } from 'lucide-react';

interface SettingsProps {
  settings: AppSettings;
  onSave: (newSettings: AppSettings) => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, onSave }) => {
  const [formState, setFormState] = useState<AppSettings>(settings);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (key: keyof AppSettings, value: string) => {
    setFormState(prev => ({ ...prev, [key]: value }));
    setIsSaved(false);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormState(prev => ({ ...prev, logoDataUrl: reader.result as string }));
            setIsSaved(false);
        };
        reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formState);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Company Information */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center mb-4 border-b border-slate-100 dark:border-slate-700 pb-4">
            <Building className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Organization Details</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Logo Upload */}
             <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Organization Logo</label>
                <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                        {formState.logoDataUrl ? (
                            <img src={formState.logoDataUrl} alt="Logo Preview" className="h-full w-full object-contain" />
                        ) : (
                            <ImageIcon className="w-6 h-6 text-slate-400" />
                        )}
                    </div>
                    <div className="flex-1">
                        <label className="cursor-pointer inline-flex items-center px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors shadow-sm">
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Logo
                            <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                        </label>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Recommended: PNG or JPG, max 1MB.</p>
                    </div>
                </div>
             </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Company Name</label>
              <input
                type="text"
                value={formState.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white text-black dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Default Currency</label>
              <div className="relative">
                 <CreditCard className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                 <select
                  value={formState.currency}
                  onChange={(e) => handleChange('currency', e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white text-black dark:bg-slate-900 dark:text-white"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="TND">TND (DT)</option>
                </select>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Headquarters Address</label>
              <textarea
                value={formState.companyAddress}
                onChange={(e) => handleChange('companyAddress', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white text-black dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Formatting Preferences */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
           <div className="flex items-center mb-4 border-b border-slate-100 dark:border-slate-700 pb-4">
            <Palette className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" />
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Preferences</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date Format</label>
              <div className="relative">
                 <Calendar className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                 <select
                  value={formState.dateFormat}
                  onChange={(e) => handleChange('dateFormat', e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white text-black dark:bg-slate-900 dark:text-white"
                >
                  <option value="YYYY-MM-DD">YYYY-MM-DD (ISO)</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY (US)</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY (EU)</option>
                </select>
              </div>
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Theme Accent</label>
              <select
                  value={formState.themeColor}
                  onChange={(e) => handleChange('themeColor', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white text-black dark:bg-slate-900 dark:text-white"
                >
                  <option value="blue">Blue (Default)</option>
                  <option value="indigo">Indigo</option>
                  <option value="slate">Slate</option>
                  <option value="green">Green</option>
                  <option value="red">Red</option>
                </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-4">
           {isSaved && (
             <span className="text-green-600 dark:text-green-400 text-sm font-medium animate-fade-in">Settings saved successfully!</span>
           )}
           <button
            type="submit"
            className={`flex items-center px-6 py-2.5 text-white rounded-lg font-medium transition-colors shadow-sm ${
              formState.themeColor === 'red' ? 'bg-red-600 hover:bg-red-700' :
              formState.themeColor === 'green' ? 'bg-green-600 hover:bg-green-700' :
              formState.themeColor === 'indigo' ? 'bg-indigo-600 hover:bg-indigo-700' :
              formState.themeColor === 'slate' ? 'bg-slate-600 hover:bg-slate-700' :
              'bg-blue-600 hover:bg-blue-700'
            }`}
           >
             <Save className="w-4 h-4 mr-2" />
             Save Changes
           </button>
        </div>

      </form>
    </div>
  );
};