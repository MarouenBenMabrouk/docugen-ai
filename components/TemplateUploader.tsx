import React, { useState, useRef } from 'react';
import { DocumentTemplate, TemplateVariable } from '../types';
import { Upload, FileText, Plus, Trash2, AlertCircle, Check, ArrowRight } from 'lucide-react';

interface TemplateUploaderProps {
  onSave: (template: DocumentTemplate) => void;
  onCancel: () => void;
}

export const TemplateUploader: React.FC<TemplateUploaderProps> = ({ onSave, onCancel }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Template Metadata
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'Legal' | 'HR' | 'Business' | 'Personal'>('Business');
  
  // Extracted Content & Variables
  const [content, setContent] = useState('');
  const [variables, setVariables] = useState<TemplateVariable[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (!selectedFile.name.endsWith('.docx')) {
        setError('Please upload a valid Microsoft Word (.docx) file.');
        return;
      }
      setFile(selectedFile);
      setError(null);
      
      // Auto-fill name from filename if empty
      if (!name) {
        setName(selectedFile.name.replace('.docx', '').replace(/[_-]/g, ' '));
      }
    }
  };

  const extractVariables = (html: string): TemplateVariable[] => {
    // Regex to find ${variableName} patterns
    // Note: Word sometimes splits text into multiple spans, which might break this regex.
    // Ideally, users should ensure placeholders are typed continuously or formatted as "Plain Text" in Word.
    const regex = /\$\{([a-zA-Z0-9_]+)\}/g;
    const matches = new Set<string>();
    let match;
    
    while ((match = regex.exec(html)) !== null) {
      matches.add(match[1]);
    }
    
    return Array.from(matches).map(key => ({
      key,
      label: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim(), // CamelCase to Label
      type: 'text',
      placeholder: `Enter ${key}...`,
      description: ''
    }));
  };

  const processFile = () => {
    if (!file) return;
    
    // Check if mammoth library is loaded globally
    // @ts-ignore
    const mammothLib = window.mammoth;
    if (!mammothLib) {
        setError("Document processing library (Mammoth) is not loaded. Please check your internet connection or refresh the page.");
        return;
    }

    setIsProcessing(true);
    setError(null);
    
    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const arrayBuffer = event.target?.result;
        if (!arrayBuffer) {
            throw new Error("Empty file content");
        }
        
        mammothLib.convertToHtml({ arrayBuffer: arrayBuffer })
          .then((result: any) => {
            const html = result.value;
            setContent(html);
            
            const extractedVars = extractVariables(html);
            if (extractedVars.length === 0) {
                // Warning but not blocking
                setError("No variables in format ${variable_name} were found. You can add them manually in the next step.");
            }
            
            setVariables(extractedVars);
            
            setIsProcessing(false);
            setStep(2);
          })
          .catch((err: any) => {
            console.error("Mammoth conversion error:", err);
            setError("Failed to parse document structure. Please ensure it is a valid .docx file.");
            setIsProcessing(false);
          });
      } catch (e) {
         console.error("Processing error:", e);
         setError("An unexpected error occurred while reading the file.");
         setIsProcessing(false);
      }
    };

    reader.onerror = (e) => {
        console.error("FileReader error:", e);
        setError("Failed to read file from disk.");
        setIsProcessing(false);
    };

    reader.readAsArrayBuffer(file);
  };

  const updateVariable = (index: number, field: keyof TemplateVariable, value: string) => {
    const newVars = [...variables];
    // @ts-ignore
    newVars[index][field] = value;
    setVariables(newVars);
  };

  const removeVariable = (index: number) => {
    setVariables(variables.filter((_, i) => i !== index));
  };

  const addVariable = () => {
    setVariables([...variables, {
      key: `new_variable_${variables.length + 1}`,
      label: 'New Variable',
      type: 'text',
      placeholder: '',
      description: ''
    }]);
  };

  const handleSave = () => {
    if (!name || !content) {
      setError("Template name and content are required.");
      return;
    }

    const newTemplate: DocumentTemplate = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      description,
      category,
      content,
      variables,
      thumbnailUrl: ''
    };

    onSave(newTemplate);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden animate-fade-in transition-colors">
      <div className="p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Upload New Template</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Step {step} of 2: {step === 1 ? 'Upload & Details' : 'Configure Variables'}</p>
        </div>
        <button onClick={onCancel} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 text-sm">Cancel</button>
      </div>

      <div className="p-8">
        {error && (
          <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg flex items-start text-sm">
            <AlertCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            {/* File Upload Zone */}
            <div 
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${file ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
              onClick={() => !isProcessing && fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".docx" 
                onChange={handleFileChange}
                disabled={isProcessing}
              />
              <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full shadow-sm flex items-center justify-center mx-auto mb-4">
                {file ? <FileText className="w-8 h-8 text-blue-500" /> : <Upload className="w-8 h-8 text-slate-400" />}
              </div>
              {file ? (
                <>
                  <p className="text-lg font-medium text-slate-800 dark:text-white">{file.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-3 font-medium">Click to change file</p>
                </>
              ) : (
                <>
                  <p className="text-lg font-medium text-slate-800 dark:text-white">Click to upload .docx file</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Make sure your file contains <code>${`{variable_name}`}</code> placeholders</p>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Template Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-black dark:bg-slate-900 dark:text-white"
                  placeholder="e.g. Standard Service Agreement"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isProcessing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-black dark:bg-slate-900 dark:text-white"
                  value={category}
                  // @ts-ignore
                  onChange={(e) => setCategory(e.target.value)}
                  disabled={isProcessing}
                >
                  <option value="Business">Business</option>
                  <option value="Legal">Legal</option>
                  <option value="HR">HR</option>
                  <option value="Personal">Personal</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
              <textarea 
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-black dark:bg-slate-900 dark:text-white"
                rows={3}
                placeholder="Briefly describe what this template is used for..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isProcessing}
              />
            </div>

            <div className="flex justify-end pt-4">
              <button 
                onClick={processFile}
                disabled={!file || !name || isProcessing}
                className="flex items-center px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isProcessing ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing Document...
                    </>
                ) : (
                    <>
                        Next: Configure Variables
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                )}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="mb-6 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1 flex items-center">
                <Check className="w-4 h-4 mr-2" />
                {variables.length} Variables Detected
              </h4>
              <p className="text-sm text-blue-600 dark:text-blue-300">
                We found these placeholders in your document. Configure how they should appear in the input form.
              </p>
            </div>

            <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
              {variables.length === 0 && (
                 <p className="text-center text-slate-400 italic py-4">No variables found automatically. Click below to add them manually.</p>
              )}
              {variables.map((v, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-3">
                      <label className="text-xs text-slate-500 font-medium block mb-1">Template Key</label>
                      <div className="relative">
                          <span className="absolute left-2 top-1.5 text-slate-400 text-xs">$</span>
                          <span className="absolute left-3.5 top-1.5 text-slate-400 text-xs">{'{'}</span>
                          <input 
                            type="text" 
                            value={v.key} 
                            onChange={(e) => updateVariable(idx, 'key', e.target.value)}
                            className="w-full pl-6 pr-2 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded focus:border-blue-500 outline-none font-mono text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800" 
                            placeholder="key_name"
                          />
                          <span className="absolute right-2 top-1.5 text-slate-400 text-xs">{'}'}</span>
                      </div>
                    </div>
                    <div className="md:col-span-3">
                      <label className="text-xs text-slate-500 font-medium block mb-1">Form Label</label>
                      <input 
                        type="text" 
                        value={v.label} 
                        onChange={(e) => updateVariable(idx, 'label', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded focus:border-blue-500 outline-none bg-white dark:bg-slate-800 text-black dark:text-white" 
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className="text-xs text-slate-500 font-medium block mb-1">Input Type</label>
                      <select 
                        value={v.type} 
                        onChange={(e) => updateVariable(idx, 'type', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded focus:border-blue-500 outline-none bg-white dark:bg-slate-800 text-black dark:text-white"
                      >
                        <option value="text">Text Input</option>
                        <option value="date">Date Picker</option>
                        <option value="number">Number</option>
                        <option value="textarea">Multi-line Text</option>
                      </select>
                    </div>
                    <div className="md:col-span-3">
                       <label className="text-xs text-slate-500 font-medium block mb-1">Placeholder</label>
                       <input 
                        type="text" 
                        value={v.placeholder || ''} 
                        onChange={(e) => updateVariable(idx, 'placeholder', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-slate-300 dark:border-slate-600 rounded focus:border-blue-500 outline-none bg-white dark:bg-slate-800 text-black dark:text-white" 
                        placeholder="Example value..."
                      />
                    </div>
                  </div>
                  <button 
                    onClick={() => removeVariable(idx)}
                    className="mt-6 text-slate-400 hover:text-red-500 transition-colors"
                    title="Remove variable"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            
            <button 
              onClick={addVariable}
              className="text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center hover:text-blue-800 dark:hover:text-blue-300 mb-8"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Variable Manually
            </button>

            <div className="flex justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
              <button 
                onClick={() => setStep(1)}
                className="px-4 py-2 text-slate-600 dark:text-slate-400 font-medium hover:text-slate-900 dark:hover:text-white"
              >
                Back
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all shadow-sm hover:shadow"
              >
                Save Template
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};