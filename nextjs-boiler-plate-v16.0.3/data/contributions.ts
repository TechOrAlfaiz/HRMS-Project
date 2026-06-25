export type ContributionType = "Self-initiated" | "Committed" | "Assigned";
export type ContributionCategory = "Innovation" | "Process Improvement" | "Cost Saving" | "Revenue Generation" | "Quality" | "Customer Satisfaction" | "Team Building" | "Other";
export type ContributionStatus = "draft" | "proposal-pending" | "approved-to-start" | "in-progress" | "under-review" | "completed" | "rejected";
export type ImpactLevel = "Low" | "Medium" | "High" | "Critical";

export type Contribution = {
  id: string;
  title: string;
  description: string;
  type: ContributionType;
  category: ContributionCategory;
  status: ContributionStatus;
  points: number;
  impactLevel: ImpactLevel;
  hasEvidence: boolean;
  approvalStatus: "pending" | "approved" | "rejected";
  tags: string[];
  employeeId?: string;
  employeeName?: string;
  submittedDate: string;
};

export type CatalogItem = {
  id: string;
  title: string;
  description: string;
  category: ContributionCategory;
  suggestedPoints: number;
  claimed: boolean;
};

export type LeaderboardEntry = {
  rank: number;
  employeeId: string;
  employeeName: string;
  totalPoints: number;
  badgesEarned: string[];
  averageRating: number;
  avatarColor: string;
};

export const contributions: Contribution[] = [
  { id: "cont-1", title: "Automated CI/CD Pipeline for Frontend", description: "Built a fully automated CI/CD pipeline using GitHub Actions that reduced deployment time from 45 minutes to 8 minutes.", type: "Self-initiated", category: "Process Improvement", status: "completed", points: 150, impactLevel: "High", hasEvidence: true, approvalStatus: "approved", tags: ["DevOps", "Automation", "CI/CD"], employeeId: "emp-001", employeeName: "Sarah Johnson", submittedDate: "2024-01-15" },
  { id: "cont-2", title: "Customer Feedback Dashboard", description: "Created a real-time dashboard for customer feedback analysis that helped product team prioritize features.", type: "Self-initiated", category: "Innovation", status: "completed", points: 120, impactLevel: "High", hasEvidence: true, approvalStatus: "approved", tags: ["Analytics", "React", "Customer"], employeeId: "emp-001", employeeName: "Sarah Johnson", submittedDate: "2024-01-05" },
  { id: "cont-3", title: "Code Review Guidelines Document", description: "Authored comprehensive code review guidelines adopted by the entire engineering team.", type: "Committed", category: "Quality", status: "completed", points: 80, impactLevel: "Medium", hasEvidence: true, approvalStatus: "approved", tags: ["Documentation", "Best Practices"], employeeId: "emp-001", employeeName: "Sarah Johnson", submittedDate: "2023-12-20" },
  { id: "cont-4", title: "Cost Optimization for Cloud Infrastructure", description: "Identified and implemented right-sizing strategies that reduced monthly AWS bill by 23%.", type: "Self-initiated", category: "Cost Saving", status: "under-review", points: 200, impactLevel: "Critical", hasEvidence: true, approvalStatus: "pending", tags: ["AWS", "Cost", "Infrastructure"], employeeId: "emp-001", employeeName: "Sarah Johnson", submittedDate: "2024-02-01" },
  { id: "cont-5", title: "New Hire Buddy Program", description: "Designed and launched a buddy program for new hires, improving 30-day retention by 15%.", type: "Self-initiated", category: "Team Building", status: "completed", points: 100, impactLevel: "High", hasEvidence: true, approvalStatus: "approved", tags: ["HR", "Culture", "Onboarding"], employeeId: "emp-003", employeeName: "Emily Watson", submittedDate: "2023-11-10" },
  { id: "cont-6", title: "API Documentation Generator", description: "Built a tool that auto-generates API documentation from TypeScript interfaces.", type: "Self-initiated", category: "Innovation", status: "in-progress", points: 0, impactLevel: "Medium", hasEvidence: false, approvalStatus: "pending", tags: ["TypeScript", "Tooling", "Documentation"], employeeId: "emp-002", employeeName: "Ravi Patel", submittedDate: "2024-02-05" },
  { id: "cont-7", title: "Security Audit Improvements", description: "Addressed 15 critical findings from the Q4 security audit, achieving full compliance.", type: "Assigned", category: "Quality", status: "completed", points: 180, impactLevel: "Critical", hasEvidence: true, approvalStatus: "approved", tags: ["Security", "Compliance", "Audit"], employeeId: "emp-004", employeeName: "Arjun Mehta", submittedDate: "2024-01-20" },
  { id: "cont-8", title: "Team Knowledge Sharing Sessions", description: "Organized bi-weekly knowledge sharing sessions covering new technologies and best practices.", type: "Committed", category: "Team Building", status: "in-progress", points: 60, impactLevel: "Medium", hasEvidence: true, approvalStatus: "approved", tags: ["Learning", "Team", "Knowledge"], employeeId: "emp-001", employeeName: "Sarah Johnson", submittedDate: "2024-01-10" },
  { id: "cont-9", title: "Mobile App Performance Optimization", description: "Reduced mobile app load time by 40% through lazy loading and bundle optimization.", type: "Self-initiated", category: "Customer Satisfaction", status: "proposal-pending", points: 130, impactLevel: "High", hasEvidence: false, approvalStatus: "pending", tags: ["Mobile", "Performance", "React Native"], employeeId: "emp-001", employeeName: "Sarah Johnson", submittedDate: "2024-02-08" },
];

