import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, Settings as SettingsIcon, Users, Banknote, Menu, X, Moon, Sun, FilePlus, UploadCloud, Briefcase, TrendingUp, CalendarCheck, UserPlus, Building, ChevronDown } from 'lucide-react';
import { Dashboard as DocumentDashboard } from './components/Dashboard';
import { HRDashboard } from './components/HRDashboard';
import { EmployeeList } from './components/EmployeeList';
import { Payroll } from './components/Payroll';
import { DepartmentManager } from './components/DepartmentManager';
import { TimeAttendance } from './components/TimeAttendance';
import { Recruitment } from './components/Recruitment';
import { Performance } from './components/Performance';
import { Onboarding } from './components/Onboarding';
import { TemplateSelector } from './components/TemplateSelector';
import { DocumentEditor } from './components/DocumentEditor';
import { TemplateUploader } from './components/TemplateUploader';
import { Settings } from './components/Settings';
import { DocumentTemplate, GeneratedDocument, DocumentStatus, AppSettings, UserRole, User, Employee, Department, LeaveRequest } from './types';
import { INITIAL_TEMPLATES, DEFAULT_SETTINGS, MOCK_USERS, MOCK_EMPLOYEES, MOCK_DEPARTMENTS, MOCK_LEAVE_REQUESTS } from './constants';

type Module = 'hr_dashboard' | 'employees' | 'payroll' | 'documents' | 'settings' | 'departments' | 'recruitment' | 'performance' | 'time_attendance' | 'onboarding';
type DocumentTab = 'dashboard' | 'create' | 'upload';

