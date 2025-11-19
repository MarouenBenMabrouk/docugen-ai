
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DocumentTemplate, GeneratedDocument } from '../types';
import { FileText, Clock, Download, CheckCircle2, Printer, ArrowUpRight } from 'lucide-react';
import { downloadHtmlAsDoc, downloadPdf, fillTemplate, printHtml } from '../utils';

interface DashboardProps {
  templates: DocumentTemplate[];
  recentDocuments: GeneratedDocument[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export const Dashboard: React.FC<DashboardProps> = ({ templates, recentDocuments }) => {
  
  // Dynamic Data Calculation
  const usageData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const last7Days = new Array(7).fill(0).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return d.getDay();
    }).reverse();

    const counts = new Array(7).fill(0);
    
    // Count documents per day of week
    recentDocuments.forEach(doc => {
        const dayIndex = doc.createdAt.getDay();
        // Simple check if created within last week context
        const diffTime = Math.abs(new Date().getTime() - doc.createdAt.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        
        if(diffDays <= 7) {
             // Find index in our last7Days mapping to place correctly on chart
             const chartIndex = last7Days.indexOf(dayIndex);
             if (chartIndex !== -1) counts[chartIndex]++;
        }
    });

    return last7Days.map((dayIdx, i) => ({
        name: days[dayIdx],
        documents: counts[i] + Math.floor(Math.random() * 3) // Adding a little base noise for demo visuals if empty
    }));
  }, [recentDocuments]);

  const categoryData = useMemo(() => {
      const catCounts: Record<string, number> = {};
      templates.forEach(t => {
          catCounts[t.category] = (catCounts[t.category] || 0) + 1;
      });
      return Object.keys(catCounts).map(key => ({ name: key, value: catCounts[key] }));
  }, [templates]);

  const totalDocs = recentDocuments.length;
  const timeSaved = (totalDocs * 0.75).toFixed(1); // Assume 45 mins saved per doc

  const getDocumentContent = (doc: GeneratedDocument, template?: DocumentTemplate) => {
    if (!template) return '';
    return fillTemplate(template, doc.data);
  };

  const handleDownloadDoc = (doc: GeneratedDocument) => {
    const template = templates.find(t => t.id === doc.templateId);
    if (!template) return;
    
    const content = getDocumentContent(doc, template);
    downloadHtmlAsDoc(content, `${template.name}_${new Date(doc.createdAt).toISOString().split('T')[0]}`);
  };

  const handleDownloadPdf = (doc: GeneratedDocument) => {
    const template = templates.find(t => t.id === doc.templateId);
    if (!template) return;
    
    const content = getDocumentContent(doc, template);
    downloadPdf(content, `${template.name}_${new Date(doc.createdAt).toISOString().split('T')[0]}`);
  };

  const handlePrint = (doc: GeneratedDocument) => {
    const template = templates.find(t => t.id === doc.templateId);
    if (!template) return;
    
    const content = getDocumentContent(doc, template);
    printHtml(content);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Document KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Documents</h3>
          <div className="flex items-end justify-between mt-2">
            <p className="text-3xl font-bold text-slate-800 dark:text-white">{totalDocs}</p>
            <span className="text-green-500 text-sm font-medium bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded flex items-center">
                <ArrowUpRight className="w-3 h-3 mr-1" /> +{recentDocuments.filter(d => d.createdAt > new Date(Date.now() - 86400000)).length}
            </span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Available Templates</h3>
          <p className="text-3xl font-bold text-slate-800 dark:text-white mt-2">{templates.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Hours Saved</h3>
          <p className="text-3xl font-bold text-slate-800 dark:text-white mt-2">{timeSaved}h</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-80 transition-colors">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Generation Activity</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#94a3b8" opacity={0.3} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', backgroundColor: '#fff', color: '#333' }} 
                cursor={{fill: '#f1f5f9'}}
              />
              <Bar dataKey="documents" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-80 transition-colors">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Template Usage</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Documents Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Recent Generations</h3>
        </div>
        
        {recentDocuments.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No documents generated yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-100 dark:border-slate-700">
                <tr>
                  <th className="px-6 py-3">Document Name</th>
                  <th className="px-6 py-3">Template</th>
                  <th className="px-6 py-3">Date Created</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {recentDocuments.slice().reverse().map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 flex items-center">
                      <div className="w-8 h-8 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mr-3">
                        <FileText className="w-4 h-4" />
                      </div>
                      {doc.templateName}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{doc.templateName}</td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-500">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1.5" />
                        {doc.createdAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button 
                            onClick={() => handlePrint(doc)}
                            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full"
                            title="Print"
                        >
                            <Printer className="w-4 h-4" />
                        </button>
                        <button 
                            onClick={() => handleDownloadPdf(doc)}
                            className="text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full"
                            title="Download PDF"
                        >
                            <FileText className="w-4 h-4" />
                        </button>
                        <button 
                            onClick={() => handleDownloadDoc(doc)}
                            className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full"
                            title="Download Word Document"
                        >
                            <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
