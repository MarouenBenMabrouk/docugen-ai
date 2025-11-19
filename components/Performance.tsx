import React from 'react';
import { MOCK_REVIEWS } from '../constants';
import { Star, TrendingUp, AlertCircle } from 'lucide-react';

export const Performance: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Performance Reviews</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          Start Cycle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-slate-500 text-sm mb-2">Avg Team Score</h3>
            <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-slate-800 dark:text-white">4.2</span>
                <span className="text-sm text-green-500 font-medium mb-1 flex items-center"><TrendingUp className="w-3 h-3 mr-1"/> +0.3</span>
            </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-slate-500 text-sm mb-2">Completion Rate</h3>
            <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-slate-800 dark:text-white">78%</span>
                <span className="text-sm text-slate-400 mb-1">22% Pending</span>
            </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-slate-500 text-sm mb-2">Review Cycle</h3>
            <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-slate-800 dark:text-white">Q1 '24</span>
                <span className="text-sm text-blue-500 font-medium mb-1">In Progress</span>
            </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                <tr>
                    <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Employee</th>
                    <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Reviewer</th>
                    <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Score</th>
                    <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {MOCK_REVIEWS.map((review) => (
                    <tr key={review.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                        <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">{review.employeeName}</td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{review.reviewer}</td>
                        <td className="px-6 py-4">
                            <div className="flex items-center">
                                <span className="font-bold mr-2 text-slate-700 dark:text-slate-300">{review.score > 0 ? review.score : '-'}</span>
                                <div className="flex text-amber-400 text-xs">
                                    {[1,2,3,4,5].map(s => (
                                        <Star key={s} className={`w-3 h-3 ${s <= review.score ? 'fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
                                    ))}
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                             <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                 review.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                                 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                             }`}>
                                {review.status}
                             </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                            <button className="text-blue-600 hover:underline dark:text-blue-400">View Details</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};