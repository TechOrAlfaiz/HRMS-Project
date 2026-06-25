export type Notification = {
  id: string;
  title: string;
  message: string;
  type: "leave" | "expense" | "attendance" | "recognition" | "announcement" | "training" | "document" | "performance" | "general";
  timestamp: string;
  read: boolean;
  link?: string;
};

export const notifications: Notification[] = [
  { id: "notif-1", title: "Leave Request Pending", message: "Your casual leave request for Feb 10 is pending manager approval.", type: "leave", timestamp: "2024-02-08T09:30:00", read: false, link: "/leave" },
  { id: "notif-2", title: "New Recognition Received", message: "Michael Chen recognized you for Excellence! 🏆", type: "recognition", timestamp: "2024-02-08T14:30:00", read: false, link: "/recognition" },
  { id: "notif-3", title: "Expense Approved", message: "Your expense claim for ₹2,500 (Team lunch) has been approved.", type: "expense", timestamp: "2024-02-07T16:00:00", read: false, link: "/expenses" },
  { id: "notif-4", title: "Training Due Soon", message: "Information Security Awareness training is due by Feb 28.", type: "training", timestamp: "2024-02-07T10:00:00", read: false, link: "/training" },
  { id: "notif-5", title: "New Announcement", message: "Annual Company Retreat — Goa 2024 announced! 🎉", type: "announcement", timestamp: "2024-02-05T09:00:00", read: true, link: "/announcements" },
  { id: "notif-6", title: "Document Rejected", message: "Your Address Proof document has been rejected. Please re-upload.", type: "document", timestamp: "2024-02-04T11:00:00", read: true, link: "/documents" },
  { id: "notif-7", title: "Goal At Risk", message: "Your goal 'Reduce API Response Time by 30%' is marked as At Risk.", type: "performance", timestamp: "2024-02-03T14:00:00", read: true, link: "/performance" },
  { id: "notif-8", title: "Payslip Available", message: "Your January 2024 payslip is now available for download.", type: "general", timestamp: "2024-02-01T09:00:00", read: true, link: "/payroll" },
  { id: "notif-9", title: "Policy Update", message: "Updated Remote Work Policy requires your acknowledgment.", type: "announcement", timestamp: "2024-02-03T09:00:00", read: false, link: "/announcements" },
  { id: "notif-10", title: "Performance Review Ready", message: "Your Q4 2023 performance review is ready for viewing.", type: "performance", timestamp: "2024-01-10T09:00:00", read: true, link: "/performance" },
  { id: "notif-11", title: "Welcome Alex!", message: "New team member Alex Rivera has joined the Engineering team.", type: "general", timestamp: "2024-01-15T09:00:00", read: true },
  { id: "notif-12", title: "Insurance Enrollment Open", message: "Health insurance open enrollment deadline is Feb 15.", type: "general", timestamp: "2024-01-25T09:00:00", read: true, link: "/announcements" },
];
