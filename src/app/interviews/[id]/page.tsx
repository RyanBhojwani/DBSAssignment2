'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useInterviews } from '@/hooks/useInterviews';
import InterviewForm from '@/components/InterviewForm';
import StageTimeline from '@/components/StageTimeline';
import { STAGE_COLORS, JOB_TYPES, PRIORITY_COLORS } from '@/lib/constants';

export default function InterviewDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { interviews, isLoaded, getInterview, updateInterview, deleteInterview } = useInterviews();
  const [editing, setEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!isLoaded) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-slate-200 rounded w-48" />
        <div className="h-64 bg-slate-200 rounded" />
      </div>
    );
  }

  const interview = getInterview(id);

  if (!interview) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold text-slate-900">Interview Not Found</h1>
        <p className="text-slate-500 mt-2">This interview may have been deleted.</p>
        <Link href="/" className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
          Back to Tracker
        </Link>
      </div>
    );
  }

  const jobSlug = JOB_TYPES.find((jt) => jt.name === interview.jobType)?.slug;

  const handleDelete = () => {
    deleteInterview(interview.id);
    router.push('/');
  };

  if (editing) {
    const { id: _id, createdAt: _c, updatedAt: _u, ...formData } = interview;
    return (
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Edit Interview</h1>
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
          <InterviewForm
            initialData={formData}
            submitLabel="Update Interview"
            onSubmit={(data) => {
              updateInterview(interview.id, data);
              setEditing(false);
            }}
            onCancel={() => setEditing(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Back + actions */}
      <div className="flex items-center justify-between">
        <Link href="/" className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Tracker
        </Link>
        <div className="flex gap-2">
          <button
            onClick={() => setEditing(true)}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center justify-between">
          <p className="text-sm text-red-700">Are you sure you want to delete this interview?</p>
          <div className="flex gap-2">
            <button onClick={handleDelete} className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700">
              Yes, delete
            </button>
            <button onClick={() => setShowDeleteConfirm(false)} className="px-3 py-1 bg-slate-200 text-slate-700 text-sm rounded hover:bg-slate-300">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{interview.jobTitle}</h1>
            <p className="text-lg text-slate-600 mt-1">{interview.company}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${STAGE_COLORS[interview.stage]}`}>
            {interview.stage}
          </span>
        </div>

        {/* Prep guide link */}
        {jobSlug && (
          <Link
            href={`/prep/${jobSlug}`}
            className="inline-block mt-3 text-sm text-blue-600 hover:text-blue-800 underline"
          >
            View {interview.jobType} Prep Guide
          </Link>
        )}
      </div>

      {/* Stage Timeline */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Interview Progress</h2>
        <StageTimeline currentStage={interview.stage} />
      </div>

      {/* Details grid */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Details</h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Detail label="Job Type" value={interview.jobType} />
          <Detail label="Priority" value={interview.priorityLevel} className={PRIORITY_COLORS[interview.priorityLevel]} />
          <Detail label="Date Applied" value={interview.dateApplied} />
          <Detail label="Next Interview" value={interview.nextInterviewDate || '—'} />
          <Detail label="Location" value={interview.location || '—'} />
          <Detail label="Salary Range" value={interview.salaryRange || '—'} />
          <Detail label="Contact" value={interview.contactPerson || '—'} />
          <Detail label="Referral" value={interview.hasReferral ? `Yes — ${interview.referralPerson}` : 'No'} />
          {interview.jobUrl && (
            <div>
              <dt className="text-xs text-slate-500">Job URL</dt>
              <dd className="mt-1">
                <a href={interview.jobUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline break-all">
                  {interview.jobUrl}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Notes */}
      {interview.notes && (
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
          <h2 className="text-sm font-semibold text-slate-700 mb-2">Notes</h2>
          <p className="text-sm text-slate-600 whitespace-pre-wrap">{interview.notes}</p>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div>
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className={`mt-1 text-sm font-medium ${className || 'text-slate-900'}`}>{value}</dd>
    </div>
  );
}
