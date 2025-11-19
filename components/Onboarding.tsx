import React from 'react';
import { MOCK_ONBOARDING } from '../constants';
import { CheckSquare, Square, UserPlus, ChevronRight } from 'lucide-react';

export const Onboarding: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Onboarding</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center">
          <UserPlus className="w-4 h-4 mr-2" />
          Start Onboarding
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {MOCK_ONBOARDING.map(process => (
            <div key={process.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{process.employeeName}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Starting: {process.startDate} • {process.department}</p>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{process.progress}%</div>
                        <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Complete</div>
                    </div>
                </div>
                <div className="p-6 bg-slate-50 dark:bg-slate-900/50">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Checklist</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {process.tasks.map(task => (
                            <div key={task.id} className="flex items-center bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                                <div className={`mr-3 ${task.status === 'Completed' ? 'text-green-500' : 'text-slate-300'}`}>
                                    {task.status === 'Completed' ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                                </div>
                                <div className="flex-1">
                                    <p className={`text-sm font-medium ${task.status === 'Completed' ? 'text-slate-500 line-through' : 'text-slate-800 dark:text-white'}`}>{task.title}</p>
                                    <p className="text-xs text-slate-400">Assignee: {task.assignee}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                 <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 text-center">
                    <button className="text-sm font-medium text-blue-600 dark:text-blue-400 flex items-center justify-center w-full hover:underline">
                        Manage Checklist <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                 </div>
            </div>
        ))}
      </div>
    </div>
  );
};