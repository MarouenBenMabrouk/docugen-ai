import React, { useState, useCallback } from 'react';
import { DocumentTemplate, GeneratedDocument, DocumentStatus, Employee } from '../types';
import { ArrowLeft, Printer, Download, Database, RefreshCw, CheckCircle, FileText, Search, Users } from 'lucide-react';
import { downloadHtmlAsDoc, downloadPdf, fillTemplate, printHtml } from '../utils';
import { MOCK_EMPLOYEES } from '../constants';

interface DocumentEditorProps {
  template: DocumentTemplate;
  onBack: () => void;
  onGenerate: (docData: Partial<GeneratedDocument>) => void;
  themeColor?: string;
}

export const DocumentEditor: React.FC<DocumentEditorProps> = ({ template, onBack, onGenerate, themeColor = 'blue' }) => {
  const initialData = template.variables.reduce((acc, v) => ({ ...acc, [v.key]: '' }), {});
  const [formData, setFormData] = useState<Record<string, string>>(initialData);
  const [isWordDownloading, setIsWordDownloading] = useState(false);
  const [isPdfDownloading, setIsPdfDownloading] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('');

  const handleChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleEmployeeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const empId = e.target.value;
      setSelectedEmployeeId(empId);
      
      if (!empId) return;

      const employee = MOCK_EMPLOYEES.find(emp => emp.id === empId);
      if (employee) {
          const newData = { ...formData };
          template.variables.forEach(variable => {
              const key = variable.key.toLowerCase();
              if (key.includes('name') && key.includes('candidate')) newData[variable.key] = `${employee.firstName} ${employee.lastName}`;
              else if (key.includes('name') && key.includes('receiving')) newData[variable.key] = `${employee.firstName} ${employee.lastName}`;
              else if (key.includes('address')) newData[variable.key] = employee.address;
              else if (key.includes('email')) newData[variable.key] = employee.email;
              else if (key.includes('title') || key.includes('position')) newData[variable.key] = employee.position;
              else if (key.includes('department')) newData[variable.key] = employee.department;
              else if (key.includes('salary') || key.includes('amount')) newData[variable.key] = employee.salary;
              else if (key.includes('start') || key.includes('date')) newData[variable.key] = employee.startDate;
              else if (key.includes('manager')) newData[variable.key] = employee.managerName;
          });
          setFormData(newData);
      }
  };

  const generatePreviewHtml = useCallback(() => {
    let html = template.content;
    template.variables.forEach(v => {
      const value = formData[v.key] || `<span style="background-color: #fef9c3; color: #854d0e;">[${v.label}]</span>`;
      const regex = new RegExp(`\\$\\{${v.key}\\}`, 'g'); 
      html = html.replace(regex, value);
    });
    return html;
  }, [template, formData]);

  const recordGeneration = () => {
    onGenerate({
        templateId: template.id,
        templateName: template.name,
        data: formData,
        status: DocumentStatus.GENERATED
    });
  };

  const handlePrint = () => {
    const content = fillTemplate(template, formData);
    printHtml(content);
    recordGeneration();
  };

  const handleDownloadPdf = async () => {
    setIsPdfDownloading(true);
    const content = fillTemplate(template, formData);
    const filename = `${template.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}`;
    await new Promise(resolve => setTimeout(resolve, 100));
    downloadPdf(content, filename);
    setIsPdfDownloading(false);
    recordGeneration();
  };

  const handleDownloadWord = () => {
    setIsWordDownloading(true);
    setTimeout(() => {
      const content = fillTemplate(template, formData);
      const filename = `${template.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}`;
      downloadHtmlAsDoc(content, filename);
      setIsWordDownloading(false);
      recordGeneration();
    }, 800);
  };

  const getButtonClass = () => {
      const base = "flex items-center px-4 py-2 text-white rounded-lg shadow-md transition-all font-medium disabled:opacity-75 disabled:cursor-not-allowed text-sm";
      switch(themeColor) {
          case 'red': return `${base} bg-red-600 hover:bg-red-700`;
          case 'green': return `${base} bg-green-600 hover:bg-green-700`;
          case 'indigo': return `${base} bg-indigo-600 hover:bg-indigo-700`;
          case 'slate': return `${base} bg-slate-600 hover:bg-slate-700`;
          default: return `${base} bg-blue-600 hover:bg-blue-700`;
      }
  };

  return (
    <div className="flex flex-col h-full md:h-[calc(100vh-100px)]">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 no-print gap-4">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Templates
        </button>
        
        <div className="flex flex-wrap gap-2 md:space-x-3">
           <button 
            onClick={handlePrint}
            className="flex items-center px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium text-sm"
            title="Print Document"
           >
             <Printer className="w-4 h-4 mr-2" />
             Print
           </button>

           <button 
            onClick={handleDownloadPdf}
            disabled={isPdfDownloading}
            className="flex items-center px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-red-700 dark:text-red-400 rounded-lg shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium disabled:opacity-50 text-sm"
            title="Download as PDF"
           >
             {isPdfDownloading ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
             ) : (
                <FileText className="w-4 h-4 mr-2" />
             )}
             PDF
           </button>

           <button 
             onClick={handleDownloadWord}
             disabled={isWordDownloading}
             className={getButtonClass()}
           >
             {isWordDownloading ? (
               <>
                 <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                 Processing...
               </>
             ) : (
               <>
                 <Download className="w-4 h-4 mr-2" />
                 Word
               </>
             )}
           </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 gap-8 overflow-hidden">
        {/* Left Panel: Inputs & Database */}
        <div className="w-full md:w-1/3 flex flex-col overflow-y-auto pr-2 no-print scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent pb-20 md:pb-0">
          
          {/* Employee Database Selection */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 p-5 rounded-xl border border-emerald-100 dark:border-emerald-800 mb-6 shadow-sm">
            <div className="flex items-center mb-3">
              <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mr-2" />
              <h3 className="text-emerald-900 dark:text-emerald-100 font-semibold">Employee Database</h3>
            </div>
            <p className="text-emerald-700 dark:text-emerald-300 text-xs mb-3">
              Select an employee to automatically populate the form fields.
            </p>
            
            <div className="relative">
                <Users className="absolute left-3 top-2.5 w-4 h-4 text-emerald-500" />
                <select 
                    value={selectedEmployeeId}
                    onChange={handleEmployeeSelect}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border-emerald-200 focus:ring-2 focus:ring-emerald-400 focus:border-transparent bg-white text-black dark:bg-slate-900 dark:text-white dark:border-slate-600 cursor-pointer"
                >
                    <option value="">-- Select Employee --</option>
                    {MOCK_EMPLOYEES.map(emp => (
                        <option key={emp.id} value={emp.id}>
                            {emp.firstName} {emp.lastName} - {emp.position}
                        </option>
                    ))}
                </select>
            </div>
          </div>

          {/* Manual Inputs */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm mb-6 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Document Details</h3>
              <div className="flex items-center text-xs text-green-600 dark:text-green-400 font-medium">
                <CheckCircle className="w-3 h-3 mr-1" />
                Template Loaded
              </div>
            </div>
            <div className="space-y-4">
              {template.variables.map((variable) => (
                <div key={variable.key}>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {variable.label}
                  </label>
                  {variable.type === 'textarea' ? (
                    <textarea
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow text-sm bg-white text-black dark:bg-slate-900 dark:text-white"
                      rows={3}
                      placeholder={variable.placeholder}
                      value={formData[variable.key]}
                      onChange={(e) => handleChange(variable.key, e.target.value)}
                    />
                  ) : (
                    <input
                      type={variable.type}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow text-sm bg-white text-black dark:bg-slate-900 dark:text-white"
                      placeholder={variable.placeholder}
                      value={formData[variable.key]}
                      onChange={(e) => handleChange(variable.key, e.target.value)}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Live Preview */}
        <div className="hidden md:flex flex-1 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-y-auto p-8 justify-center shadow-inner border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="w-full max-w-[210mm]">
             <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Preview</span>
                <span className="text-xs text-slate-400">A4 Format</span>
             </div>
             <div 
                className="a4-page transform scale-[0.9] origin-top"
                dangerouslySetInnerHTML={{ __html: generatePreviewHtml() }}
              />
          </div>
        </div>
        
        {/* Mobile Preview Warning */}
        <div className="md:hidden bg-amber-50 p-4 rounded-lg border border-amber-200 text-amber-800 text-center text-sm">
            Live preview is hidden on small screens. Use "Print" to view final layout.
        </div>
      </div>
    </div>
  );
};