export const catalogItems: CatalogItem[] = [
  { id: "cat-1", title: "Write Technical Blog Post", description: "Publish a blog post about a technical topic relevant to the company.", category: "Innovation", suggestedPoints: 50, claimed: false },
  { id: "cat-2", title: "Mentor a New Hire", description: "Serve as a buddy/mentor for a new team member for their first 90 days.", category: "Team Building", suggestedPoints: 75, claimed: true },
  { id: "cat-3", title: "Improve Unit Test Coverage", description: "Increase test coverage by at least 10% for a module.", category: "Quality", suggestedPoints: 60, claimed: false },
  { id: "cat-4", title: "Organize Team Event", description: "Plan and execute a team bonding event or activity.", category: "Team Building", suggestedPoints: 40, claimed: false },
  { id: "cat-5", title: "Create Runbook for Service", description: "Document operational procedures for a production service.", category: "Process Improvement", suggestedPoints: 45, claimed: false },
  { id: "cat-6", title: "Optimize Database Queries", description: "Identify and optimize slow-running database queries.", category: "Cost Saving", suggestedPoints: 80, claimed: false },
];

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, employeeId: "emp-004", employeeName: "Arjun Mehta", totalPoints: 520, badgesEarned: ["Security Champion", "Top Contributor"], averageRating: 4.8, avatarColor: "linear-gradient(135deg, #F59E0B, #FBBF24)" },
  { rank: 2, employeeId: "emp-001", employeeName: "Sarah Johnson", totalPoints: 490, badgesEarned: ["Innovator", "Process Hero"], averageRating: 4.6, avatarColor: "linear-gradient(135deg, #0D9488, #14B8A6)" },
  { rank: 3, employeeId: "emp-003", employeeName: "Emily Watson", totalPoints: 380, badgesEarned: ["Culture Builder"], averageRating: 4.5, avatarColor: "linear-gradient(135deg, #EC4899, #F472B6)" },
  { rank: 4, employeeId: "emp-002", employeeName: "Ravi Patel", totalPoints: 340, badgesEarned: ["Tech Expert"], averageRating: 4.3, avatarColor: "linear-gradient(135deg, #10B981, #34D399)" },
  { rank: 5, employeeId: "emp-006", employeeName: "James Thompson", totalPoints: 290, badgesEarned: ["Revenue Star"], averageRating: 4.2, avatarColor: "linear-gradient(135deg, #6366F1, #818CF8)" },
  { rank: 6, employeeId: "emp-007", employeeName: "Ananya Gupta", totalPoints: 250, badgesEarned: ["Quality Guardian"], averageRating: 4.1, avatarColor: "linear-gradient(135deg, #14B8A6, #2DD4BF)" },
  { rank: 7, employeeId: "emp-005", employeeName: "Lisa Zhang", totalPoints: 220, badgesEarned: ["Strategy Ace"], averageRating: 4.0, avatarColor: "linear-gradient(135deg, #EF4444, #F87171)" },
  { rank: 8, employeeId: "emp-008", employeeName: "Tom Harris", totalPoints: 180, badgesEarned: [], averageRating: 3.9, avatarColor: "linear-gradient(135deg, #F97316, #FBBF24)" },
  { rank: 9, employeeId: "mgr-001", employeeName: "Michael Chen", totalPoints: 150, badgesEarned: ["Leader"], averageRating: 4.4, avatarColor: "linear-gradient(135deg, #3B82F6, #60A5FA)" },
  { rank: 10, employeeId: "hr-001", employeeName: "Priya Sharma", totalPoints: 130, badgesEarned: ["People Champion"], averageRating: 4.3, avatarColor: "linear-gradient(135deg, #F97316, #FB923C)" },
];
