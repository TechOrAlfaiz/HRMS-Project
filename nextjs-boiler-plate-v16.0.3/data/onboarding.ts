export type OnboardingTaskStatus = "pending" | "in-progress" | "completed";
export type OnboardingTaskPriority = "high" | "medium" | "low";

export type OnboardingTask = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: OnboardingTaskPriority;
  assignee: "Employee" | "HR" | "Manager" | "IT" | "Buddy";
  status: OnboardingTaskStatus;
  completionDate?: string;
};

export type OnboardingPhase = {
  name: string;
  tasks: OnboardingTask[];
};

export type WelcomeMessage = {
  id: string;
  senderName: string;
  senderRole: string;
  senderAvatar: string;
  message: string;
  hasVideo: boolean;
};

export type RelocationInfo = {
  visaStatus: string;
  accommodation: string;
  travelDetails: string;
  localBuddyName: string;
  localBuddyContact: string;
  supportTickets: { id: string; title: string; status: "Open" | "In Progress" | "Resolved" }[];
};

export type TeamMemberIntro = {
  id: string;
  name: string;
  role: string;
  avatarColor: string;
  bio: string;
  expertise: string[];
  funFact: string;
  introduced: boolean;
};

export type OnboardingMilestone = {
  id: string;
  title: string;
  type: "Check-in" | "Review" | "Celebration";
  scheduledDate: string;
  status: "Upcoming" | "Completed" | "Overdue";
};

export type OnboardingData = {
  name: string;
  designation: string;
  department: string;
  manager: string;
  buddy: string;
  joiningDate: string;
  overallProgress: number;
  phases: OnboardingPhase[];
  welcomeMessages: WelcomeMessage[];
  relocation: RelocationInfo;
  teamIntros: TeamMemberIntro[];
  milestones: OnboardingMilestone[];
};

