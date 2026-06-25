export type AnnouncementCategory = "HR Update" | "Event" | "Policy" | "Celebration" | "Compliance" | "General";
export type AnnouncementPriority = "High" | "Medium" | "Low";

export type AnnouncementComment = {
  id: string;
  author: string;
  text: string;
  timestamp: string;
};

export type Announcement = {
  id: string;
  title: string;
  category: AnnouncementCategory;
  priority: AnnouncementPriority;
  content: string;
  datePosted: string;
  expiryDate?: string;
  visibilityScope: "Global" | "Department" | "Location";
  targetAudience?: string;
  attachments?: { name: string; size: string }[];
  views: number;
  likes: number;
  acknowledgments: number;
  comments: AnnouncementComment[];
  likedByMe: boolean;
  acknowledgedByMe: boolean;
  requiresAcknowledgment?: boolean;
};

export const announcements: Announcement[] = [
  {
    id: "ann-1", title: "🎉 Annual Company Retreat — Goa 2024", category: "Event", priority: "High",
    content: "We're excited to announce our annual company retreat in Goa from March 15-17, 2024! Three days of team building, workshops, beach activities, and celebrating our achievements. Travel and accommodation will be fully covered by the company.\n\n**Schedule Highlights:**\n- Day 1: Welcome dinner & team challenges\n- Day 2: Innovation workshops & beach day\n- Day 3: Awards ceremony & farewell brunch\n\nPlease confirm your attendance by February 28. Contact HR for any questions.",
    datePosted: "2024-02-05", expiryDate: "2024-03-15", visibilityScope: "Global",
    attachments: [{ name: "Retreat_Agenda.pdf", size: "2.1 MB" }, { name: "Travel_Guidelines.pdf", size: "580 KB" }],
    views: 156, likes: 45, acknowledgments: 89, comments: [
      { id: "acmt-1", author: "Sarah Johnson", text: "Can't wait! This sounds amazing! 🏖️", timestamp: "2024-02-05T10:30:00" },
      { id: "acmt-2", author: "Ravi Patel", text: "Will there be a hackathon this year?", timestamp: "2024-02-05T11:00:00" },
    ], likedByMe: true, acknowledgedByMe: false,
  },
  {
    id: "ann-2", title: "Updated Remote Work Policy — Effective March 1", category: "Policy", priority: "High",
    content: "After extensive employee feedback and leadership review, we are updating our remote work policy effective March 1, 2024.\n\n**Key Changes:**\n1. Employees can now work remotely up to 3 days per week (previously 2)\n2. Core collaboration hours: 10 AM – 3 PM local time\n3. Monthly in-office day mandatory for all teams\n4. Remote work from outside home country now allowed for up to 4 weeks/year\n\nPlease review the full policy document and acknowledge by February 25.",
    datePosted: "2024-02-03", expiryDate: "2024-02-25", visibilityScope: "Global",
    attachments: [{ name: "Remote_Work_Policy_v3.pdf", size: "1.4 MB" }],
    views: 198, likes: 67, acknowledgments: 142, comments: [
      { id: "acmt-3", author: "Emily Watson", text: "Love the flexibility! The 4-week international option is great.", timestamp: "2024-02-03T14:00:00" },
    ], likedByMe: false, acknowledgedByMe: true, requiresAcknowledgment: true,
  },
  {
    id: "ann-3", title: "🏆 Q4 2023 Star Performers Announced!", category: "Celebration", priority: "Medium",
    content: "Congratulations to our Q4 2023 Star Performers! Your exceptional contributions have driven our success.\n\n**Winners:**\n- 🥇 **Sarah Johnson** — Engineering Excellence\n- 🥈 **Arjun Mehta** — Security Champion\n- 🥉 **Emily Watson** — Culture Builder\n\n**Honorable Mentions:**\n- Ravi Patel — Midnight Hero Award\n- Lisa Zhang — Strategic Vision\n\nAwards ceremony will be held at the retreat. Each winner receives a bonus and extra PTO day!",
    datePosted: "2024-02-01", visibilityScope: "Global",
    views: 134, likes: 78, acknowledgments: 0, comments: [
      { id: "acmt-4", author: "Michael Chen", text: "Well deserved winners! Proud of the entire team. 👏", timestamp: "2024-02-01T10:00:00" },
      { id: "acmt-5", author: "Priya Sharma", text: "Congratulations everyone!", timestamp: "2024-02-01T10:30:00" },
    ], likedByMe: false, acknowledgedByMe: false,
  },
  {
    id: "ann-4", title: "Health Insurance Open Enrollment — Deadline Feb 15", category: "HR Update", priority: "High",
    content: "Open enrollment for health insurance is now active. Please review plan options and make your selection by February 15, 2024.\n\n**Available Plans:**\n- Standard Health (Employee only): Company covers 100%\n- Family Health Plan: Company covers 80%\n- Premium Dental & Vision: Add-on available\n\nLog into the benefits portal to compare plans and make changes. No action needed if you want to keep your current plan.",
    datePosted: "2024-01-25", expiryDate: "2024-02-15", visibilityScope: "Global",
    attachments: [{ name: "Insurance_Plan_Comparison.pdf", size: "3.2 MB" }],
    views: 167, likes: 12, acknowledgments: 98, comments: [], likedByMe: false, acknowledgedByMe: false, requiresAcknowledgment: true,
  },
  {
    id: "ann-5", title: "Data Privacy Compliance Training — Mandatory", category: "Compliance", priority: "High",
    content: "All employees must complete the updated Data Privacy Compliance training by March 31, 2024. This training covers GDPR, CCPA, and our internal data handling policies.\n\nFailure to complete this training may result in access restrictions to certain systems. The training is available in the Learning portal.",
    datePosted: "2024-01-20", expiryDate: "2024-03-31", visibilityScope: "Global",
    views: 143, likes: 5, acknowledgments: 67, comments: [], likedByMe: false, acknowledgedByMe: false, requiresAcknowledgment: true,
  },
  {
    id: "ann-6", title: "New Mumbai Office Opening — March 2024", category: "General", priority: "Medium",
    content: "We're thrilled to announce our new Mumbai office at BKC! The 15,000 sq ft space features open collaboration areas, focus rooms, a gym, and a cafeteria.\n\nMumbai-based employees will start transitioning from February 15. San Francisco and New York offices remain unchanged.",
    datePosted: "2024-01-18", visibilityScope: "Location", targetAudience: "Mumbai",
    views: 89, likes: 34, acknowledgments: 0, comments: [
      { id: "acmt-6", author: "Arjun Mehta", text: "The BKC location is perfect! Easy commute for most of us.", timestamp: "2024-01-18T12:00:00" },
    ], likedByMe: false, acknowledgedByMe: false,
  },
  {
    id: "ann-7", title: "Engineering All-Hands — February 12", category: "Event", priority: "Low",
    content: "Join the monthly Engineering All-Hands on February 12 at 2 PM PST / 3:30 AM IST.\n\n**Agenda:**\n- Q1 roadmap review\n- Architecture decision records\n- Team demos\n- Open Q&A\n\nZoom link will be shared on Slack 15 minutes before.",
    datePosted: "2024-01-15", visibilityScope: "Department", targetAudience: "Engineering",
    views: 45, likes: 8, acknowledgments: 0, comments: [], likedByMe: false, acknowledgedByMe: false,
  },
  {
    id: "ann-8", title: "Salary Revision Cycle — Effective April 1", category: "HR Update", priority: "Medium",
    content: "The annual salary revision cycle for FY 2024-25 has been initiated. Managers will receive revision guidelines by February 20. Employee conversations are expected to complete by March 15.\n\nRevised salaries will reflect in the April payroll.",
    datePosted: "2024-01-10", visibilityScope: "Global",
    views: 201, likes: 56, acknowledgments: 0, comments: [
      { id: "acmt-7", author: "James Thompson", text: "Looking forward to the transparency in this cycle!", timestamp: "2024-01-10T16:00:00" },
    ], likedByMe: false, acknowledgedByMe: false,
  },
  {
    id: "ann-9", title: "🎂 January Birthday Celebrations", category: "Celebration", priority: "Low",
    content: "Happy Birthday to our January babies! 🎉\n\n- **Jan 5**: Ravi Patel\n- **Jan 12**: Lisa Zhang\n- **Jan 20**: Tom Harris\n- **Jan 28**: Ananya Gupta\n\nCelebration cake in the cafeteria at 4 PM on January 31!",
    datePosted: "2024-01-05", visibilityScope: "Global",
    views: 78, likes: 32, acknowledgments: 0, comments: [], likedByMe: false, acknowledgedByMe: false,
  },
];
