import React, { useState } from 'react';
import { MOCK_JOBS, MOCK_CANDIDATES } from '../constants';
import { Briefcase, User, MapPin, Clock } from 'lucide-react';

export const Recruitment: React.FC = () => {
  const stages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];

  return (
    <div className="space-y-6 animate-fade-in h-full flex flex-col">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Applicant Tracking System</h2>
        <div className="flex space-x-3">
             <button className="px-4 py-2 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700">
                 Manage Jobs ({MOCK_JOBS.length})
             </button>
             <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                 Post Job
             </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex space-x-4 min-w-[1000px] h-full pb-4">
            {stages.map(stage => (
                <div key={stage} className="flex-1 min-w-[250px] bg-slate-100 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-slate-700 dark:text-slate-200">{stage}</h3>
                        <span className="bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300 text-xs px-2 py-1 rounded-full font-bold">
                            {MOCK_CANDIDATES.filter(c => c.stage === stage).length}
                        </span>
                    </div>
                    
                    <div className="space-y-3 overflow-y-auto flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-300">
                        {MOCK_CANDIDATES.filter(c => c.stage === stage).map(candidate => (
                            <div key={candidate.id} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600 hover:shadow-md transition-shadow cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded">
                                        {candidate.role}
                                    </span>
                                    <span className="text-xs text-slate-400">2d</span>
                                </div>
                                <h4 className="font-bold text-slate-800 dark:text-white mb-1">{candidate.name}</h4>
                                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-3">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    Remote
                                </div>
                                {candidate.rating > 0 && (
                                    <div className="flex text-amber-400 text-xs">
                                        {'★'.repeat(candidate.rating)}
                                        {'☆'.repeat(5 - candidate.rating)}
                                    </div>
                                )}
                            </div>
                        ))}
                        {MOCK_CANDIDATES.filter(c => c.stage === stage).length === 0 && (
                            <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
                                No candidates
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};