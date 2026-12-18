export const STUDENT_STATUSES = [
  "waitlisted",
  "invited",
  "enrolled",
  "archived",
] as const;

export type StudentStatus = (typeof STUDENT_STATUSES)[number];

export type StudentRecord = {
  id: number;
  position: number;
  name: string;
  email: string;
  stage: string;
  track: string;
  college: string;
  status: StudentStatus;
  referralCode: string;
  referredBy: string | null;
  referralCount: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type StudentCounts = {
  total: number;
  waitlisted: number;
  invited: number;
  enrolled: number;
  archived: number;
};
