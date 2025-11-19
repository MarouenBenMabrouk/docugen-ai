import React from 'react';
import { DocumentTemplate } from '../types';
import { FileText, ArrowRight } from 'lucide-react';

interface TemplateSelectorProps {
  templates: DocumentTemplate[];
  onSelect: (template: DocumentTemplate) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ templates, onSelect }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Select a Template</h2>
        <div className="flex space-x-2">
           {['All', 'Legal', 'HR', 'Business'].map(cat => (
             <button key={cat} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors">
                {cat}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div 
            key={template.id}
            className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer flex flex-col"
            onClick={() => onSelect(template)}
          >
            <div className="h-32 bg-slate-50 dark:bg-slate-900 flex items-center justify-center border-b border-slate-100 dark:border-slate-700 group-hover:bg-blue-50 dark:group-hover:bg-slate-800 transition-colors">
              <FileText className="w-12 h-12 text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors" />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-md uppercase tracking-wider">
                  {template.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{template.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">{template.description}</p>
              
              <div className="mt-auto pt-4 flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300">
                <span>Use Template</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};