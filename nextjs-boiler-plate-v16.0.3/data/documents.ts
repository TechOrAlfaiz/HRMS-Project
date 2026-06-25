export type Document = {
  id: string;
  name: string;
  category: "Identity" | "Employment" | "Work Authorization" | "Tax" | "Education" | "Other";
  type: string;
  fileSize: string;
  uploadDate: string | null;
  expiryDate?: string;
  status: "Missing" | "Uploaded" | "Verified" | "Rejected";
  rejectionReason?: string;
};

export const documents: Document[] = [
  { id: "doc-1", name: "Passport", category: "Identity", type: "PDF", fileSize: "2.3 MB", uploadDate: "2023-06-15", expiryDate: "2033-06-14", status: "Verified" },
  { id: "doc-2", name: "Aadhaar Card", category: "Identity", type: "PDF", fileSize: "1.1 MB", uploadDate: "2023-06-15", status: "Verified" },
  { id: "doc-3", name: "PAN Card", category: "Identity", type: "JPG", fileSize: "856 KB", uploadDate: "2023-06-16", status: "Verified" },
  { id: "doc-4", name: "Offer Letter", category: "Employment", type: "PDF", fileSize: "512 KB", uploadDate: "2022-03-01", status: "Verified" },
  { id: "doc-5", name: "Experience Certificate", category: "Employment", type: "PDF", fileSize: "340 KB", uploadDate: "2023-06-16", status: "Verified" },
  { id: "doc-6", name: "NDA Agreement", category: "Employment", type: "PDF", fileSize: "1.5 MB", uploadDate: "2022-03-15", status: "Verified" },
  { id: "doc-7", name: "Work Visa (H1B)", category: "Work Authorization", type: "PDF", fileSize: "3.2 MB", uploadDate: "2023-08-01", expiryDate: "2025-08-01", status: "Verified" },
  { id: "doc-8", name: "I-797 Approval Notice", category: "Work Authorization", type: "PDF", fileSize: "1.8 MB", uploadDate: "2023-08-01", status: "Uploaded" },
  { id: "doc-9", name: "Form 16 (2022-23)", category: "Tax", type: "PDF", fileSize: "780 KB", uploadDate: "2023-07-10", status: "Verified" },
  { id: "doc-10", name: "Investment Declaration", category: "Tax", type: "PDF", fileSize: "420 KB", uploadDate: "2024-01-15", status: "Uploaded" },
  { id: "doc-11", name: "B.Tech Degree Certificate", category: "Education", type: "PDF", fileSize: "2.1 MB", uploadDate: "2023-06-16", status: "Verified" },
  { id: "doc-12", name: "AWS Certification", category: "Education", type: "PDF", fileSize: "1.2 MB", uploadDate: "2023-11-20", expiryDate: "2026-11-20", status: "Verified" },
  { id: "doc-13", name: "Address Proof", category: "Other", type: "PDF", fileSize: "950 KB", uploadDate: "2024-01-05", status: "Rejected", rejectionReason: "Document is expired. Please upload a recent utility bill." },
  { id: "doc-14", name: "Medical Certificate", category: "Other", type: "PDF", fileSize: "", uploadDate: null, status: "Missing" },
  { id: "doc-15", name: "Bank Statement", category: "Other", type: "PDF", fileSize: "", uploadDate: null, status: "Missing" },
];
