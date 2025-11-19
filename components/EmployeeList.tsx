import React, { useState } from 'react';
import { Employee, Department } from '../types';
import { Search, Mail, Phone, MoreHorizontal, Filter, Plus, Edit2, Trash2 } from 'lucide-react';
import { Modal } from './Modal';

interface EmployeeListProps {
  employees: Employee[];
  departments: Department[];
  onAddEmployee: (emp: Employee) => void;
  onUpdateEmployee: (emp: Employee) => void;
  onDeleteEmployee: (id: string) => void;
}

export const EmployeeList: React.FC<EmployeeListProps> = ({ 
  employees, 
  departments, 
  onAddEmployee, 
  onUpdateEmployee, 
  onDeleteEmployee 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Employee>>({});

  const handleOpenAdd = () => {
    setEditingEmployee(null);
    setFormData({
      firstName: '', lastName: '', email: '', position: '', department: '', 
      salary: '', startDate: new Date().toISOString().split('T')[0], managerName: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingEmployee(emp);
    setFormData({ ...emp });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingEmployee) {
      // Update
      onUpdateEmployee({ ...editingEmployee, ...formData } as Employee);
    } else {
      // Create
      const newEmp: Employee = {
        id: `emp_${Math.floor(Math.random() * 10000)}`,
        ...formData as Employee,
        address: '123 Corporate Blvd' // Default for now
      };
      onAddEmployee(newEmp);
    }
    setIsModalOpen(false);
  };

  const filteredEmployees = employees.filter(emp => 
    emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input 
                type="text" 
                placeholder="Search employees..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm bg-white text-black dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
        </div>
        <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors" onClick={handleOpenAdd}>
                <Plus className="w-4 h-4 mr-2" />
                Add Employee
            </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Employee</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Role</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Department</th>
                        <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {filteredEmployees.map((emp) => (
                        <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold mr-3">
                                        {emp.firstName[0]}{emp.lastName[0]}
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-800 dark:text-white">{emp.firstName} {emp.lastName}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{emp.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{emp.position}</td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                                    {emp.department}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
                                    Active
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex justify-end space-x-2">
                                    <button onClick={() => handleOpenEdit(emp)} className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => onDeleteEmployee(emp.id)} className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors rounded-full hover:bg-red-50 dark:hover:bg-red-900/20">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingEmployee ? "Edit Employee" : "Add New Employee"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">First Name</label>
                    <input required type="text" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Last Name</label>
                    <input required type="text" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                <input required type="email" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Department</label>
                    <select required className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
                        <option value="">Select Dept</option>
                        {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Position</label>
                    <input required type="text" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})} />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Salary</label>
                    <input required type="text" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
                    <input required type="date" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                        value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    {editingEmployee ? 'Update Employee' : 'Create Employee'}
                </button>
            </div>
        </form>
      </Modal>
    </div>
  );
};