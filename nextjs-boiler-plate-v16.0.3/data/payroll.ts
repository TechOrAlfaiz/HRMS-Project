export type PayslipStatus = "draft" | "processing" | "approved" | "paid";

export type EarningItem = { label: string; amount: number };
export type DeductionItem = { label: string; amount: number };
export type EmployerContribution = { label: string; amount: number };

export type Payslip = {
  id: string;
  month: number;
  year: number;
  payPeriod: string;
  payDate: string;
  country: "IN" | "US";
  status: PayslipStatus;
  earnings: EarningItem[];
  deductions: DeductionItem[];
  employerContributions: EmployerContribution[];
  grossPay: number;
  totalDeductions: number;
  netPay: number;
};

export type TaxDocument = {
  id: string;
  name: string;
  year: string;
  type: string;
  downloadUrl: string;
};

export type ComplianceItem = {
  id: string;
  obligation: string;
  dueDate: string;
  status: "Compliant" | "Pending" | "Overdue";
  description: string;
};

const inPayslips: Payslip[] = [
  {
    id: "pay-in-1", month: 1, year: 2024, payPeriod: "January 2024", payDate: "2024-01-31", country: "IN", status: "paid",
    earnings: [
      { label: "Basic Salary", amount: 75000 }, { label: "HRA", amount: 30000 }, { label: "Special Allowance", amount: 15000 },
      { label: "Bonus", amount: 5000 }, { label: "Overtime Pay", amount: 0 }, { label: "Reimbursements", amount: 2500 },
    ],
    deductions: [
      { label: "Provident Fund (PF)", amount: 9000 }, { label: "Income Tax (TDS)", amount: 12500 },
      { label: "Professional Tax", amount: 200 }, { label: "ESI", amount: 0 }, { label: "Health Insurance", amount: 1500 },
      { label: "Labour Welfare Fund", amount: 25 },
    ],
    employerContributions: [
      { label: "PF (Employer)", amount: 9000 }, { label: "ESI (Employer)", amount: 0 }, { label: "Gratuity", amount: 3600 },
    ],
    grossPay: 127500, totalDeductions: 23225, netPay: 104275,
  },
  {
    id: "pay-in-2", month: 2, year: 2024, payPeriod: "February 2024", payDate: "2024-02-29", country: "IN", status: "paid",
    earnings: [
      { label: "Basic Salary", amount: 75000 }, { label: "HRA", amount: 30000 }, { label: "Special Allowance", amount: 15000 },
      { label: "Bonus", amount: 0 }, { label: "Overtime Pay", amount: 3750 }, { label: "Reimbursements", amount: 1800 },
    ],
    deductions: [
      { label: "Provident Fund (PF)", amount: 9000 }, { label: "Income Tax (TDS)", amount: 12500 },
      { label: "Professional Tax", amount: 200 }, { label: "ESI", amount: 0 }, { label: "Health Insurance", amount: 1500 },
      { label: "Labour Welfare Fund", amount: 25 },
    ],
    employerContributions: [
      { label: "PF (Employer)", amount: 9000 }, { label: "ESI (Employer)", amount: 0 }, { label: "Gratuity", amount: 3600 },
    ],
    grossPay: 125550, totalDeductions: 23225, netPay: 102325,
  },
  {
    id: "pay-in-3", month: 3, year: 2024, payPeriod: "March 2024", payDate: "2024-03-31", country: "IN", status: "paid",
    earnings: [
      { label: "Basic Salary", amount: 75000 }, { label: "HRA", amount: 30000 }, { label: "Special Allowance", amount: 15000 },
      { label: "Bonus", amount: 10000 }, { label: "Overtime Pay", amount: 0 }, { label: "Reimbursements", amount: 3200 },
    ],
    deductions: [
      { label: "Provident Fund (PF)", amount: 9000 }, { label: "Income Tax (TDS)", amount: 14000 },
      { label: "Professional Tax", amount: 200 }, { label: "ESI", amount: 0 }, { label: "Health Insurance", amount: 1500 },
      { label: "Labour Welfare Fund", amount: 25 },
    ],
    employerContributions: [
      { label: "PF (Employer)", amount: 9000 }, { label: "ESI (Employer)", amount: 0 }, { label: "Gratuity", amount: 3600 },
    ],
    grossPay: 133200, totalDeductions: 24725, netPay: 108475,
  },
];

