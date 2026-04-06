import { InterviewStage, JobType, PriorityLevel } from './types';

export const STAGES: InterviewStage[] = [
  'Applied',
  'OA/Screen',
  'Phone',
  'Technical/Math',
  'Case Study',
  'Superday',
  'Offer',
  'Rejected',
];

export const STAGE_COLORS: Record<InterviewStage, string> = {
  'Applied': 'bg-gray-500',
  'OA/Screen': 'bg-blue-500',
  'Phone': 'bg-indigo-500',
  'Technical/Math': 'bg-purple-600',
  'Case Study': 'bg-amber-500',
  'Superday': 'bg-orange-500',
  'Offer': 'bg-green-600',
  'Rejected': 'bg-red-600',
};

export const STAGE_ORDER: Record<InterviewStage, number> = {
  'Applied': 0,
  'OA/Screen': 1,
  'Phone': 2,
  'Technical/Math': 3,
  'Case Study': 4,
  'Superday': 5,
  'Offer': 6,
  'Rejected': 7,
};

export const JOB_TYPES: { name: JobType; slug: string }[] = [
  { name: 'Data Science', slug: 'data-science' },
  { name: 'Quant', slug: 'quant' },
  { name: 'ML', slug: 'ml' },
  { name: 'SWE', slug: 'swe' },
];

export const PRIORITY_LEVELS: PriorityLevel[] = ['High', 'Medium', 'Low'];

export const PRIORITY_COLORS: Record<PriorityLevel, string> = {
  'High': 'text-red-600',
  'Medium': 'text-yellow-600',
  'Low': 'text-green-600',
};
