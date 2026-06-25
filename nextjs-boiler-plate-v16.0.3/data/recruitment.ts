export type JobStatus = "Active" | "Closed" | "Draft";
export type CandidateStatus = "New" | "Screening" | "Shortlisted" | "Interview Scheduled" | "Interviewed" | "Offer Extended" | "Hired" | "Rejected";

export type JobPosting = {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: "Full-time" | "Part-time" | "Contract" | "Internship";
  experienceRequired: string;
  salaryRange: string;
  status: JobStatus;
  applicantCount: number;
  shortlistedCount: number;
  interviewingCount: number;
  description: string;
  requirements: string[];
  responsibilities: string[];
  postedDate: string;
};

export type Candidate = {
  id: string;
  name: string;
  email: string;
  phone: string;
  appliedRole: string;
  jobPostingId: string;
  applicationDate: string;
  status: CandidateStatus;
  rating: number;
  skills: string[];
  experience: { company: string; role: string; duration: string }[];
  education: string;
  expectedSalary: string;
  noticePeriod: string;
  notes: string;
  avatarColor: string;
};

export const jobPostings: JobPosting[] = [
  {
    id: "job-1", title: "Senior Frontend Developer", department: "Engineering", location: "San Francisco / Remote",
    employmentType: "Full-time", experienceRequired: "5-8 years", salaryRange: "$130K – $170K", status: "Active",
    applicantCount: 42, shortlistedCount: 8, interviewingCount: 3, postedDate: "2024-01-15",
    description: "We're looking for an experienced frontend developer to lead the development of our next-generation HRMS platform.",
    requirements: ["5+ years React/TypeScript experience", "Strong CSS/Tailwind skills", "Experience with state management (Redux/Zustand)", "CI/CD pipeline experience", "Excellent communication skills"],
    responsibilities: ["Lead frontend architecture decisions", "Mentor junior developers", "Collaborate with UX team", "Ensure code quality and testing", "Participate in sprint planning"],
  },
  {
    id: "job-2", title: "Product Designer", department: "Design", location: "San Francisco",
    employmentType: "Full-time", experienceRequired: "3-5 years", salaryRange: "$100K – $140K", status: "Active",
    applicantCount: 28, shortlistedCount: 5, interviewingCount: 2, postedDate: "2024-01-20",
    description: "Join our design team to create beautiful and intuitive user experiences for enterprise HR software.",
    requirements: ["3+ years product design experience", "Proficiency in Figma", "Portfolio with enterprise/SaaS work", "User research experience", "Design systems knowledge"],
    responsibilities: ["Create high-fidelity mockups", "Conduct user research", "Maintain design system", "Collaborate with engineering", "Present designs to stakeholders"],
  },
  {
    id: "job-3", title: "DevOps Engineer", department: "Engineering", location: "Bangalore",
    employmentType: "Full-time", experienceRequired: "4-6 years", salaryRange: "₹18L – ₹28L", status: "Draft",
    applicantCount: 0, shortlistedCount: 0, interviewingCount: 0, postedDate: "2024-02-05",
    description: "We need a DevOps engineer to build and maintain our cloud infrastructure and CI/CD pipelines.",
    requirements: ["4+ years DevOps experience", "AWS/GCP expertise", "Kubernetes and Docker", "Terraform/Ansible", "Monitoring tools (Datadog, Grafana)"],
    responsibilities: ["Manage cloud infrastructure", "Build CI/CD pipelines", "Implement monitoring and alerting", "Ensure security compliance", "Support development teams"],
  },
];

