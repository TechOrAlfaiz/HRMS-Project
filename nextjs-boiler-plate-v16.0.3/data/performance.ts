export type GoalCategory = "Individual" | "Team" | "Departmental" | "Organizational";
export type GoalType = "Quarterly" | "Annual" | "Project";
export type GoalStatus = "Not Started" | "In Progress" | "On Track" | "At Risk" | "Completed" | "Cancelled";

export type KeyResult = {
  id: string;
  title: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  completed: boolean;
};

export type Goal = {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  type: GoalType;
  weight: number;
  dueDate: string;
  status: GoalStatus;
  progress: number;
  keyResults: KeyResult[];
};

export type ReviewCategory = { name: string; rating: number; maxRating: number };

export type PerformanceReview = {
  id: string;
  type: "Quarterly" | "Annual" | "Probation" | "Project" | "360-degree";
  period: string;
  overallRating: number;
  maxRating: number;
  categories: ReviewCategory[];
  strengths: string[];
  areasOfImprovement: string[];
  goalsAchieved: number;
  goalsTotal: number;
  recommendations: string;
  employeeComments: string;
  reviewerName: string;
  date: string;
};

export type FeedbackItem = {
  id: string;
  from: string;
  type: "Peer" | "Manager" | "Upward" | "Self";
  message: string;
  date: string;
  rating?: number;
};

export const goals: Goal[] = [
  {
    id: "goal-1",
    title: "Migrate Microservices to Kubernetes",
    description: "Lead the migration of 5 core microservices from Docker Compose to Kubernetes, including CI/CD pipeline updates and monitoring setup.",
    category: "Individual",
    type: "Quarterly",
    weight: 40,
    dueDate: "2024-03-31",
    status: "On Track",
    progress: 65,
    keyResults: [
      { id: "kr-1", title: "Migrate authentication service", targetValue: 1, currentValue: 1, unit: "service", completed: true },
      { id: "kr-2", title: "Migrate payment processing service", targetValue: 1, currentValue: 1, unit: "service", completed: true },
      { id: "kr-3", title: "Migrate notification service", targetValue: 1, currentValue: 0, unit: "service", completed: false },
      { id: "kr-4", title: "Set up monitoring dashboards", targetValue: 5, currentValue: 3, unit: "dashboards", completed: false },
      { id: "kr-5", title: "Achieve 99.9% uptime post-migration", targetValue: 99.9, currentValue: 99.7, unit: "%", completed: false },
    ],
  },
  {
    id: "goal-2",
    title: "Reduce API Response Time by 30%",
    description: "Optimize critical API endpoints to achieve <200ms P95 latency through caching, query optimization, and architecture improvements.",
    category: "Team",
    type: "Quarterly",
    weight: 30,
    dueDate: "2024-03-31",
    status: "At Risk",
    progress: 35,
    keyResults: [
      { id: "kr-6", title: "Profile top 10 slowest endpoints", targetValue: 10, currentValue: 10, unit: "endpoints", completed: true },
      { id: "kr-7", title: "Implement Redis caching layer", targetValue: 1, currentValue: 0, unit: "implementation", completed: false },
      { id: "kr-8", title: "Achieve P95 latency under 200ms", targetValue: 200, currentValue: 340, unit: "ms", completed: false },
    ],
  },
  {
    id: "goal-3",
    title: "Complete AWS Solutions Architect Certification",
    description: "Obtain AWS Solutions Architect Professional certification to strengthen cloud architecture skills.",
    category: "Individual",
    type: "Annual",
    weight: 30,
    dueDate: "2024-06-30",
    status: "In Progress",
    progress: 50,
    keyResults: [
      { id: "kr-9", title: "Complete online course modules", targetValue: 12, currentValue: 6, unit: "modules", completed: false },
      { id: "kr-10", title: "Pass 3 practice exams with 80%+", targetValue: 3, currentValue: 1, unit: "exams", completed: false },
      { id: "kr-11", title: "Schedule and pass certification exam", targetValue: 1, currentValue: 0, unit: "certification", completed: false },
    ],
  },
];

export const performanceReviews: PerformanceReview[] = [
  {
    id: "rev-1",
    type: "Quarterly",
    period: "Q4 2023 (Oct–Dec)",
    overallRating: 4.2,
    maxRating: 5,
    categories: [
      { name: "Technical Skills", rating: 4.5, maxRating: 5 },
      { name: "Communication", rating: 4.0, maxRating: 5 },
      { name: "Teamwork", rating: 4.5, maxRating: 5 },
      { name: "Leadership", rating: 3.8, maxRating: 5 },
      { name: "Delivery", rating: 4.2, maxRating: 5 },
    ],
    strengths: [
      "Strong technical problem-solving abilities",
      "Consistent delivery of high-quality code",
      "Excellent collaboration with cross-functional teams",
      "Proactive in identifying and resolving technical debt",
    ],
    areasOfImprovement: [
      "Could take more initiative in mentoring junior developers",
      "Presentation skills during sprint demos could be stronger",
    ],
    goalsAchieved: 4,
    goalsTotal: 6,
    recommendations: "Consider Sarah for tech lead role in upcoming project. Recommend leadership training program.",
    employeeComments: "Thank you for the feedback. I'll focus on mentoring and improving my presentation skills.",
    reviewerName: "Michael Chen",
    date: "2024-01-10",
  },
  {
    id: "rev-2",
    type: "Annual",
    period: "FY 2023 (Full Year)",
    overallRating: 4.0,
    maxRating: 5,
    categories: [
      { name: "Technical Skills", rating: 4.3, maxRating: 5 },
      { name: "Communication", rating: 3.8, maxRating: 5 },
      { name: "Teamwork", rating: 4.2, maxRating: 5 },
      { name: "Leadership", rating: 3.5, maxRating: 5 },
      { name: "Delivery", rating: 4.2, maxRating: 5 },
    ],
    strengths: [
      "Deep expertise in React and Node.js ecosystem",
      "Reliable and consistent performer throughout the year",
      "Strong ownership of assigned projects",
    ],
    areasOfImprovement: [
      "Need to develop strategic thinking abilities",
      "Should contribute more to architectural decisions",
      "Time management during multi-project periods",
    ],
    goalsAchieved: 7,
    goalsTotal: 10,
    recommendations: "Promote to Senior Engineer II. Assign to high-visibility project for growth.",
    employeeComments: "I appreciate the detailed feedback. Will work on leadership and strategic thinking.",
    reviewerName: "Michael Chen",
    date: "2023-12-15",
  },
];

export const feedbackItems: FeedbackItem[] = [
  { id: "fb-1", from: "Emily Watson", type: "Peer", message: "Sarah is an amazing collaborator. She always makes time to help with code reviews and provides constructive feedback.", date: "2024-01-20", rating: 5 },
  { id: "fb-2", from: "Michael Chen", type: "Manager", message: "Consistent delivery and strong technical skills. Would like to see more leadership initiative in Q1.", date: "2024-01-10", rating: 4 },
  { id: "fb-3", from: "Ravi Patel", type: "Peer", message: "Great pair programming sessions. Sarah's debugging skills are exceptional.", date: "2024-01-05", rating: 5 },
  { id: "fb-4", from: "Sarah Johnson", type: "Self", message: "I feel I've grown technically this quarter. I want to focus on mentoring and public speaking next quarter.", date: "2024-01-08" },
  { id: "fb-5", from: "Arjun Mehta", type: "Upward", message: "Sarah provides clear technical guidance during complex decisions. Very approachable.", date: "2023-12-20", rating: 4 },
];
