# Interview Tracker

An interview prep and tracking app built for job seekers targeting Data Science, Quantitative Trading, Machine Learning, and Software Engineering roles.

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 4**
- **localStorage** for client-side data persistence
- **Playwright** for end-to-end testing
- **Vercel** for deployment

## Pages

| Route | Description |
|-------|-------------|
| `/` | Interview Tracker — add, view, filter, and manage job applications |
| `/interviews/[id]` | Interview detail — full view with edit, delete, stage timeline |
| `/prep/data-science` | Data Science interview prep guide |
| `/prep/quant` | Quantitative Trading interview prep guide |
| `/prep/ml` | Machine Learning interview prep guide |
| `/prep/swe` | Software Engineering interview prep guide |

## Data Model

```typescript
interface Interview {
  id: string;              // UUID
  jobTitle: string;        // required
  company: string;         // required
  jobType: JobType;        // 'Data Science' | 'Quant' | 'ML' | 'SWE'
  stage: InterviewStage;   // Applied | OA/Screen | Phone | Technical/Math | Case Study | Superday | Offer | Rejected
  dateApplied: string;     // ISO date
  notes: string;
  salaryRange: string;
  location: string;
  jobUrl: string;
  contactPerson: string;
  nextInterviewDate: string;
  priorityLevel: PriorityLevel; // High | Medium | Low
  hasReferral: boolean;
  referralPerson: string;
  createdAt: string;
  updatedAt: string;
}
```

## Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Running Tests

```bash
npx playwright install
npx playwright test
```

## Project Structure

- `src/app/` — Pages and layouts (App Router)
- `src/components/` — Reusable UI components
- `src/hooks/` — Custom React hooks (useInterviews)
- `src/lib/` — Types, constants, prep content data
- `tests/` — Playwright e2e tests