export const onboardingData: OnboardingData = {
  name: "Alex Rivera",
  designation: "Software Engineer",
  department: "Engineering",
  manager: "Michael Chen",
  buddy: "Sarah Johnson",
  joiningDate: "2024-01-15",
  overallProgress: 42,
  phases: [
    {
      name: "Pre-joining",
      tasks: [
        { id: "ob-1", title: "Accept Offer Letter", description: "Review and digitally sign the offer letter.", dueDate: "2024-01-05", priority: "high", assignee: "Employee", status: "completed", completionDate: "2024-01-03" },
        { id: "ob-2", title: "Submit Identity Documents", description: "Upload passport, Aadhaar, and PAN card copies.", dueDate: "2024-01-10", priority: "high", assignee: "Employee", status: "completed", completionDate: "2024-01-08" },
        { id: "ob-3", title: "Complete Background Verification", description: "Background check initiated by HR.", dueDate: "2024-01-12", priority: "high", assignee: "HR", status: "completed", completionDate: "2024-01-11" },
        { id: "ob-4", title: "Set Up Bank Account Details", description: "Provide bank account info for salary processing.", dueDate: "2024-01-12", priority: "medium", assignee: "Employee", status: "completed", completionDate: "2024-01-09" },
      ],
    },
    {
      name: "Day 1",
      tasks: [
        { id: "ob-5", title: "Laptop & Badge Collection", description: "Collect your laptop and access badge from IT desk.", dueDate: "2024-01-15", priority: "high", assignee: "IT", status: "completed", completionDate: "2024-01-15" },
        { id: "ob-6", title: "Welcome Orientation Session", description: "Attend the 2-hour welcome session with HR.", dueDate: "2024-01-15", priority: "high", assignee: "HR", status: "completed", completionDate: "2024-01-15" },
        { id: "ob-7", title: "Set Up Email & Slack", description: "Configure your work email and join relevant Slack channels.", dueDate: "2024-01-15", priority: "high", assignee: "Employee", status: "completed", completionDate: "2024-01-15" },
        { id: "ob-8", title: "Meet Your Buddy", description: "Introductory coffee with your assigned buddy, Sarah Johnson.", dueDate: "2024-01-15", priority: "medium", assignee: "Buddy", status: "completed", completionDate: "2024-01-15" },
      ],
    },
    {
      name: "Week 1",
      tasks: [
        { id: "ob-9", title: "Complete Compliance Training", description: "Finish mandatory security and harassment prevention training.", dueDate: "2024-01-19", priority: "high", assignee: "Employee", status: "in-progress" },
        { id: "ob-10", title: "Team Introduction Meeting", description: "Attend team standup and introduce yourself.", dueDate: "2024-01-16", priority: "medium", assignee: "Manager", status: "completed", completionDate: "2024-01-16" },
        { id: "ob-11", title: "Review Codebase Documentation", description: "Go through the architecture docs and coding standards.", dueDate: "2024-01-19", priority: "medium", assignee: "Employee", status: "in-progress" },
        { id: "ob-12", title: "Set Up Dev Environment", description: "Clone repos, install dependencies, run local dev server.", dueDate: "2024-01-17", priority: "high", assignee: "Employee", status: "completed", completionDate: "2024-01-17" },
      ],
    },
    {
      name: "Week 2",
      tasks: [
        { id: "ob-13", title: "First Code Contribution", description: "Submit your first pull request (starter task assigned by manager).", dueDate: "2024-01-26", priority: "medium", assignee: "Employee", status: "pending" },
        { id: "ob-14", title: "1:1 with Manager", description: "First formal 1:1 to discuss role expectations and initial goals.", dueDate: "2024-01-22", priority: "high", assignee: "Manager", status: "pending" },
        { id: "ob-15", title: "Benefits Enrollment", description: "Complete health insurance and benefits selection.", dueDate: "2024-01-26", priority: "medium", assignee: "Employee", status: "pending" },
      ],
    },
    {
      name: "Month 1",
      tasks: [
        { id: "ob-16", title: "30-Day Check-in with HR", description: "Formal check-in to discuss onboarding experience.", dueDate: "2024-02-15", priority: "medium", assignee: "HR", status: "pending" },
        { id: "ob-17", title: "Set Q1 Goals", description: "Define and align personal goals for the quarter with your manager.", dueDate: "2024-02-15", priority: "high", assignee: "Employee", status: "pending" },
        { id: "ob-18", title: "Complete Product Training", description: "Finish the WorkFlow Platform product deep-dive course.", dueDate: "2024-02-15", priority: "medium", assignee: "Employee", status: "pending" },
        { id: "ob-19", title: "Submit Onboarding Feedback", description: "Fill out the onboarding experience survey.", dueDate: "2024-02-15", priority: "low", assignee: "Employee", status: "pending" },
      ],
    },
  ],
  welcomeMessages: [
    { id: "wm-1", senderName: "Michael Chen", senderRole: "Engineering Manager", senderAvatar: "linear-gradient(135deg, #3B82F6, #60A5FA)", message: "Welcome to the team, Alex! I'm excited to have you join us. You'll be working on some really cool projects. Don't hesitate to reach out if you need anything!", hasVideo: true },
    { id: "wm-2", senderName: "Sarah Johnson", senderRole: "Your Buddy", senderAvatar: "linear-gradient(135deg, #0D9488, #14B8A6)", message: "Hey Alex! I'm your buddy and I'm here to help you navigate your first few weeks. Let's grab coffee anytime you want to chat. Welcome aboard! 🎉", hasVideo: false },
    { id: "wm-3", senderName: "Priya Sharma", senderRole: "HR Specialist", senderAvatar: "linear-gradient(135deg, #F97316, #FB923C)", message: "Welcome to WorkFlow, Alex! We're thrilled to have you. I've set up your orientation schedule. Feel free to reach out for any HR-related questions.", hasVideo: false },
    { id: "wm-4", senderName: "David Williams", senderRole: "System Admin", senderAvatar: "linear-gradient(135deg, #8B5CF6, #A78BFA)", message: "Welcome! Your accounts and access have been set up. Check your email for login credentials. If you face any IT issues, I'm just a Slack message away.", hasVideo: true },
  ],
  relocation: {
    visaStatus: "H1B Approved — Valid until Aug 2025",
    accommodation: "Corporate housing arranged at Mission Bay, SF — First 3 months covered",
    travelDetails: "Flight booked: JFK → SFO, Jan 13 (United UA 234)",
    localBuddyName: "Sarah Johnson",
    localBuddyContact: "+1-555-0101",
    supportTickets: [
      { id: "st-1", title: "Parking permit request", status: "In Progress" },
      { id: "st-2", title: "Gym membership setup", status: "Open" },
      { id: "st-3", title: "Internet setup at corporate housing", status: "Resolved" },
    ],
  },
  teamIntros: [
    { id: "ti-1", name: "Sarah Johnson", role: "Senior Developer", avatarColor: "linear-gradient(135deg, #0D9488, #14B8A6)", bio: "Full-stack dev with 5+ years experience. Coffee enthusiast and hiking lover.", expertise: ["React", "Node.js", "AWS"], funFact: "Has visited 23 countries!", introduced: true },
    { id: "ti-2", name: "Ravi Patel", role: "Backend Developer", avatarColor: "linear-gradient(135deg, #10B981, #34D399)", bio: "Backend specialist focused on microservices and system design.", expertise: ["Java", "Spring Boot", "Kubernetes"], funFact: "Competitive chess player 🏆", introduced: true },
    { id: "ti-3", name: "Emily Watson", role: "UX Designer", avatarColor: "linear-gradient(135deg, #EC4899, #F472B6)", bio: "UX designer passionate about creating accessible and delightful experiences.", expertise: ["Figma", "User Research", "Design Systems"], funFact: "Makes pottery on weekends 🎨", introduced: false },
    { id: "ti-4", name: "Arjun Mehta", role: "DevOps Engineer", avatarColor: "linear-gradient(135deg, #F59E0B, #FBBF24)", bio: "DevOps engineer keeping our infrastructure running smoothly 24/7.", expertise: ["AWS", "Terraform", "CI/CD"], funFact: "Runs marathons in his spare time 🏃", introduced: false },
    { id: "ti-5", name: "Ananya Gupta", role: "QA Engineer", avatarColor: "linear-gradient(135deg, #14B8A6, #2DD4BF)", bio: "Quality advocate ensuring every release is rock-solid.", expertise: ["Selenium", "Cypress", "API Testing"], funFact: "Speaks 4 languages fluently!", introduced: false },
  ],
  milestones: [
    { id: "ms-1", title: "Day 1 Welcome Session", type: "Celebration", scheduledDate: "2024-01-15", status: "Completed" },
    { id: "ms-2", title: "Week 1 Manager Check-in", type: "Check-in", scheduledDate: "2024-01-19", status: "Completed" },
    { id: "ms-3", title: "30-Day Review", type: "Review", scheduledDate: "2024-02-15", status: "Upcoming" },
    { id: "ms-4", title: "60-Day Check-in", type: "Check-in", scheduledDate: "2024-03-15", status: "Upcoming" },
    { id: "ms-5", title: "90-Day Performance Review", type: "Review", scheduledDate: "2024-04-15", status: "Upcoming" },
    { id: "ms-6", title: "Probation Completion 🎉", type: "Celebration", scheduledDate: "2024-07-15", status: "Upcoming" },
  ],
};
