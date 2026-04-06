'use client';

import { useState } from 'react';
import { useInterviews } from '@/hooks/useInterviews';
import InterviewForm from '@/components/InterviewForm';
import InterviewTable from '@/components/InterviewTable';
import { STAGE_COLORS } from '@/lib/constants';
import { InterviewStage } from '@/lib/types';

export default function Home() {
  const { interviews, isLoaded, addInterview } = useInterviews();
  const [formOpen, setFormOpen] = useState(false);

  if (!isLoaded) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-slate-200 rounded w-48" />
        <div className="h-64 bg-slate-200 rounded" />
      </div>
    );
  }

  // Stats
  const stageCounts: Partial<Record<InterviewStage, number>> = {};
  interviews.forEach((i) => {
    stageCounts[i.stage] = (stageCounts[i.stage] || 0) + 1;
  });

  const upcoming = interviews
    .filter((i) => i.nextInterviewDate && i.nextInterviewDate >= new Date().toISOString().split('T')[0])
    .sort((a, b) => a.nextInterviewDate.localeCompare(b.nextInterviewDate))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Interview Tracker</h1>
        <span className="text-sm text-slate-500">{interviews.length} application{interviews.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Stats bar */}
      {interviews.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(stageCounts).map(([stage, count]) => (
            <span
              key={stage}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-white ${STAGE_COLORS[stage as InterviewStage]}`}
            >
              {stage}: {count}
            </span>
          ))}
        </div>
      )}

      {/* Upcoming interviews */}
      {upcoming.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h2 className="text-sm font-semibold text-blue-800 mb-2">Upcoming Interviews</h2>
          <div className="space-y-1">
            {upcoming.map((i) => (
              <p key={i.id} className="text-sm text-blue-700">
                <span className="font-medium">{i.nextInterviewDate}</span> — {i.company} ({i.jobTitle})
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Add Interview form */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
        <button
          onClick={() => setFormOpen(!formOpen)}
          className="w-full px-6 py-4 flex items-center justify-between text-left"
        >
          <span className="font-semibold text-slate-900">Add New Interview</span>
          <svg
            className={`w-5 h-5 text-slate-500 transition-transform ${formOpen ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {formOpen && (
          <div className="px-6 pb-6">
            <InterviewForm
              onSubmit={(data) => {
                addInterview(data);
                setFormOpen(false);
              }}
            />
          </div>
        )}
      </div>

      {/* Interview table */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <InterviewTable interviews={interviews} />
      </div>
    </div>
  );
}
