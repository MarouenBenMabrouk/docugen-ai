import React, { useState } from 'react';
import { Department, Employee } from '../types';
import { Building, Users, DollarSign, MoreHorizontal, Plus, Edit, UserCircle } from 'lucide-react';
import { Modal } from './Modal';

interface DepartmentManagerProps {
  departments: Department[];
  employees: Employee[];
  onAddDepartment: (dept: Department) => void;
  onUpdateDepartment: (dept: Department) => void;
}

export const DepartmentManager: React.FC<DepartmentManagerProps> = ({ 
    departments, 
    employees, 
    onAddDepartment, 
    onUpdateDepartment 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [formData, setFormData] = useState<Partial<Department>>({});

  const handleOpenAdd = () => {
    setEditingDept(null);
    setFormData({ name: '', budget: '$0', managerId: '', employeeCount: 0 });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (dept: Department) => {
    setEditingDept(dept);
    setFormData({ ...dept });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDept) {
      onUpdateDepartment({ ...editingDept, ...formData } as Department);
    } else {
      const newDept: Department = {
        id: `dept_${Math.floor(Math.random() * 1000)}`,
        ...formData as Department,
        employeeCount: 0
      };
      onAddDepartment(newDept);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Departments</h2>
        <button 
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Department
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {departments.map((dept) => {
          const manager = employees.find(e => e.id === dept.managerId);
          const managerName = manager ? `${manager.firstName} ${manager.lastName}` : 'Unassigned';

          return (
            <div key={dept.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all relative group">
              <button 
                onClick={() => handleOpenEdit(dept)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                title="Edit Department"
              >
                <Edit className="w-4 h-4" />
              </button>

              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mr-4">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">{dept.name}</h3>
                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-1">
                        <UserCircle className="w-3.5 h-3.5 mr-1" />
                        <span>Head: {managerName}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
                    <Users className="w-3.5 h-3.5 mr-1.5" />
                    Headcount
                  </div>
                  <p className="text-lg font-semibold text-slate-800 dark:text-white">{dept.employeeCount} Employees</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
                    <DollarSign className="w-3.5 h-3.5 mr-1.5" />
                    Annual Budget
                  </div>
                  <p className="text-lg font-semibold text-slate-800 dark:text-white">{dept.budget}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingDept ? "Edit Department" : "Create Department"}
      >
         <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Department Name</label>
                <input required type="text" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Department Manager</label>
                <select className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                    value={formData.managerId} onChange={e => setFormData({...formData, managerId: e.target.value})}>
                    <option value="">Select a Manager</option>
                    {employees.map(emp => (
                        <option key={emp.id} value={emp.id}>{emp.firstName} {emp.lastName} ({emp.position})</option>
                    ))}
                </select>
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Annual Budget</label>
                <input type="text" className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-600" 
                    value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    {editingDept ? 'Save Changes' : 'Create Department'}
                </button>
            </div>
         </form>
      </Modal>
    </div>
  );
};