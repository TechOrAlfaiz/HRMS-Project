export type RecognitionCategory = "Excellence" | "Team Player" | "Innovation" | "Leadership" | "Customer Focus";
export type Visibility = "Public" | "Private";

export type RecognitionComment = {
  id: string;
  author: string;
  text: string;
  timestamp: string;
};

export type Recognition = {
  id: string;
  senderName: string;
  senderAvatar: string;
  recipientName: string;
  recipientAvatar: string;
  category: RecognitionCategory;
  message: string;
  timestamp: string;
  visibility: Visibility;
  likes: number;
  likedByMe: boolean;
  comments: RecognitionComment[];
};

export const recognitions: Recognition[] = [
  { id: "rec-1", senderName: "Michael Chen", senderAvatar: "linear-gradient(135deg, #3B82F6, #60A5FA)", recipientName: "Sarah Johnson", recipientAvatar: "linear-gradient(135deg, #0D9488, #14B8A6)", category: "Excellence", message: "Incredible work on the CI/CD pipeline migration! You reduced deployment time by 80% and the team is now deploying with confidence. This is a game-changer for our velocity. 🚀", timestamp: "2024-02-08T14:30:00", visibility: "Public", likes: 12, likedByMe: false, comments: [{ id: "cmt-1", author: "Emily Watson", text: "Well deserved! The new pipeline is amazing.", timestamp: "2024-02-08T15:00:00" }, { id: "cmt-2", author: "Ravi Patel", text: "Agreed! It's made our releases so much smoother.", timestamp: "2024-02-08T16:20:00" }] },
  { id: "rec-2", senderName: "Sarah Johnson", senderAvatar: "linear-gradient(135deg, #0D9488, #14B8A6)", recipientName: "Ravi Patel", recipientAvatar: "linear-gradient(135deg, #10B981, #34D399)", category: "Team Player", message: "Thanks for jumping in and helping debug the production issue at midnight. Your quick action prevented any customer impact. True team player! 🌟", timestamp: "2024-02-07T09:15:00", visibility: "Public", likes: 8, likedByMe: true, comments: [{ id: "cmt-3", author: "Michael Chen", text: "Great teamwork, Ravi!", timestamp: "2024-02-07T10:00:00" }] },
  { id: "rec-3", senderName: "Priya Sharma", senderAvatar: "linear-gradient(135deg, #F97316, #FB923C)", recipientName: "Emily Watson", recipientAvatar: "linear-gradient(135deg, #EC4899, #F472B6)", category: "Innovation", message: "The new buddy program you designed has already improved new hire satisfaction scores by 25%. Your creative approach to onboarding is inspiring! 💡", timestamp: "2024-02-06T11:00:00", visibility: "Public", likes: 15, likedByMe: false, comments: [] },
  { id: "rec-4", senderName: "David Williams", senderAvatar: "linear-gradient(135deg, #8B5CF6, #A78BFA)", recipientName: "Arjun Mehta", recipientAvatar: "linear-gradient(135deg, #F59E0B, #FBBF24)", category: "Excellence", message: "Outstanding work completing the security audit remediation ahead of schedule. All 15 critical findings addressed with zero regression. This keeps our platform secure for all customers. 🛡️", timestamp: "2024-02-05T16:45:00", visibility: "Public", likes: 18, likedByMe: false, comments: [{ id: "cmt-4", author: "Priya Sharma", text: "This is critical work. Thank you, Arjun!", timestamp: "2024-02-05T17:30:00" }] },
  { id: "rec-5", senderName: "Emily Watson", senderAvatar: "linear-gradient(135deg, #EC4899, #F472B6)", recipientName: "Sarah Johnson", recipientAvatar: "linear-gradient(135deg, #0D9488, #14B8A6)", category: "Team Player", message: "Thank you for the detailed code review feedback on my first React project. Your patience and thoroughness helped me grow so much as a developer. 🙏", timestamp: "2024-02-04T10:30:00", visibility: "Public", likes: 6, likedByMe: false, comments: [] },
  { id: "rec-6", senderName: "Michael Chen", senderAvatar: "linear-gradient(135deg, #3B82F6, #60A5FA)", recipientName: "Lisa Zhang", recipientAvatar: "linear-gradient(135deg, #EF4444, #F87171)", category: "Leadership", message: "Your product roadmap presentation to the board was exceptional. The clarity of vision and data-driven approach convinced stakeholders to approve the Q2 budget increase. 📈", timestamp: "2024-02-03T14:00:00", visibility: "Public", likes: 22, likedByMe: false, comments: [{ id: "cmt-5", author: "David Williams", text: "One of the best presentations I've seen!", timestamp: "2024-02-03T15:00:00" }] },
  { id: "rec-7", senderName: "Ravi Patel", senderAvatar: "linear-gradient(135deg, #10B981, #34D399)", recipientName: "Ananya Gupta", recipientAvatar: "linear-gradient(135deg, #14B8A6, #2DD4BF)", category: "Excellence", message: "The automated test suite you built caught 3 critical bugs before they reached production this week alone. Your attention to quality is keeping our product rock-solid! ✅", timestamp: "2024-02-02T11:20:00", visibility: "Public", likes: 10, likedByMe: false, comments: [] },
  { id: "rec-8", senderName: "Sarah Johnson", senderAvatar: "linear-gradient(135deg, #0D9488, #14B8A6)", recipientName: "Michael Chen", recipientAvatar: "linear-gradient(135deg, #3B82F6, #60A5FA)", category: "Leadership", message: "Thank you for the mentorship over the past quarter. Your guidance on technical leadership has been invaluable. I feel much more confident leading architectural discussions now. 🎯", timestamp: "2024-02-01T09:00:00", visibility: "Private", likes: 3, likedByMe: false, comments: [] },
  { id: "rec-9", senderName: "Arjun Mehta", senderAvatar: "linear-gradient(135deg, #F59E0B, #FBBF24)", recipientName: "Sarah Johnson", recipientAvatar: "linear-gradient(135deg, #0D9488, #14B8A6)", category: "Customer Focus", message: "Your quick fix for the customer-reported dashboard loading issue turned a frustrated customer into a promoter. They sent a thank you email to our CEO! 🌟", timestamp: "2024-01-30T15:30:00", visibility: "Public", likes: 14, likedByMe: false, comments: [{ id: "cmt-6", author: "Michael Chen", text: "This is what customer obsession looks like!", timestamp: "2024-01-30T16:00:00" }] },
  { id: "rec-10", senderName: "Priya Sharma", senderAvatar: "linear-gradient(135deg, #F97316, #FB923C)", recipientName: "James Thompson", recipientAvatar: "linear-gradient(135deg, #6366F1, #818CF8)", category: "Innovation", message: "The new sales enablement toolkit you created has been adopted by all regional teams. Early data shows a 15% improvement in deal closure rates! 🏆", timestamp: "2024-01-28T13:45:00", visibility: "Public", likes: 20, likedByMe: false, comments: [] },
  { id: "rec-11", senderName: "Tom Harris", senderAvatar: "linear-gradient(135deg, #F97316, #FBBF24)", recipientName: "Priya Sharma", recipientAvatar: "linear-gradient(135deg, #F97316, #FB923C)", category: "Customer Focus", message: "Thank you for organizing the wellness week! The mental health workshop was especially impactful. You truly care about employee wellbeing. 💚", timestamp: "2024-01-25T10:00:00", visibility: "Public", likes: 25, likedByMe: false, comments: [{ id: "cmt-7", author: "Sarah Johnson", text: "It was such a refreshing week. Thank you Priya!", timestamp: "2024-01-25T11:00:00" }, { id: "cmt-8", author: "Emily Watson", text: "The yoga session was my favorite! 🧘‍♀️", timestamp: "2024-01-25T11:30:00" }] },
];
