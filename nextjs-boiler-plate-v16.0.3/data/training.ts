export type TrainingCategory = "Orientation" | "Technical" | "Compliance" | "Soft Skills" | "Product";
export type TrainingStatus = "Not Started" | "In Progress" | "Completed";
export type ContentType = "Video" | "Document" | "Quiz" | "Interactive";

export type ContentItem = {
  id: string;
  title: string;
  type: ContentType;
  duration: string;
  completed: boolean;
};

export type TrainingModule = {
  id: string;
  title: string;
  category: TrainingCategory;
  description: string;
  duration: string;
  dueDate: string | null;
  mandatory: boolean;
  progress: number;
  status: TrainingStatus;
  certificateEligible: boolean;
  certificateEarned: boolean;
  certificateDate: string | null;
  contentItems: ContentItem[];
};

export const trainingModules: TrainingModule[] = [
  {
    id: "trn-1",
    title: "Information Security Awareness",
    category: "Compliance",
    description: "Learn about cybersecurity best practices, data protection policies, and how to identify and report security threats.",
    duration: "2 hours",
    dueDate: "2024-02-28",
    mandatory: true,
    progress: 75,
    status: "In Progress",
    certificateEligible: true,
    certificateEarned: false,
    certificateDate: null,
    contentItems: [
      { id: "ci-1", title: "Introduction to Information Security", type: "Video", duration: "15 min", completed: true },
      { id: "ci-2", title: "Password and Access Management", type: "Video", duration: "20 min", completed: true },
      { id: "ci-3", title: "Phishing and Social Engineering", type: "Document", duration: "10 pages", completed: true },
      { id: "ci-4", title: "Data Classification and Handling", type: "Interactive", duration: "25 min", completed: false },
      { id: "ci-5", title: "Security Assessment Quiz", type: "Quiz", duration: "15 min", completed: false },
    ],
  },
  {
    id: "trn-2",
    title: "React Advanced Patterns",
    category: "Technical",
    description: "Deep dive into advanced React patterns including render props, compound components, custom hooks, and performance optimization.",
    duration: "4 hours",
    dueDate: null,
    mandatory: false,
    progress: 100,
    status: "Completed",
    certificateEligible: true,
    certificateEarned: true,
    certificateDate: "2024-01-15",
    contentItems: [
      { id: "ci-6", title: "Compound Components Pattern", type: "Video", duration: "30 min", completed: true },
      { id: "ci-7", title: "Custom Hooks Deep Dive", type: "Video", duration: "35 min", completed: true },
      { id: "ci-8", title: "Performance Optimization Guide", type: "Document", duration: "15 pages", completed: true },
      { id: "ci-9", title: "Hands-on: Build a Form Library", type: "Interactive", duration: "45 min", completed: true },
      { id: "ci-10", title: "Advanced React Quiz", type: "Quiz", duration: "20 min", completed: true },
    ],
  },
  {
    id: "trn-3",
    title: "Workplace Harassment Prevention",
    category: "Compliance",
    description: "Mandatory training on recognizing, preventing, and reporting workplace harassment. Covers company policies and legal requirements.",
    duration: "1.5 hours",
    dueDate: "2024-03-15",
    mandatory: true,
    progress: 0,
    status: "Not Started",
    certificateEligible: true,
    certificateEarned: false,
    certificateDate: null,
    contentItems: [
      { id: "ci-11", title: "Understanding Workplace Harassment", type: "Video", duration: "20 min", completed: false },
      { id: "ci-12", title: "Company Policy Overview", type: "Document", duration: "8 pages", completed: false },
      { id: "ci-13", title: "Bystander Intervention Training", type: "Interactive", duration: "30 min", completed: false },
      { id: "ci-14", title: "Reporting Procedures", type: "Video", duration: "10 min", completed: false },
      { id: "ci-15", title: "Compliance Assessment", type: "Quiz", duration: "15 min", completed: false },
    ],
  },
  {
    id: "trn-4",
    title: "Effective Communication Skills",
    category: "Soft Skills",
    description: "Improve your professional communication skills including presentation, email etiquette, active listening, and cross-cultural communication.",
    duration: "3 hours",
    dueDate: null,
    mandatory: false,
    progress: 33,
    status: "In Progress",
    certificateEligible: false,
    certificateEarned: false,
    certificateDate: null,
    contentItems: [
      { id: "ci-16", title: "Art of Active Listening", type: "Video", duration: "20 min", completed: true },
      { id: "ci-17", title: "Email Writing Best Practices", type: "Document", duration: "12 pages", completed: false },
      { id: "ci-18", title: "Presentation Skills Workshop", type: "Interactive", duration: "40 min", completed: false },
    ],
  },
  {
    id: "trn-5",
    title: "Product Deep Dive: WorkFlow Platform",
    category: "Product",
    description: "Comprehensive overview of the WorkFlow HRMS platform features, architecture, and roadmap for all team members.",
    duration: "2.5 hours",
    dueDate: "2024-02-15",
    mandatory: true,
    progress: 50,
    status: "In Progress",
    certificateEligible: true,
    certificateEarned: false,
    certificateDate: null,
    contentItems: [
      { id: "ci-19", title: "Platform Architecture Overview", type: "Video", duration: "30 min", completed: true },
      { id: "ci-20", title: "Feature Walkthrough", type: "Interactive", duration: "45 min", completed: true },
      { id: "ci-21", title: "API Documentation", type: "Document", duration: "20 pages", completed: false },
      { id: "ci-22", title: "Product Roadmap 2024", type: "Video", duration: "15 min", completed: false },
    ],
  },
  {
    id: "trn-6",
    title: "AWS Cloud Practitioner",
    category: "Technical",
    description: "Foundation-level understanding of AWS cloud concepts, services, security, architecture, and pricing for the AWS Cloud Practitioner exam.",
    duration: "6 hours",
    dueDate: null,
    mandatory: false,
    progress: 0,
    status: "Not Started",
    certificateEligible: true,
    certificateEarned: false,
    certificateDate: null,
    contentItems: [
      { id: "ci-23", title: "Cloud Concepts and AWS Overview", type: "Video", duration: "45 min", completed: false },
      { id: "ci-24", title: "Core AWS Services", type: "Video", duration: "60 min", completed: false },
      { id: "ci-25", title: "Security and Compliance", type: "Document", duration: "25 pages", completed: false },
      { id: "ci-26", title: "Architecture Best Practices", type: "Interactive", duration: "40 min", completed: false },
      { id: "ci-27", title: "Pricing and Support", type: "Video", duration: "20 min", completed: false },
      { id: "ci-28", title: "Practice Exam", type: "Quiz", duration: "60 min", completed: false },
    ],
  },
];
