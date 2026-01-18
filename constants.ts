import { RequestStatus, ExpenseRequest, School, BudgetMap } from './types';

// Sorted alphabetically for consistency
const LOCATIONS = [
  '5th Mile', 'Ambala', 'Amritsar', 'Bigas', 'Bhubaneswar', 'Dasuya', 'Delhi', 'Devlali', 
  'Ferozepur', 'Gularia Bhat', 'Hisar', 'Jalandhar', 'Jansath', 'Kaithal', 'Kalka', 
  'Lucknow', 'Ludhiana', 'Meerut', 'Modasa', 'Pune', 'Rathonda', 'Sundargarh'
];

export const SCHOOLS: School[] = LOCATIONS.map((location, i) => {
  const codeStr = location.replace(/[^a-zA-Z0-9]/g, '').substring(0, 3).toUpperCase();
  const shortCode = `DA${codeStr}`;
  return {
    id: `school-${i + 1}`,
    name: `Darshan Academy, ${location}`,
    shortCode: shortCode
  };
});

// Full hierarchy as per PDF
export const BUDGET_GROUPS = [
  {
    name: 'A. ESTABLISHMENT EXPENSES',
    items: [
      'Audit Fee', 'ESI', 'Teacher Charges', 'Coaches Charges', 'Legal & Prof. Others',
      'Provident Fund', 'Diesal Cost (Generator)', 'Maintenance Charges (Generator)', 
      'Interest on Car Loan', 'Salary & Wages', 'EL-encashment', 'Gratuity', 
      'Medical Expenses', 'House Keeping Material', 'AMC - Equipments', 
      'Supporting Staff Salary', 'Security Service', 'Smart Class Expenses'
    ]
  },
  {
    name: 'B. ACTIVITY EXPENSES',
    items: [
      'Educational Workshops & Seminars', 'Garden & Ground', 'Misc. Expenses (Activity)', 
      'Newspapers, Books & Periodicals', 'Scholarship', 'School Activity', 
      'Annual Day', 'Sports Day', 'All lab Consumables', 
      'Music Material purchase / repair', 'Sports Material/Repair', 'Activity Material', 
      'Math Lab Material', 'Science Lab Material', 'Student Trip for Sports', 
      'Staff Welfare-DA', 'DEF/ Other DA Staff'
    ]
  },
  {
    name: 'C. CONTINGENCY EXPENSES',
    items: [
      'Advertisement & Publicity Expenses- Others', 'Recruitment and Hiring Expenses', 
      'Admission Drive Expenses', 'Affiliation Fee', 'Bank Charges', 'Electricity Charges', 
      'Entertainment Visitor Refreshment', 'Hire Charges of Vehicles', 'Insurance (General)', 
      'Insurance Vehicles', 'Postage & Courier Expenses', 'Photostate Expenses- Outsource', 
      'Office Stationery', 'Library Stationery', 'Art & Craft Material', 'Printer Rent', 
      'Examination Stationery', 'Student Id Card / Staff ID', 'Rates & Taxes', 
      'Other Subscription Membership Fees', 'Practical Fees', 'CBSE Reg. Fees', 
      'Picnic Expenses/ Educational trip', 'C/o Diesel/ Petrol/CNG (Vehicle)', 
      'Maintenance Charges (Vehicle)', 'Telephone & Internet Charges', 
      'Travelling & Conveyance Expenses', 'Water Charges', 'R.O. Rent Charges'
    ]
  },
  {
    name: 'D. REPAIRS & RENEWALS',
    items: [
      'Building Repairs/Sanitary Repair', 'Computer Repair', 'CCTV Repair', 
      'Electric Equipment Repairs', 'Furniture Repairs', 'Misc. Others Repairs'
    ]
  },
  {
    name: 'E. DEPRECIATION',
    items: ['TO DEPRECIATION']
  },
  {
    name: 'F. CAPITALIST EXPENSES',
    items: [
      'Building New Construction', 'School Furniture', 'Air Conditioner', 'Invertor', 
      'CCTV Camera', 'Gen Set', 'Water Cooler', 'New PC', 'Monitor', 
      'New Touch Panel', 'New Smart Board', 'Printer (Capital)', 
      'Vehicle A/c New Vehicle', 'Library Books (Capital)'
    ]
  }
];

// Flatten for generic usage
export const CATEGORIES = BUDGET_GROUPS.flatMap(group => group.items);

export const SESSIONS = [
  '2024-25', '2025-26', '2026-27', '2027-28'
];

export const INITIAL_BUDGETS: BudgetMap = {};
SCHOOLS.forEach(school => {
  INITIAL_BUDGETS[school.id] = {};
  CATEGORIES.forEach(cat => {
    // Setting more diverse defaults
    const isCapital = cat.includes('New Construction') || cat.includes('Construction');
    const amount = isCapital ? 500000 : 25000; 
    INITIAL_BUDGETS[school.id][cat] = {
      q1: amount, q2: amount, q3: amount, q4: amount
    };
  });
});

export const MOCK_REQUESTS: ExpenseRequest[] = [
  {
    id: 'DADEL/2024-25/1001',
    schoolId: 'school-7',
    schoolName: 'Darshan Academy, Delhi',
    category: 'Building Repairs/Sanitary Repair',
    description: 'Repair of main building washrooms and drainage',
    amount: 45000,
    status: RequestStatus.PENDING,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    attachmentName: 'quote_plumbing.pdf',
    session: '2024-25',
    expenseDate: '2024-10-15'
  },
  {
    id: 'DAPUN/2024-25/1002',
    schoolId: 'school-20',
    schoolName: 'Darshan Academy, Pune',
    category: 'Smart Class Expenses',
    description: 'Interactive board license renewal',
    amount: 15000,
    status: RequestStatus.APPROVED,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    approverComments: 'Approved for session 24-25.',
    session: '2024-25',
    expenseDate: '2024-10-12'
  }
];