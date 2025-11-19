import { DocumentTemplate, Employee, AppSettings, Department, User, LeaveRequest, JobPosting, Candidate, PerformanceReview, OnboardingProcess } from "./types";

// Mock Users for RBAC
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice Admin', role: 'hr_admin', avatarUrl: '' },
  { id: 'u2', name: 'Bob Manager', role: 'dept_manager', departmentId: 'eng', avatarUrl: '' },
  { id: 'u3', name: 'Charlie Employee', role: 'employee', departmentId: 'eng', avatarUrl: '' }
];

// Mock Departments
export const MOCK_DEPARTMENTS: Department[] = [
  { id: 'eng', name: 'Engineering', managerId: 'u2', employeeCount: 12, budget: '$1.2M' },
  { id: 'mkt', name: 'Marketing', managerId: 'u4', employeeCount: 5, budget: '$400k' },
  { id: 'hr', name: 'Human Resources', managerId: 'u1', employeeCount: 3, budget: '$200k' },
  { id: 'sales', name: 'Sales', managerId: 'u5', employeeCount: 8, budget: '$800k' }
];

// Mock Leave Requests
export const MOCK_LEAVE_REQUESTS: LeaveRequest[] = [
  { id: 'lr1', employeeId: 'u3', employeeName: 'Charlie Employee', type: 'Annual', startDate: '2024-06-10', endDate: '2024-06-15', reason: 'Family vacation', status: 'pending' },
  { id: 'lr2', employeeId: 'emp_005', employeeName: 'Sarah Lee', type: 'Sick', startDate: '2024-05-20', endDate: '2024-05-21', reason: 'Flu', status: 'manager_approved' }, // Ready for HR
  { id: 'lr3', employeeId: 'emp_004', employeeName: 'David Wilson', type: 'Remote', startDate: '2024-06-01', endDate: '2024-06-01', reason: 'Plumber appointment', status: 'approved' }
];

// Mock Employees Database
export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'emp_001',
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice.j@acme.corp',
    position: 'Senior Software Engineer',
    department: 'Engineering',
    address: '123 Tech Lane, Silicon Valley, CA',
    salary: '145,000',
    startDate: '2024-01-15',
    managerName: 'Robert Smith'
  },
  {
    id: 'emp_002',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'm.chen@acme.corp',
    position: 'Product Manager',
    department: 'Product',
    address: '456 Market St, San Francisco, CA',
    salary: '130,000',
    startDate: '2024-02-01',
    managerName: 'Sarah Connor'
  },
  {
    id: 'emp_003',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.d@acme.corp',
    position: 'UX Designer',
    department: 'Design',
    address: '789 Creative Blvd, Austin, TX',
    salary: '95,000',
    startDate: '2024-03-10',
    managerName: 'Michael Chen'
  },
  {
    id: 'emp_004',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'd.wilson@acme.corp',
    position: 'Marketing Specialist',
    department: 'Marketing',
    address: '321 Brand Ave, New York, NY',
    salary: '75,000',
    startDate: '2024-01-20',
    managerName: 'Jessica Pearson'
  },
  {
    id: 'emp_005',
    firstName: 'Sarah',
    lastName: 'Lee',
    email: 'sarah.lee@acme.corp',
    position: 'Junior Developer',
    department: 'Engineering',
    address: '555 Code Street, Seattle, WA',
    salary: '85,000',
    startDate: '2024-06-01',
    managerName: 'Alice Johnson'
  },
  {
    id: 'emp_006',
    firstName: 'James',
    lastName: 'Bond',
    email: 'j.bond@acme.corp',
    position: 'Security Officer',
    department: 'Operations',
    address: '007 Secret Ln, London, UK',
    salary: '110,000',
    startDate: '2023-11-15',
    managerName: 'M'
  }
];

// Mock Jobs
export const MOCK_JOBS: JobPosting[] = [
  { id: 'j1', title: 'Senior React Developer', department: 'Engineering', applicants: 14, status: 'Open', postedDate: '2024-05-01' },
  { id: 'j2', title: 'Marketing Intern', department: 'Marketing', applicants: 45, status: 'Open', postedDate: '2024-05-10' },
  { id: 'j3', title: 'HR Specialist', department: 'HR', applicants: 8, status: 'Closed', postedDate: '2024-04-15' },
];

