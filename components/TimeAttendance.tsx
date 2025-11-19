import React, { useState } from 'react';
import { User, LeaveRequest } from '../types';
import { Calendar, CheckCircle, XCircle, Plus } from 'lucide-react';
import { Modal } from './Modal';

interface TimeAttendanceProps {
  currentUser: User;
  requests: LeaveRequest[];
  onRequestLeave: (req: LeaveRequest) => void;
  onUpdateRequestStatus: (id: string, status: 'approved' | 'rejected' | 'manager_approved') => void;
}

export const TimeAttendance: React.FC<TimeAttendanceProps> = ({ 
  currentUser, 
  requests, 
  onRequestLeave, 
  onUpdateRequestStatus 
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form Data
  const [leaveType, setLeaveType] = useState('Annual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    if (action === 'reject') {
        onUpdateRequestStatus(id, 'rejected');
    } else {
        // Approval Logic
        if (currentUser.role === 'dept_manager') {
            onUpdateRequestStatus(id, 'manager_approved');
        } else if (currentUser.role === 'hr_admin') {
            onUpdateRequestStatus(id, 'approved');
        }
    }
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: LeaveRequest = {
        id: `lr_${Math.floor(Math.random() * 10000)}`,
        employeeId: currentUser.id,
        employeeName: currentUser.name,
        // @ts-ignore
        type: leaveType,
        startDate,
        endDate,
        reason,
        status: 'pending'
    };
    onRequestLeave(newRequest);
    setIsModalOpen(false);
    // Reset form
    setStartDate('');
    setEndDate('');
    setReason('');
  };

  const getVisibleRequests = () => {
    return requests.filter(req => {
      if (currentUser.role === 'employee') {
        return req.employeeId === currentUser.id;
      }
      if (currentUser.role === 'dept_manager') {
        return true; // Simplified for demo
      }
      if (currentUser.role === 'hr_admin') {
        return true;
      }
      return false;
    }).filter(req => {
        if (activeTab === 'all') return true;
        if (activeTab === 'pending') return req.status === 'pending' || req.status === 'manager_approved';
        if (activeTab === 'approved') return req.status === 'approved';
        return true;
    });
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">Approved</span>;
      case 'manager_approved': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">Manager Approved</span>;
      case 'rejected': return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">Rejected</span>;
      default: return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">Pending</span>;
    }
  };

  const canApprove = (req: LeaveRequest) => {
    if (req.status === 'rejected' || req.status === 'approved') return false;
    
    if (currentUser.role === 'dept_manager' && req.status === 'pending') return true;
    if (currentUser.role === 'hr_admin' && req.status === 'manager_approved') return true;
    // HR override for demo
    if (currentUser.role === 'hr_admin' && req.status === 'pending') return true;
    
    return false;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Time & Attendance</h2>
        {currentUser.role === 'employee' && (
            <button 
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center"
            >
            <Plus className="w-4 h-4 mr-2" />
            New Request
            </button>
        )}
      </div>

      {/* Role Specific Info Box */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-4 rounded-lg text-sm text-indigo-800 dark:text-indigo-200">
        <p className="font-semibold">Current View: {currentUser.role.replace('_', ' ').toUpperCase()}</p>
        <p className="mt-1 opacity-80">
            {currentUser.role === 'employee' && "You can view your requests and submit new ones."}
            {currentUser.role === 'dept_manager' && "You must approve 'Pending' requests from your team."}
            {currentUser.role === 'hr_admin' && "You must give final approval to 'Manager Approved' requests."}
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
         <div className="border-b border-slate-200 dark:border-slate-700 px-6 py-3 flex space-x-6">
            <button onClick={() => setActiveTab('all')} className={`text-sm font-medium pb-3 border-b-2 transition-colors ${activeTab === 'all' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>All Requests</button>
            <button onClick={() => setActiveTab('pending')} className={`text-sm font-medium pb-3 border-b-2 transition-colors ${activeTab === 'pending' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>Pending Action</button>
            <button onClick={() => setActiveTab('approved')} className={`text-sm font-medium pb-3 border-b-2 transition-colors ${activeTab === 'approved' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>History</button>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Employee</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Type</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Dates</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Reason</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Status</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {getVisibleRequests().map((req) => (
                        <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">{req.employeeName}</td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{req.type}</td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                <div className="flex items-center">
                                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                                    {req.startDate}
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300 italic">"{req.reason}"</td>
                            <td className="px-6 py-4">{getStatusBadge(req.status)}</td>
                            <td className="px-6 py-4 text-right">
                                {canApprove(req) && (
                                    <div className="flex justify-end space-x-2">
                                        <button 
                                            onClick={() => handleAction(req.id, 'approve')}
                                            className="p-1 text-green-600 hover:bg-green-50 rounded dark:hover:bg-green-900/20" 
                                            title="Approve"
                                        >
                                            <CheckCircle className="w-5 h-5" />
                                        </button>
                                        <button 
                                            onClick={() => handleAction(req.id, 'reject')}
                                            className="p-1 text-red-600 hover:bg-red-50 rounded dark:hover:bg-red-900/20" 
                                            title="Reject"
                                        >
                                            <XCircle className="w-5 h-5" />
                                        </button>
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Leave Request">
          <form onSubmit={handleSubmitRequest} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Leave Type</label>
                <select className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600"
                    value={leaveType} onChange={e => setLeaveType(e.target.value)}>
                    <option value="Annual">Annual Leave</option>
                    <option value="Sick">Sick Leave</option>
                    <option value="Remote">Remote Work</option>
                    <option value="Unpaid">Unpaid Leave</option>
                </select>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
                    <input required type="date" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={startDate} onChange={e => setStartDate(e.target.value)} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">End Date</label>
                    <input required type="date" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={endDate} onChange={e => setEndDate(e.target.value)} />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Reason</label>
                <textarea required rows={3} className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                    value={reason} onChange={e => setReason(e.target.value)} placeholder="Brief description..." />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Submit Request
                </button>
            </div>
          </form>
      </Modal>
    </div>
  );
};