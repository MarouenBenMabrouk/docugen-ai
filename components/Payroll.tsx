
import React from 'react';
import { DollarSign, Download, Calendar, CheckCircle2 } from 'lucide-react';
import { MOCK_EMPLOYEES } from '../constants';

export const Payroll: React.FC = () => {
  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
  const totalPayroll = MOCK_EMPLOYEES.reduce((acc, emp) => acc + parseInt(emp.salary.replace(/,/g, '')), 0) / 12;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center bg-indigo-600 rounded-xl p-6 text-white shadow-lg shadow-indigo-900/20">
         <div>
            <h2 className="text-2xl font-bold mb-1">Payroll Overview</h2>
            <p className="text-indigo-100 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Period: {currentMonth}
            </p>
         </div>
         <div className="mt-4 md:mt-0 text-right">
            <p className="text-indigo-200 text-sm font-medium">Total Disbursement</p>
            <p className="text-3xl font-bold">${totalPayroll.toLocaleString(undefined, {maximumFractionDigits: 0})}</p>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Payment Status</h3>
            <div className="flex items-center justify-between mb-2">
                <span className="text-slate-600 dark:text-slate-400">Processed</span>
                <span className="font-bold text-green-600 dark:text-green-400">98%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mb-6">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '98%' }}></div>
            </div>
            <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Next Pay Date</span>
                    <span className="font-medium text-slate-800 dark:text-white">Oct 31, 2025</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Pending Reviews</span>
                    <span className="font-medium text-slate-800 dark:text-white">0</span>
                </div>
            </div>
         </div>

         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
                <button className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-left">
                    <DollarSign className="w-6 h-6 text-blue-600 mb-2" />
                    <p className="font-medium text-slate-800 dark:text-white text-sm">Run Off-Cycle</p>
                </button>
                 <button className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-left">
                    <Download className="w-6 h-6 text-purple-600 mb-2" />
                    <p className="font-medium text-slate-800 dark:text-white text-sm">Export Reports</p>
                </button>
            </div>
         </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
         <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Employee Payslips</h3>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                        <th className="px-6 py-3 text-slate-500 dark:text-slate-400">Employee</th>
                        <th className="px-6 py-3 text-slate-500 dark:text-slate-400">Gross Pay</th>
                        <th className="px-6 py-3 text-slate-500 dark:text-slate-400">Taxes</th>
                        <th className="px-6 py-3 text-slate-500 dark:text-slate-400">Net Pay</th>
                        <th className="px-6 py-3 text-slate-500 dark:text-slate-400">Status</th>
                        <th className="px-6 py-3"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {MOCK_EMPLOYEES.slice(0, 5).map(emp => {
                        const gross = parseInt(emp.salary.replace(/,/g, '')) / 12;
                        const net = gross * 0.75;
                        const tax = gross * 0.25;
                        return (
                            <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">{emp.firstName} {emp.lastName}</td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">${gross.toLocaleString(undefined, {maximumFractionDigits: 2})}</td>
                                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">${tax.toLocaleString(undefined, {maximumFractionDigits: 2})}</td>
                                <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">${net.toLocaleString(undefined, {maximumFractionDigits: 2})}</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center text-xs font-medium text-green-600 dark:text-green-400">
                                        <CheckCircle2 className="w-3 h-3 mr-1" /> Paid
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-blue-600 dark:text-blue-400 hover:underline text-xs">View Slip</button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
