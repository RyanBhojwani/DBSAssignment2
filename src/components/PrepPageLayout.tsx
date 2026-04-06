import Link from 'next/link';
import { PrepContent } from '@/lib/prep-content';
import { JOB_TYPES } from '@/lib/constants';

interface PrepPageLayoutProps {
  content: PrepContent;
}

export default function PrepPageLayout({ content }: PrepPageLayoutProps) {
  const otherGuides = JOB_TYPES.filter((jt) => jt.slug !== content.slug);

  return (
    <div className="max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <Link href="/" className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Tracker
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">{content.title} Interview Prep</h1>
        <p className="mt-3 text-lg text-slate-600 leading-relaxed">{content.description}</p>
      </div>

      {/* Interview Pipeline */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Typical Interview Pipeline</h2>
        <div className="space-y-4">
          {content.pipeline.map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                {i + 1}
              </div>
              <div>
                <h3 className="font-medium text-slate-900">{step.stage}</h3>
                <p className="text-sm text-slate-600 mt-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Topics */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Key Topics to Study</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.topics.map((topic) => (
            <div key={topic.name}>
              <h3 className="font-medium text-slate-900 mb-2">{topic.name}</h3>
              <ul className="space-y-1">
                {topic.items.map((item, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-blue-500 mt-1 flex-shrink-0">&#8226;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Sample Questions */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Common Interview Questions</h2>
        <div className="space-y-3">
          {content.sampleQuestions.map((q, i) => (
            <div key={i} className="flex gap-3 text-sm">
              <span className="text-slate-400 font-mono flex-shrink-0">Q{i + 1}.</span>
              <p className="text-slate-700">{q}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Recommended Resources</h2>
        <div className="space-y-3">
          {content.resources.map((r, i) => (
            <div key={i} className="border-l-2 border-blue-400 pl-4">
              <h3 className="font-medium text-slate-900 text-sm">{r.name}</h3>
              <p className="text-sm text-slate-600">{r.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Other guides */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
        <h2 className="text-sm font-semibold text-slate-700 mb-3">Other Prep Guides</h2>
        <div className="flex flex-wrap gap-3">
          {otherGuides.map((jt) => (
            <Link
              key={jt.slug}
              href={`/prep/${jt.slug}`}
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-blue-50 hover:border-blue-300 transition-colors"
            >
              {jt.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