export const candidates: Candidate[] = [
  { id: "cand-1", name: "Sophie Martinez", email: "sophie@email.com", phone: "+1-555-1001", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-18", status: "Interview Scheduled", rating: 4, skills: ["React", "TypeScript", "GraphQL", "Tailwind CSS", "Jest"], experience: [{ company: "TechCorp", role: "Frontend Developer", duration: "3 years" }, { company: "WebStudio", role: "Senior Developer", duration: "2 years" }], education: "B.S. Computer Science, Stanford", expectedSalary: "$155K", noticePeriod: "2 weeks", notes: "Strong portfolio. Impressive system design knowledge.", avatarColor: "linear-gradient(135deg, #EC4899, #F472B6)" },
  { id: "cand-2", name: "James Wilson", email: "james.w@email.com", phone: "+1-555-1002", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-19", status: "Shortlisted", rating: 5, skills: ["React", "Vue.js", "TypeScript", "Node.js", "AWS"], experience: [{ company: "Google", role: "Software Engineer", duration: "4 years" }, { company: "Startup X", role: "CTO", duration: "2 years" }], education: "M.S. Computer Science, MIT", expectedSalary: "$165K", noticePeriod: "1 month", notes: "Ex-Google. Very strong candidate. Excellent references.", avatarColor: "linear-gradient(135deg, #3B82F6, #60A5FA)" },
  { id: "cand-3", name: "Priya Nair", email: "priya.n@email.com", phone: "+91-98765-10003", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-20", status: "Interviewed", rating: 3, skills: ["React", "Angular", "JavaScript", "CSS", "Git"], experience: [{ company: "Infosys", role: "Senior Developer", duration: "5 years" }], education: "B.Tech, IIT Bombay", expectedSalary: "$140K", noticePeriod: "3 months", notes: "Good technical skills but communication could be stronger.", avatarColor: "linear-gradient(135deg, #F97316, #FB923C)" },
  { id: "cand-4", name: "Alex Kim", email: "alex.k@email.com", phone: "+1-555-1004", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-22", status: "Screening", rating: 0, skills: ["React", "TypeScript", "Next.js"], experience: [{ company: "Meta", role: "Frontend Engineer", duration: "3 years" }], education: "B.S. Computer Science, UC Berkeley", expectedSalary: "$150K", noticePeriod: "2 weeks", notes: "", avatarColor: "linear-gradient(135deg, #10B981, #34D399)" },
  { id: "cand-5", name: "Maria Rodriguez", email: "maria.r@email.com", phone: "+1-555-1005", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-23", status: "Rejected", rating: 2, skills: ["jQuery", "HTML", "CSS", "Bootstrap"], experience: [{ company: "WebAgency", role: "Web Developer", duration: "6 years" }], education: "B.A. Information Technology", expectedSalary: "$130K", noticePeriod: "2 weeks", notes: "Skills not aligned with modern React stack requirements.", avatarColor: "linear-gradient(135deg, #EF4444, #F87171)" },
  { id: "cand-6", name: "David Park", email: "david.p@email.com", phone: "+1-555-1006", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-25", status: "New", rating: 0, skills: ["React", "TypeScript", "Redux", "Testing Library"], experience: [{ company: "Amazon", role: "Frontend Developer", duration: "4 years" }], education: "M.S. Software Engineering", expectedSalary: "$160K", noticePeriod: "2 weeks", notes: "", avatarColor: "linear-gradient(135deg, #8B5CF6, #A78BFA)" },
  { id: "cand-7", name: "Emily Chang", email: "emily.c@email.com", phone: "+1-555-1007", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-26", status: "Offer Extended", rating: 5, skills: ["React", "TypeScript", "Next.js", "Design Systems", "A11y"], experience: [{ company: "Stripe", role: "Senior Frontend Engineer", duration: "3 years" }, { company: "Airbnb", role: "Frontend Engineer", duration: "2 years" }], education: "B.S. Computer Science, Carnegie Mellon", expectedSalary: "$155K", noticePeriod: "2 weeks", notes: "Outstanding candidate. Offer extended at $155K.", avatarColor: "linear-gradient(135deg, #0D9488, #14B8A6)" },
  { id: "cand-8", name: "Raj Malhotra", email: "raj.m@email.com", phone: "+91-98765-10008", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-27", status: "Shortlisted", rating: 4, skills: ["React", "TypeScript", "Next.js", "Node.js"], experience: [{ company: "Flipkart", role: "Senior Engineer", duration: "4 years" }], education: "B.Tech, IIT Delhi", expectedSalary: "$145K", noticePeriod: "2 months", notes: "Strong technical background. Relocating from India.", avatarColor: "linear-gradient(135deg, #F59E0B, #FBBF24)" },
  { id: "cand-9", name: "Lisa Anderson", email: "lisa.a@email.com", phone: "+1-555-1009", appliedRole: "Product Designer", jobPostingId: "job-2", applicationDate: "2024-01-22", status: "Interview Scheduled", rating: 4, skills: ["Figma", "Sketch", "User Research", "Prototyping", "Design Systems"], experience: [{ company: "Notion", role: "Product Designer", duration: "2 years" }, { company: "Dropbox", role: "UX Designer", duration: "2 years" }], education: "M.Des, Rhode Island School of Design", expectedSalary: "$130K", noticePeriod: "2 weeks", notes: "Beautiful portfolio. Strong design thinking skills.", avatarColor: "linear-gradient(135deg, #EC4899, #F472B6)" },
  { id: "cand-10", name: "Tom Baker", email: "tom.b@email.com", phone: "+1-555-1010", appliedRole: "Product Designer", jobPostingId: "job-2", applicationDate: "2024-01-23", status: "Shortlisted", rating: 3, skills: ["Figma", "Adobe XD", "HTML/CSS", "Illustration"], experience: [{ company: "Agency Nine", role: "UI Designer", duration: "3 years" }], education: "B.F.A. Graphic Design", expectedSalary: "$110K", noticePeriod: "1 month", notes: "Great visual design skills. Less experience with enterprise products.", avatarColor: "linear-gradient(135deg, #6366F1, #818CF8)" },
  { id: "cand-11", name: "Aisha Mohammed", email: "aisha.m@email.com", phone: "+1-555-1011", appliedRole: "Product Designer", jobPostingId: "job-2", applicationDate: "2024-01-24", status: "Screening", rating: 0, skills: ["Figma", "User Research", "Accessibility", "Design Tokens"], experience: [{ company: "Microsoft", role: "UX Designer", duration: "3 years" }], education: "M.S. HCI, Carnegie Mellon", expectedSalary: "$135K", noticePeriod: "2 weeks", notes: "", avatarColor: "linear-gradient(135deg, #0D9488, #14B8A6)" },
  { id: "cand-12", name: "Chris Taylor", email: "chris.t@email.com", phone: "+1-555-1012", appliedRole: "Product Designer", jobPostingId: "job-2", applicationDate: "2024-01-25", status: "New", rating: 0, skills: ["Figma", "Framer", "Motion Design"], experience: [{ company: "Netflix", role: "Visual Designer", duration: "2 years" }], education: "B.Des, Parsons School of Design", expectedSalary: "$125K", noticePeriod: "2 weeks", notes: "", avatarColor: "linear-gradient(135deg, #EF4444, #F87171)" },
  { id: "cand-13", name: "Nina Patel", email: "nina.p@email.com", phone: "+1-555-1013", appliedRole: "Product Designer", jobPostingId: "job-2", applicationDate: "2024-01-26", status: "Rejected", rating: 2, skills: ["Photoshop", "Illustrator"], experience: [{ company: "Freelance", role: "Graphic Designer", duration: "5 years" }], education: "B.A. Fine Arts", expectedSalary: "$100K", noticePeriod: "Immediate", notes: "Portfolio focused on print design. Not aligned with product design role.", avatarColor: "linear-gradient(135deg, #F97316, #FB923C)" },
  { id: "cand-14", name: "Mike Johnson", email: "mike.j@email.com", phone: "+1-555-1014", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-28", status: "Shortlisted", rating: 4, skills: ["React", "TypeScript", "Svelte", "WebGL"], experience: [{ company: "Figma", role: "Staff Engineer", duration: "3 years" }], education: "Ph.D. Computer Graphics, Stanford", expectedSalary: "$170K", noticePeriod: "1 month", notes: "Very senior. May be overqualified but excellent candidate.", avatarColor: "linear-gradient(135deg, #3B82F6, #60A5FA)" },
  { id: "cand-15", name: "Kavya Sundaram", email: "kavya.s@email.com", phone: "+91-98765-10015", appliedRole: "Senior Frontend Developer", jobPostingId: "job-1", applicationDate: "2024-01-29", status: "New", rating: 0, skills: ["React", "TypeScript", "Next.js", "GraphQL"], experience: [{ company: "Razorpay", role: "Frontend Engineer", duration: "3 years" }], education: "B.Tech, NIT Trichy", expectedSalary: "$135K", noticePeriod: "2 months", notes: "", avatarColor: "linear-gradient(135deg, #10B981, #34D399)" },
];
