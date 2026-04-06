'use client';

import { useState } from 'react';
import { Interview, JobType, InterviewStage, PriorityLevel } from '@/lib/types';
import { STAGES, JOB_TYPES, PRIORITY_LEVELS } from '@/lib/constants';

type FormData = Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>;

const emptyForm: FormData = {
  jobTitle: '',
  company: '',
  jobType: 'Data Science',
  stage: 'Applied',
  dateApplied: new Date().toISOString().split('T')[0],
  notes: '',
  salaryRange: '',
  location: '',
  jobUrl: '',
  contactPerson: '',
  nextInterviewDate: '',
  priorityLevel: 'Medium',
  hasReferral: false,
  referralPerson: '',
};

interface InterviewFormProps {
  onSubmit: (data: FormData) => void;
  initialData?: FormData;
  submitLabel?: string;
  onCancel?: () => void;
}

export default function InterviewForm({ onSubmit, initialData, submitLabel = 'Add Interview', onCancel }: InterviewFormProps) {
  const [form, setForm] = useState<FormData>(initialData ?? emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.jobTitle.trim()) newErrors.jobTitle = 'Job title is required';
    if (!form.company.trim()) newErrors.company = 'Company is required';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(form);
    if (!initialData) setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Job Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job Title *</label>
          <input
            type="text"
            value={form.jobTitle}
            onChange={(e) => set('jobTitle', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.jobTitle ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="e.g. Data Scientist"
          />
          {errors.jobTitle && <p className="text-red-500 text-xs mt-1">{errors.jobTitle}</p>}
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Company *</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => set('company', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.company ? 'border-red-500' : 'border-slate-300'
            }`}
            placeholder="e.g. Jane Street"
          />
          {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
        </div>

        {/* Job Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job Type</label>
          <select
            value={form.jobType}
            onChange={(e) => set('jobType', e.target.value as JobType)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {JOB_TYPES.map((jt) => (
              <option key={jt.slug} value={jt.name}>{jt.name}</option>
            ))}
          </select>
        </div>

        {/* Stage */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Stage</label>
          <select
            value={form.stage}
            onChange={(e) => set('stage', e.target.value as InterviewStage)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Date Applied */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Date Applied</label>
          <input
            type="date"
            value={form.dateApplied}
            onChange={(e) => set('dateApplied', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
          <select
            value={form.priorityLevel}
            onChange={(e) => set('priorityLevel', e.target.value as PriorityLevel)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {PRIORITY_LEVELS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        {/* Salary Range */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Salary Range</label>
          <input
            type="text"
            value={form.salaryRange}
            onChange={(e) => set('salaryRange', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. $120k-$150k"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => set('location', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. NYC or Remote"
          />
        </div>

        {/* Job URL */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job URL</label>
          <input
            type="url"
            value={form.jobUrl}
            onChange={(e) => set('jobUrl', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://..."
          />
        </div>

        {/* Contact Person */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person</label>
          <input
            type="text"
            value={form.contactPerson}
            onChange={(e) => set('contactPerson', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Recruiter name"
          />
        </div>

        {/* Next Interview Date */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Next Interview Date</label>
          <input
            type="date"
            value={form.nextInterviewDate}
            onChange={(e) => set('nextInterviewDate', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Referral */}
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={form.hasReferral}
              onChange={(e) => {
                set('hasReferral', e.target.checked);
                if (!e.target.checked) set('referralPerson', '');
              }}
              className="rounded border-slate-300"
            />
            Has Referral
          </label>
          {form.hasReferral && (
            <input
              type="text"
              value={form.referralPerson}
              onChange={(e) => set('referralPerson', e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Referral person"
            />
          )}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
        <textarea
          value={form.notes}
          onChange={(e) => set('notes', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Any additional notes..."
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 bg-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-300 transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