// Mock Candidates
export const MOCK_CANDIDATES: Candidate[] = [
  { id: 'c1', name: 'John Snow', role: 'Senior React Developer', stage: 'Interview', rating: 4 },
  { id: 'c2', name: 'Arya Stark', role: 'Senior React Developer', stage: 'Applied', rating: 0 },
  { id: 'c3', name: 'Tyrion Lannister', role: 'Marketing Intern', stage: 'Offer', rating: 5 },
];

// Mock Reviews
export const MOCK_REVIEWS: PerformanceReview[] = [
  { id: 'r1', employeeName: 'Michael Chen', reviewer: 'Sarah Connor', period: 'Q1 2024', score: 4.5, status: 'Completed' },
  { id: 'r2', employeeName: 'David Wilson', reviewer: 'Jessica Pearson', period: 'Q1 2024', score: 3.8, status: 'Completed' },
  { id: 'r3', employeeName: 'Sarah Lee', reviewer: 'Alice Johnson', period: 'Q1 2024', score: 0, status: 'Draft' },
];

// Mock Onboarding
export const MOCK_ONBOARDING: OnboardingProcess[] = [
  { 
    id: 'o1', employeeName: 'Samwell Tarly', department: 'Research', startDate: '2024-06-01', progress: 40,
    tasks: [
      { id: 't1', title: 'Sign Contract', assignee: 'HR', status: 'Completed' },
      { id: 't2', title: 'Laptop Setup', assignee: 'IT', status: 'Completed' },
      { id: 't3', title: 'System Access', assignee: 'IT', status: 'Pending' },
      { id: 't4', title: 'Team Intro', assignee: 'Manager', status: 'Pending' },
      { id: 't5', title: 'Training Modules', assignee: 'Employee', status: 'Pending' },
    ]
  },
];

export const DEFAULT_SETTINGS: AppSettings = {
  companyName: 'Acme Corp Inc.',
  companyAddress: '123 Enterprise Drive, Innovation City',
  dateFormat: 'YYYY-MM-DD',
  currency: 'USD',
  themeColor: 'blue',
  darkMode: false
};

// HTML Content for Templates
const NDA_CONTENT = `
  <div style="font-family: 'Times New Roman', serif; color: black; line-height: 1.6;">
    <h1 style="text-align: center; font-size: 24px; font-weight: bold; margin-bottom: 40px; text-transform: uppercase;">Non-Disclosure Agreement</h1>
    
    <p style="margin-bottom: 20px;">This Non-Disclosure Agreement (the "Agreement") is entered into as of <strong>\${effectiveDate}</strong>, by and between:</p>
    
    <p style="margin-bottom: 20px;"><strong>Disclosing Party:</strong><br/> \${disclosingPartyName}, located at \${disclosingPartyAddress}.</p>
    
    <p style="margin-bottom: 20px;"><strong>Receiving Party:</strong><br/> \${receivingPartyName}, located at \${receivingPartyAddress}.</p>
    
    <h2 style="font-size: 18px; font-weight: bold; margin-top: 30px; margin-bottom: 15px;">1. Purpose</h2>
    <p style="margin-bottom: 20px;">The Receiving Party understands that the Disclosing Party has disclosed or may disclose information relating to <strong>\${purposeOfDisclosure}</strong>, which to the extent previously, presently, or subsequently disclosed to the Receiving Party is hereinafter referred to as "Proprietary Information" of the Disclosing Party.</p>
    
    <h2 style="font-size: 18px; font-weight: bold; margin-top: 30px; margin-bottom: 15px;">2. Obligations</h2>
    <p style="margin-bottom: 20px;">The Receiving Party agrees: (i) to hold the Proprietary Information in strict confidence and to take all reasonable precautions to protect such Proprietary Information, and (ii) not to divulge any such Proprietary Information or any information derived therefrom to any third person.</p>
    
    <h2 style="font-size: 18px; font-weight: bold; margin-top: 30px; margin-bottom: 15px;">3. Term</h2>
    <p style="margin-bottom: 40px;">The obligations of this Agreement shall survive for a period of <strong>\${termDuration}</strong> years from the date hereof.</p>
    
    <div style="display: flex; justify-content: space-between; margin-top: 60px;">
      <div style="width: 45%;">
        <div style="border-bottom: 1px solid black; height: 40px;"></div>
        <p style="margin-top: 10px;">Signed by \${disclosingPartyName}</p>
      </div>
      <div style="width: 45%;">
        <div style="border-bottom: 1px solid black; height: 40px;"></div>
        <p style="margin-top: 10px;">Signed by \${receivingPartyName}</p>
      </div>
    </div>
  </div>
`;

