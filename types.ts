export enum DocumentStatus {
  DRAFT = 'Draft',
  GENERATED = 'Generated',
  ARCHIVED = 'Archived',
}

export type UserRole = 'hr_admin' | 'dept_manager' | 'employee';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  departmentId?: string;
  avatarUrl?: string;
}

export interface Department {
  id: string;
  name: string;
  managerId: string;
  employeeCount: number;
  budget: string;
}

export type LeaveStatus = 'pending' | 'manager_approved' | 'approved' | 'rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: 'Annual' | 'Sick' | 'Remote' | 'Unpaid';
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
}

export interface TemplateVariable {
  key: string;
  label: string;
  type: 'text' | 'date' | 'number' | 'textarea';
  placeholder?: string;
  description?: string;
}

export interface DocumentTemplate {
  id: string;
  name: string;
  description: string;
  category: 'Legal' | 'HR' | 'Business' | 'Personal';
  content: string; // HTML string simulating a Docx structure
  variables: TemplateVariable[];
  thumbnailUrl?: string;
}

export interface GeneratedDocument {
  id: string;
  templateId: string;
  templateName: string;
  data: Record<string, string>;
  createdAt: Date;
  status: DocumentStatus;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  department: string;
  address: string;
  salary: string;
  startDate: string;
  managerName: string;
}

export interface AppSettings {
  companyName: string;
  companyAddress: string;
  dateFormat: string;
  currency: string;
  themeColor: string;
  logoDataUrl?: string;
  darkMode: boolean;
}

// Recruitment Types
export type JobStatus = 'Open' | 'Closed' | 'Draft';
export interface JobPosting {
  id: string;
  title: string;
  department: string;
  applicants: number;
  status: JobStatus;
  postedDate: string;
}

export type CandidateStage = 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Hired';
export interface Candidate {
  id: string;
  name: string;
  role: string;
  stage: CandidateStage;
  rating: number;
}

// Performance Types
export interface PerformanceReview {
  id: string;
  employeeName: string;
  reviewer: string;
  period: string;
  score: number;
  status: 'Completed' | 'Pending' | 'Draft';
}

// Onboarding Types
export interface OnboardingTask {
  id: string;
  title: string;
  assignee: string; // e.g. 'IT', 'HR', 'Manager'
  status: 'Completed' | 'Pending';
}

export interface OnboardingProcess {
  id: string;
  employeeName: string;
  department: string;
  startDate: string;
  progress: number;
  tasks: OnboardingTask[];
}