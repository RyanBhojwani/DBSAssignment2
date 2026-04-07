'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Interview, InterviewStage, JobType, PriorityLevel } from '@/lib/types';
import { STAGES, JOB_TYPES, PRIORITY_LEVELS, STAGE_COLORS, PRIORITY_COLORS, STAGE_ORDER } from '@/lib/constants';

interface InterviewTableProps {
  interviews: Interview[];
}

type SortKey = 'dateApplied' | 'company' | 'stage' | 'nextInterviewDate';

export default function InterviewTable({ interviews }: InterviewTableProps) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<InterviewStage | ''>('');
  const [jobTypeFilter, setJobTypeFilter] = useState<JobType | ''>('');
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | ''>('');
  const [sortKey, setSortKey] = useState<SortKey>('dateApplied');
  const [sortAsc, setSortAsc] = useState(false);
  const [showRejected, setShowRejected] = useState(true);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const filtered = interviews
    .filter((i) => {
      if (search) {
        const q = search.toLowerCase();
        if (!i.jobTitle.toLowerCase().includes(q) && !i.company.toLowerCase().includes(q)) return false;
      }
      if (!showRejected && i.stage === 'Rejected') return false;
      if (stageFilter && i.stage !== stageFilter) return false;
      if (jobTypeFilter && i.jobType !== jobTypeFilter) return false;
      if (priorityFilter && i.priorityLevel !== priorityFilter) return false;
      return true;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'dateApplied') {
        cmp = a.dateApplied.localeCompare(b.dateApplied);
      } else if (sortKey === 'company') {
        cmp = a.company.localeCompare(b.company);
      } else if (sortKey === 'stage') {
        cmp = STAGE_ORDER[a.stage] - STAGE_ORDER[b.stage];
      } else if (sortKey === 'nextInterviewDate') {
        cmp = (a.nextInterviewDate || '').localeCompare(b.nextInterviewDate || '');
      }
      return sortAsc ? cmp : -cmp;
    });

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <span className="text-slate-400 ml-1">{'\u2195'}</span>;
    return <span className="ml-1">{sortAsc ? '\u25B2' : '\u25BC'}</span>;
  };

  if (interviews.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <p className="text-lg font-medium">No applications tracked yet</p>
        <p className="text-sm mt-1">Add your first one using the form above!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search company or title..."
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as InterviewStage | '')}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Stages</option>
          {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={jobTypeFilter}
          onChange={(e) => setJobTypeFilter(e.target.value as JobType | '')}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Types</option>
          {JOB_TYPES.map((jt) => <option key={jt.slug} value={jt.name}>{jt.name}</option>)}
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value as PriorityLevel | '')}
          className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Priorities</option>
          {PRIORITY_LEVELS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <button
          onClick={() => setShowRejected(!showRejected)}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            showRejected
              ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              : 'bg-red-100 text-red-700 hover:bg-red-200'
          }`}
        >
          {showRejected ? 'Show Rejected' : 'Rejected Hidden'}
        </button>
      </div>

      {/* Results count */}
      <p className="text-xs text-slate-500 mb-2">{filtered.length} of {interviews.length} applications</p>

      {/* Table (desktop) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-600">
              <th className="py-3 pr-4 font-medium cursor-pointer" onClick={() => handleSort('company')}>
                Company <SortIcon column="company" />
              </th>
              <th className="py-3 pr-4 font-medium">Title</th>
              <th className="py-3 pr-4 font-medium">Type</th>
              <th className="py-3 pr-4 font-medium cursor-pointer" onClick={() => handleSort('stage')}>
                Stage <SortIcon column="stage" />
              </th>
              <th className="py-3 pr-4 font-medium">Priority</th>
              <th className="py-3 pr-4 font-medium cursor-pointer" onClick={() => handleSort('dateApplied')}>
                Date Applied <SortIcon column="dateApplied" />
              </th>
              <th className="py-3 font-medium cursor-pointer" onClick={() => handleSort('nextInterviewDate')}>
                Next Interview Date <SortIcon column="nextInterviewDate" />
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((interview) => (
              <tr
                key={interview.id}
                onClick={() => router.push(`/interviews/${interview.id}`)}
                className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <td className="py-3 pr-4 font-medium text-slate-900">{interview.company}</td>
                <td className="py-3 pr-4 text-slate-700">{interview.jobTitle}</td>
                <td className="py-3 pr-4 text-slate-600">{interview.jobType}</td>
                <td className="py-3 pr-4">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium text-white ${STAGE_COLORS[interview.stage]}`}>
                    {interview.stage}
                  </span>
                </td>
                <td className={`py-3 pr-4 font-medium ${PRIORITY_COLORS[interview.priorityLevel]}`}>
                  {interview.priorityLevel}
                </td>
                <td className="py-3 pr-4 text-slate-600">{interview.dateApplied}</td>
                <td className="py-3 text-slate-600">{interview.nextInterviewDate || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card view (mobile) */}
      <div className="md:hidden space-y-3">
        {filtered.map((interview) => (
          <div
            key={interview.id}
            onClick={() => router.push(`/interviews/${interview.id}`)}
            className="bg-white border border-slate-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium text-slate-900">{interview.company}</p>
                <p className="text-sm text-slate-600">{interview.jobTitle}</p>
              </div>
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium text-white ${STAGE_COLORS[interview.stage]}`}>
                {interview.stage}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
              <span>{interview.jobType}</span>
              <span className={`font-medium ${PRIORITY_COLORS[interview.priorityLevel]}`}>{interview.priorityLevel}</span>
              <span>{interview.dateApplied}</span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && interviews.length > 0 && (
        <p className="text-center py-8 text-slate-500 text-sm">No applications match your filters.</p>
      )}
    </div>
  );
}