const EMPLOYMENT_CONTRACT_CONTENT = `
  <div style="font-family: 'Arial', sans-serif; color: #333; line-height: 1.5;">
    <div style="text-align: center; margin-bottom: 40px; border-bottom: 2px solid #333; padding-bottom: 20px;">
        <h1 style="font-size: 28px; margin: 0;">Employment Offer</h1>
        <p style="font-size: 14px; color: #666;">Acme Corp Inc.</p>
    </div>

    <p><strong>Date:</strong> \${offerDate}</p>
    <p><strong>To:</strong> \${candidateName}</p>
    <p><strong>Address:</strong> \${candidateAddress}</p>

    <p style="margin-top: 30px;">Dear \${candidateName},</p>

    <p>We are pleased to offer you the position of <strong>\${jobTitle}</strong> at Acme Corp Inc., reporting to \${managerName}. We believe your skills and experience are an excellent match for our company.</p>

    <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-top: 25px;">Compensation</h3>
    <p>Your starting annual salary will be <strong>$\${salaryAmount}</strong>, paid on a bi-weekly basis. You will also be eligible for the company performance bonus plan.</p>

    <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-top: 25px;">Start Date</h3>
    <p>Your employment with the Company will commence on <strong>\${startDate}</strong>.</p>

    <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-top: 25px;">At-Will Employment</h3>
    <p>Your employment with the Company is for no specified period and constitutes "at-will" employment.</p>

    <p style="margin-top: 40px;">Please indicate your acceptance of this offer by signing below.</p>

    <div style="margin-top: 60px;">
        <p>Sincerely,</p>
        <p style="margin-top: 40px; font-weight: bold;">Acme Corp HR Dept.</p>
    </div>
    
    <div style="margin-top: 60px; border-top: 1px dashed #999; padding-top: 20px;">
        <p>I, \${candidateName}, accept this offer of employment.</p>
        <div style="margin-top: 40px; border-bottom: 1px solid black; width: 250px;"></div>
        <p style="font-size: 12px;">Signature / Date</p>
    </div>
  </div>
`;

const INVOICE_CONTENT = `
  <div style="font-family: 'Helvetica', sans-serif; color: #444;">
    <div style="display: flex; justify-content: space-between; margin-bottom: 50px;">
      <div>
        <h1 style="color: #2563eb; margin: 0;">INVOICE</h1>
        <p style="font-size: 14px;">#\${invoiceNumber}</p>
      </div>
      <div style="text-align: right;">
        <h3 style="margin: 0;">My Company LLC</h3>
        <p style="margin: 5px 0; font-size: 14px;">123 Business Rd, Tech City</p>
        <p style="margin: 5px 0; font-size: 14px;">billing@mycompany.com</p>
      </div>
    </div>

    <div style="display: flex; justify-content: space-between; margin-bottom: 40px; background: #f8fafc; padding: 20px; border-radius: 8px;">
      <div>
        <p style="font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: bold;">Bill To:</p>
        <p style="font-weight: bold; margin: 5px 0;">\${clientName}</p>
        <p style="margin: 0; font-size: 14px;">\${clientEmail}</p>
      </div>
      <div style="text-align: right;">
         <p style="font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: bold;">Date Issued:</p>
         <p style="font-weight: bold; margin: 5px 0;">\${issueDate}</p>
         <p style="font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: bold; margin-top: 10px;">Due Date:</p>
         <p style="font-weight: bold; margin: 5px 0;">\${dueDate}</p>
      </div>
    </div>

    <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
      <thead>
        <tr style="background: #2563eb; color: white;">
          <th style="padding: 12px; text-align: left; border-radius: 4px 0 0 4px;">Description</th>
          <th style="padding: 12px; text-align: right;">Hours/Qty</th>
          <th style="padding: 12px; text-align: right;">Rate</th>
          <th style="padding: 12px; text-align: right; border-radius: 0 4px 4px 0;">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding: 15px 12px;">\${serviceDescription}</td>
          <td style="padding: 15px 12px; text-align: right;">\${quantity}</td>
          <td style="padding: 15px 12px; text-align: right;">$\${rate}</td>
          <td style="padding: 15px 12px; text-align: right; font-weight: bold;">$\${totalAmount}</td>
        </tr>
      </tbody>
    </table>

    <div style="text-align: right;">
      <p style="font-size: 14px; margin-right: 20px;">Subtotal: <span style="font-weight: bold;">$\${totalAmount}</span></p>
      <p style="font-size: 14px; margin-right: 20px;">Tax (0%): <span style="font-weight: bold;">$0.00</span></p>
      <h2 style="color: #2563eb; font-size: 24px; margin-top: 10px;">Total: $\${totalAmount} USD</h2>
    </div>
    
    <div style="margin-top: 50px; font-size: 13px; text-align: center; color: #94a3b8;">
      <p>Thank you for your business. Payment is due within 30 days.</p>
    </div>
  </div>
`;

