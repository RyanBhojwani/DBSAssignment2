export type JobType = 'Data Science' | 'Quant' | 'ML' | 'SWE';

export type InterviewStage =
  | 'Applied'
  | 'OA/Screen'
  | 'Phone'
  | 'Technical/Math'
  | 'Case Study'
  | 'Superday'
  | 'Offer'
  | 'Rejected';

export type PriorityLevel = 'High' | 'Medium' | 'Low';

export interface Interview {
  id: string;
  jobTitle: string;
  company: string;
  jobType: JobType;
  stage: InterviewStage;
  dateApplied: string;
  notes: string;
  salaryRange: string;
  location: string;
  jobUrl: string;
  contactPerson: string;
  nextInterviewDate: string;
  priorityLevel: PriorityLevel;
  hasReferral: boolean;
  referralPerson: string;
  createdAt: string;
  updatedAt: string;
}
