export type ExpenseCategory = "Travel" | "Food" | "Accommodation" | "Communication" | "Medical" | "Office Supplies" | "Other";

export type Expense = {
  id: string;
  category: ExpenseCategory;
  amount: number;
  currency: "INR" | "USD";
  description: string;
  date: string;
  status: "draft" | "submitted" | "pending-approval" | "approved" | "rejected" | "paid";
  hasReceipt: boolean;
  employeeId?: string;
  employeeName?: string;
  isTaxable: boolean;
  mileage?: { from: string; to: string; distance: number; vehicleType: string; ratePerKm: number; calculatedAmount: number };
  policyCompliant: boolean;
  rejectionComment?: string;
};

export const expenses: Expense[] = [
  { id: "exp-1", category: "Travel", amount: 15000, currency: "INR", description: "Flight tickets to Mumbai for client meeting", date: "2024-01-28", status: "paid", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: true },
  { id: "exp-2", category: "Food", amount: 2500, currency: "INR", description: "Team lunch at client site", date: "2024-01-29", status: "approved", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: true },
  { id: "exp-3", category: "Accommodation", amount: 8500, currency: "INR", description: "Hotel stay — 2 nights in Mumbai", date: "2024-01-28", status: "approved", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: true },
  { id: "exp-4", category: "Travel", amount: 350, currency: "USD", description: "Uber rides for week-long conference", date: "2024-02-05", status: "submitted", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: true,
    mileage: { from: "Office", to: "Convention Center", distance: 45, vehicleType: "Cab", ratePerKm: 7.78, calculatedAmount: 350 }
  },
  { id: "exp-5", category: "Communication", amount: 999, currency: "INR", description: "Monthly mobile plan — work phone", date: "2024-02-01", status: "pending-approval", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: true },
  { id: "exp-6", category: "Medical", amount: 4500, currency: "INR", description: "Annual health checkup co-pay", date: "2024-01-15", status: "paid", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: true },
  { id: "exp-7", category: "Office Supplies", amount: 3200, currency: "INR", description: "Ergonomic keyboard and mouse", date: "2024-02-03", status: "draft", hasReceipt: false, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: true, policyCompliant: true },
  { id: "exp-8", category: "Food", amount: 1200, currency: "INR", description: "Working dinner — release celebration", date: "2024-01-30", status: "rejected", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: false, rejectionComment: "Exceeds per-person dining limit of ₹500." },
  { id: "exp-9", category: "Travel", amount: 5600, currency: "INR", description: "Train tickets to Bangalore for sprint planning", date: "2024-02-10", status: "pending-approval", hasReceipt: true, employeeId: "emp-002", employeeName: "Ravi Patel", isTaxable: false, policyCompliant: true },
  { id: "exp-10", category: "Accommodation", amount: 12000, currency: "INR", description: "Airbnb for 3-night stay during offsite", date: "2024-02-08", status: "submitted", hasReceipt: true, employeeId: "emp-003", employeeName: "Emily Watson", isTaxable: false, policyCompliant: false },
  { id: "exp-11", category: "Other", amount: 1500, currency: "INR", description: "Parking charges for office", date: "2024-02-01", status: "pending-approval", hasReceipt: true, employeeId: "emp-004", employeeName: "Arjun Mehta", isTaxable: false, policyCompliant: true },
  { id: "exp-12", category: "Travel", amount: 800, currency: "USD", description: "Conference registration fee", date: "2024-02-12", status: "submitted", hasReceipt: true, employeeId: "emp-001", employeeName: "Sarah Johnson", isTaxable: false, policyCompliant: true },
];
