
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, UserPlus, Calendar, DollarSign, Briefcase, TrendingUp } from 'lucide-react';
import { MOCK_EMPLOYEES } from '../constants';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export const HRDashboard: React.FC = () => {
  
  // Calculate Dept Data
  const deptData = MOCK_EMPLOYEES.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(deptData).map(key => ({ name: key, value: deptData[key] }));

  // Calculate Salary Data
  const salaryData = MOCK_EMPLOYEES.map(emp => ({
    name: emp.firstName,
    salary: parseInt(emp.salary.replace(/,/g, ''))
  }));

  return (
    <div className="space-y-6 animate-fade-in pb-10">
       {/* HR Metrics */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Employees</h3>
             <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
             </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-slate-800 dark:text-white">{MOCK_EMPLOYEES.length}</p>
            <span className="text-green-500 text-xs font-medium flex items-center">
               <TrendingUp className="w-3 h-3 mr-1" /> +12%
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">New Hires (Q1)</h3>
             <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
                <UserPlus className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
             </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-slate-800 dark:text-white">3</p>
            <span className="text-slate-400 text-xs">Since Jan 1st</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">On Leave Today</h3>
             <div className="p-2 bg-amber-50 dark:bg-amber-900/30 rounded-lg">
                <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
             </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-slate-800 dark:text-white">1</p>
            <span className="text-slate-400 text-xs">Alice Johnson</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Payroll Cost</h3>
             <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                <DollarSign className="w-5 h-5 text-purple-600 dark:text-purple-400" />
             </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-slate-800 dark:text-white">$45k</p>
            <span className="text-slate-400 text-xs">Monthly Avg</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-80 transition-colors">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Employees by Department</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', backgroundColor: '#fff', color: '#333' }} 
              />
              <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-80 transition-colors">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Salary Distribution (Top 5)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salaryData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#94a3b8" opacity={0.3} />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} unit="$" />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} width={80} />
              <Tooltip 
                cursor={{fill: '#f1f5f9'}}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', backgroundColor: '#fff', color: '#333' }} 
              />
              <Bar dataKey="salary" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities Mock */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Pending Actions</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
            <div className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mr-3">
                        <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">Leave Request: Michael Chen</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Requested 3 days annual leave for next week.</p>
                    </div>
                </div>
                <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">Review</button>
            </div>
             <div className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                        <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">Onboarding: New Developer</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Complete equipment setup for Sarah Lee.</p>
                    </div>
                </div>
                <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">View Checklist</button>
            </div>
        </div>
      </div>
    </div>
  );
};