const usPayslips: Payslip[] = [
  {
    id: "pay-us-1", month: 1, year: 2024, payPeriod: "January 2024", payDate: "2024-01-31", country: "US", status: "paid",
    earnings: [
      { label: "Base Salary", amount: 10000 }, { label: "Housing Allowance", amount: 2000 }, { label: "401k Match", amount: 500 },
      { label: "Bonus", amount: 0 }, { label: "Overtime Pay", amount: 0 }, { label: "Reimbursements", amount: 150 },
    ],
    deductions: [
      { label: "Federal Tax", amount: 2200 }, { label: "State Tax", amount: 900 },
      { label: "Social Security", amount: 620 }, { label: "Medicare", amount: 145 }, { label: "Health Insurance", amount: 350 },
      { label: "401k Contribution", amount: 500 },
    ],
    employerContributions: [
      { label: "Social Security", amount: 620 }, { label: "Medicare", amount: 145 }, { label: "401k Match", amount: 500 },
    ],
    grossPay: 12650, totalDeductions: 4715, netPay: 7935,
  },
  {
    id: "pay-us-2", month: 2, year: 2024, payPeriod: "February 2024", payDate: "2024-02-29", country: "US", status: "paid",
    earnings: [
      { label: "Base Salary", amount: 10000 }, { label: "Housing Allowance", amount: 2000 }, { label: "401k Match", amount: 500 },
      { label: "Bonus", amount: 1500 }, { label: "Overtime Pay", amount: 375 }, { label: "Reimbursements", amount: 200 },
    ],
    deductions: [
      { label: "Federal Tax", amount: 2550 }, { label: "State Tax", amount: 1050 },
      { label: "Social Security", amount: 620 }, { label: "Medicare", amount: 145 }, { label: "Health Insurance", amount: 350 },
      { label: "401k Contribution", amount: 500 },
    ],
    employerContributions: [
      { label: "Social Security", amount: 620 }, { label: "Medicare", amount: 145 }, { label: "401k Match", amount: 500 },
    ],
    grossPay: 14575, totalDeductions: 5215, netPay: 9360,
  },
  {
    id: "pay-us-3", month: 3, year: 2024, payPeriod: "March 2024", payDate: "2024-03-31", country: "US", status: "approved",
    earnings: [
      { label: "Base Salary", amount: 10000 }, { label: "Housing Allowance", amount: 2000 }, { label: "401k Match", amount: 500 },
      { label: "Bonus", amount: 0 }, { label: "Overtime Pay", amount: 0 }, { label: "Reimbursements", amount: 100 },
    ],
    deductions: [
      { label: "Federal Tax", amount: 2200 }, { label: "State Tax", amount: 900 },
      { label: "Social Security", amount: 620 }, { label: "Medicare", amount: 145 }, { label: "Health Insurance", amount: 350 },
      { label: "401k Contribution", amount: 500 },
    ],
    employerContributions: [
      { label: "Social Security", amount: 620 }, { label: "Medicare", amount: 145 }, { label: "401k Match", amount: 500 },
    ],
    grossPay: 12600, totalDeductions: 4715, netPay: 7885,
  },
];

export const payslips: Payslip[] = [...inPayslips, ...usPayslips];

export const taxDocuments: TaxDocument[] = [
  { id: "tax-1", name: "Form 16", year: "2023-24", type: "Tax Certificate", downloadUrl: "#" },
  { id: "tax-2", name: "Form 16A", year: "2023-24", type: "TDS Certificate", downloadUrl: "#" },
  { id: "tax-3", name: "ITR Acknowledgement", year: "2022-23", type: "Tax Return", downloadUrl: "#" },
  { id: "tax-4", name: "W-2 Form", year: "2023", type: "Wage Statement", downloadUrl: "#" },
  { id: "tax-5", name: "1099-INT", year: "2023", type: "Interest Statement", downloadUrl: "#" },
];

export const complianceItems: ComplianceItem[] = [
  { id: "comp-1", obligation: "PF Monthly Filing", dueDate: "2024-02-15", status: "Compliant", description: "Monthly EPF remittance for January 2024" },
  { id: "comp-2", obligation: "ESI Contribution", dueDate: "2024-02-15", status: "Compliant", description: "Employee State Insurance contribution" },
  { id: "comp-3", obligation: "TDS Filing (24Q)", dueDate: "2024-01-31", status: "Compliant", description: "Quarterly TDS return for Q3 FY 2023-24" },
  { id: "comp-4", obligation: "Professional Tax", dueDate: "2024-03-31", status: "Pending", description: "State professional tax remittance" },
  { id: "comp-5", obligation: "Labour Welfare Fund", dueDate: "2024-06-30", status: "Pending", description: "Half-yearly LWF contribution" },
  { id: "comp-6", obligation: "Form 16 Distribution", dueDate: "2024-06-15", status: "Pending", description: "Annual Form 16 issuance to employees" },
  { id: "comp-7", obligation: "Annual Bonus Payment", dueDate: "2024-08-31", status: "Pending", description: "Payment of Bonus Act compliance" },
  { id: "comp-8", obligation: "Gratuity Provision", dueDate: "2023-12-31", status: "Overdue", description: "Annual gratuity fund provision update" },
];