const App: React.FC = () => {
  // Auth / Role State
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0]); // Default to Admin
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Data State (Lifted for Global Access)
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [departments, setDepartments] = useState<Department[]>(MOCK_DEPARTMENTS);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(MOCK_LEAVE_REQUESTS);

  // Navigation State
  const [activeModule, setActiveModule] = useState<Module>('hr_dashboard');
  const [docActiveTab, setDocActiveTab] = useState<DocumentTab>('dashboard');
  
  const [templates, setTemplates] = useState<DocumentTemplate[]>(INITIAL_TEMPLATES);
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [recentDocuments, setRecentDocuments] = useState<GeneratedDocument[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // --- Data Handlers ---
  
  // Employee Handlers
  const handleAddEmployee = (emp: Employee) => {
    setEmployees(prev => [...prev, emp]);
  };
  const handleUpdateEmployee = (updatedEmp: Employee) => {
    setEmployees(prev => prev.map(e => e.id === updatedEmp.id ? updatedEmp : e));
  };
  const handleDeleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  };

  // Department Handlers
  const handleAddDepartment = (dept: Department) => {
    setDepartments(prev => [...prev, dept]);
  };
  const handleUpdateDepartment = (updatedDept: Department) => {
    setDepartments(prev => prev.map(d => d.id === updatedDept.id ? updatedDept : d));
  };

  // Leave Request Handlers
  const handleRequestLeave = (req: LeaveRequest) => {
    setLeaveRequests(prev => [...prev, req]);
  };
  const handleUpdateLeaveStatus = (id: string, status: 'approved' | 'rejected' | 'manager_approved') => {
    setLeaveRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  // Document Handlers
  const handleTemplateSelect = (template: DocumentTemplate) => {
    setSelectedTemplate(template);
    setIsSidebarOpen(false); 
  };

  const handleBackToSelector = () => {
    setSelectedTemplate(null);
  };

  const handleDocumentGenerated = (docData: Partial<GeneratedDocument>) => {
    const newDoc: GeneratedDocument = {
      id: Math.random().toString(36).substr(2, 9),
      templateId: docData.templateId || '',
      templateName: docData.templateName || 'Untitled Document',
      data: docData.data || {},
      createdAt: new Date(),
      status: DocumentStatus.GENERATED
    };

    setRecentDocuments(prev => [...prev, newDoc]);
  };

  const handleSaveNewTemplate = (newTemplate: DocumentTemplate) => {
    setTemplates(prev => [...prev, newTemplate]);
    setDocActiveTab('create'); 
  };

  const handleSaveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
  };

  const toggleDarkMode = () => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
  };

  // Theme Helpers
  const getNavItemClasses = (isActive: boolean) => {
    const base = "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200";
    const inactive = "hover:bg-slate-800 hover:text-white dark:hover:bg-slate-800";
    
    if (!isActive) return `${base} ${inactive}`;

    switch (settings.themeColor) {
      case 'red': return `${base} bg-red-600 text-white shadow-lg shadow-red-900/20`;
      case 'green': return `${base} bg-green-600 text-white shadow-lg shadow-green-900/20`;
      case 'indigo': return `${base} bg-indigo-600 text-white shadow-lg shadow-indigo-900/20`;
      case 'slate': return `${base} bg-slate-600 text-white shadow-lg shadow-slate-900/20`;
      default: return `${base} bg-blue-600 text-white shadow-lg shadow-blue-900/20`;
    }
  };

  const getLogoBgClass = () => {
      switch (settings.themeColor) {
          case 'red': return 'bg-red-600 shadow-red-900/50';
          case 'green': return 'bg-green-600 shadow-green-900/50';
          case 'indigo': return 'bg-indigo-600 shadow-indigo-900/50';
          case 'slate': return 'bg-slate-600 shadow-slate-900/50';
          default: return 'bg-blue-600 shadow-blue-900/50';
      }
  };

  // Role Based Access Control Logic
  const canAccess = (module: Module) => {
      if (currentUser.role === 'hr_admin') return true;
      
      if (currentUser.role === 'dept_manager') {
          const allowed: Module[] = ['hr_dashboard', 'employees', 'documents', 'departments', 'performance', 'time_attendance', 'recruitment'];
          return allowed.includes(module);
      }

      if (currentUser.role === 'employee') {
          const allowed: Module[] = ['hr_dashboard', 'documents', 'time_attendance', 'payroll']; 
          return allowed.includes(module);
      }
      return false;
  };

  const renderContent = () => {
    if (selectedTemplate) {
      return (
        <DocumentEditor 
          template={selectedTemplate} 
          onBack={handleBackToSelector}
          onGenerate={handleDocumentGenerated}
          themeColor={settings.themeColor}
        />
      );
    }

    switch (activeModule) {
      case 'hr_dashboard': return <HRDashboard />;
      case 'employees': 
        return <EmployeeList 
            employees={employees} 
            departments={departments}
            onAddEmployee={handleAddEmployee} 
            onUpdateEmployee={handleUpdateEmployee}
            onDeleteEmployee={handleDeleteEmployee}
        />;
      case 'departments': 
        return <DepartmentManager 
            departments={departments} 
            employees={employees}
            onAddDepartment={handleAddDepartment}
            onUpdateDepartment={handleUpdateDepartment}
        />;
      case 'payroll': return <Payroll />;
      case 'time_attendance': 
        return <TimeAttendance 
            currentUser={currentUser}
            requests={leaveRequests}
            onRequestLeave={handleRequestLeave}
            onUpdateRequestStatus={handleUpdateLeaveStatus}
        />;
      case 'recruitment': return <Recruitment />;
      case 'performance': return <Performance />;
      case 'onboarding': return <Onboarding />;
      case 'documents':
        switch(docActiveTab) {
            case 'dashboard': return <DocumentDashboard templates={templates} recentDocuments={recentDocuments} />;
            case 'create': return <TemplateSelector templates={templates} onSelect={handleTemplateSelect} />;
            case 'upload': return <TemplateUploader onSave={handleSaveNewTemplate} onCancel={() => setDocActiveTab('dashboard')} />;
            default: return null;
        }
      case 'settings': return <Settings settings={settings} onSave={handleSaveSettings} />;
      default: return null;
    }
  };

  const renderSubNav = () => {
      if (activeModule !== 'documents' || selectedTemplate) return null;
      const tabs: {id: DocumentTab, label: string, icon: any}[] = [
          { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
          { id: 'create', label: 'New Document', icon: FilePlus },
          { id: 'upload', label: 'Templates', icon: UploadCloud }
      ];
      return (
          <div className="flex space-x-2 mb-6 bg-white dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 w-fit">
              {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setDocActiveTab(tab.id)}
                    className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        docActiveTab === tab.id 
                        ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                      <tab.icon className="w-4 h-4 mr-2" />
                      {tab.label}
                  </button>
              ))}
          </div>
      );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 dark:bg-slate-900 text-slate-300 flex flex-col transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} no-print`}>
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            {settings.logoDataUrl ? (
                <img src={settings.logoDataUrl} alt="Logo" className="w-8 h-8 rounded-lg object-contain bg-white" />
            ) : (
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold shadow-lg ${getLogoBgClass()}`}>H</div>
            )}
            <span className="text-lg font-bold text-white tracking-tight">HR Omni</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 pl-4">Main</div>
          <button onClick={() => { setActiveModule('hr_dashboard'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'hr_dashboard')}>
            <LayoutDashboard className="w-5 h-5" /><span className="font-medium">Dashboard</span>
          </button>

          {canAccess('employees') && (
             <button onClick={() => { setActiveModule('employees'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'employees')}>
                <Users className="w-5 h-5" /><span className="font-medium">Employees</span>
             </button>
          )}
          {canAccess('departments') && (
            <button onClick={() => { setActiveModule('departments'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'departments')}>
                <Building className="w-5 h-5" /><span className="font-medium">Departments</span>
            </button>
          )}
          {canAccess('time_attendance') && (
             <button onClick={() => { setActiveModule('time_attendance'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'time_attendance')}>
                <CalendarCheck className="w-5 h-5" /><span className="font-medium">Time & Leave</span>
             </button>
          )}
           {canAccess('payroll') && (
            <button onClick={() => { setActiveModule('payroll'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'payroll')}>
                <Banknote className="w-5 h-5" /><span className="font-medium">Payroll</span>
            </button>
          )}

          {(canAccess('recruitment') || canAccess('performance') || canAccess('onboarding')) && (
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6 pl-4">Talent</div>
          )}
          {canAccess('recruitment') && (
             <button onClick={() => { setActiveModule('recruitment'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'recruitment')}>
                <Briefcase className="w-5 h-5" /><span className="font-medium">Recruitment</span>
             </button>
          )}
           {canAccess('performance') && (
             <button onClick={() => { setActiveModule('performance'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'performance')}>
                <TrendingUp className="w-5 h-5" /><span className="font-medium">Performance</span>
             </button>
          )}
           {canAccess('onboarding') && (
             <button onClick={() => { setActiveModule('onboarding'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'onboarding')}>
                <UserPlus className="w-5 h-5" /><span className="font-medium">Onboarding</span>
             </button>
          )}

          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6 pl-4">System</div>
          <button onClick={() => { setActiveModule('documents'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'documents')}>
            <FileText className="w-5 h-5" /><span className="font-medium">Documents</span>
          </button>
          {canAccess('settings') && (
             <button onClick={() => { setActiveModule('settings'); setSelectedTemplate(null); setIsSidebarOpen(false); }} className={getNavItemClasses(activeModule === 'settings')}>
                <SettingsIcon className="w-5 h-5" /><span className="font-medium">Settings</span>
             </button>
          )}
        </nav>

        <div className="p-6 border-t border-slate-800 space-y-4">
           <button onClick={toggleDarkMode} className="flex items-center justify-between w-full px-3 py-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
             <span className="text-xs font-medium">{settings.darkMode ? 'Dark Mode' : 'Light Mode'}</span>
             {settings.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
           </button>
           <div className="text-xs text-slate-500">v2.1.0 • Enterprise</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 md:p-8 flex justify-between items-center no-print sticky top-0 z-30 transition-colors">
          <div className="flex items-center">
            <button onClick={toggleSidebar} className="mr-4 lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"><Menu className="w-6 h-6" /></button>
            <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                    {selectedTemplate ? `Editing: ${selectedTemplate.name}` : activeModule.split('_').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
                </h1>
            </div>
          </div>
          
          {/* User & Role Switcher */}
          <div className="flex items-center space-x-4 relative">
             <div className="relative">
                 <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center space-x-2 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-lg transition-colors">
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm font-semibold
                        ${settings.themeColor === 'red' ? 'bg-red-100 border-red-200 text-red-700' : 
                          settings.themeColor === 'green' ? 'bg-green-100 border-green-200 text-green-700' :
                          settings.themeColor === 'indigo' ? 'bg-indigo-100 border-indigo-200 text-indigo-700' :
                          'bg-blue-100 border-blue-200 text-blue-700'
                        }
                    `}>
                        {currentUser.name.charAt(0)}
                    </div>
                    <div className="hidden md:block text-left">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{currentUser.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{currentUser.role.replace('_', ' ')}</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                 </button>

                 {isUserMenuOpen && (
                     <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-2 z-50">
                         <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                             Switch User (Demo)
                         </div>
                         {MOCK_USERS.map(u => (
                             <button 
                                key={u.id}
                                onClick={() => { setCurrentUser(u); setIsUserMenuOpen(false); setActiveModule('hr_dashboard'); }}
                                className={`w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm flex items-center space-x-3 ${currentUser.id === u.id ? 'bg-slate-50 dark:bg-slate-700/50' : ''}`}
                             >
                                <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-xs font-bold">{u.name.charAt(0)}</div>
                                <div>
                                    <p className="font-medium text-slate-800 dark:text-white">{u.name}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{u.role.replace('_', ' ')}</p>
                                </div>
                             </button>
                         ))}
                     </div>
                 )}
             </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="animate-fade-in-up h-full">
            {renderSubNav()}
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;