export const INITIAL_TEMPLATES: DocumentTemplate[] = [
  {
    id: '1',
    name: 'Standard NDA',
    description: 'A mutual non-disclosure agreement suitable for business partnerships.',
    category: 'Legal',
    content: NDA_CONTENT,
    variables: [
      { key: 'effectiveDate', label: 'Effective Date', type: 'date' },
      { key: 'disclosingPartyName', label: 'Disclosing Party Name', type: 'text', placeholder: 'e.g., Tech Solutions Inc.' },
      { key: 'disclosingPartyAddress', label: 'Disclosing Party Address', type: 'text' },
      { key: 'receivingPartyName', label: 'Receiving Party Name', type: 'text', placeholder: 'e.g., John Doe' },
      { key: 'receivingPartyAddress', label: 'Receiving Party Address', type: 'text' },
      { key: 'purposeOfDisclosure', label: 'Purpose of Disclosure', type: 'textarea', description: 'Why is information being shared?' },
      { key: 'termDuration', label: 'Term Duration (Years)', type: 'number', placeholder: 'e.g., 2' },
    ]
  },
  {
    id: '2',
    name: 'Employment Offer Letter',
    description: 'Standard offer letter including salary, start date, and reporting structure.',
    category: 'HR',
    content: EMPLOYMENT_CONTRACT_CONTENT,
    variables: [
      { key: 'offerDate', label: 'Offer Date', type: 'date' },
      { key: 'candidateName', label: 'Candidate Name', type: 'text' },
      { key: 'candidateAddress', label: 'Candidate Address', type: 'text' },
      { key: 'jobTitle', label: 'Job Title', type: 'text', placeholder: 'e.g., Senior Engineer' },
      { key: 'managerName', label: 'Reporting Manager', type: 'text' },
      { key: 'salaryAmount', label: 'Annual Salary', type: 'text', placeholder: 'e.g., 120000' },
      { key: 'startDate', label: 'Start Date', type: 'date' },
    ]
  },
  {
    id: '3',
    name: 'Freelance Invoice',
    description: 'Simple clean invoice for services rendered.',
    category: 'Business',
    content: INVOICE_CONTENT,
    variables: [
      { key: 'invoiceNumber', label: 'Invoice #', type: 'text' },
      { key: 'clientName', label: 'Client Name', type: 'text' },
      { key: 'clientEmail', label: 'Client Email', type: 'text' },
      { key: 'issueDate', label: 'Issue Date', type: 'date' },
      { key: 'dueDate', label: 'Due Date', type: 'date' },
      { key: 'serviceDescription', label: 'Description of Services', type: 'textarea' },
      { key: 'quantity', label: 'Hours / Quantity', type: 'number' },
      { key: 'rate', label: 'Rate', type: 'number' },
      { key: 'totalAmount', label: 'Total Amount', type: 'number' },
    ]
  }
];