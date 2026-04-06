'use client';

import { InterviewStage } from '@/lib/types';
import { STAGES, STAGE_COLORS, STAGE_ORDER } from '@/lib/constants';

interface StageTimelineProps {
  currentStage: InterviewStage;
}

export default function StageTimeline({ currentStage }: StageTimelineProps) {
  const currentOrder = STAGE_ORDER[currentStage];
  const isRejected = currentStage === 'Rejected';

  // Show the main pipeline (without Rejected) plus Rejected if that's the current stage
  const mainStages = STAGES.filter((s) => s !== 'Rejected');

  return (
    <div>
      {/* Desktop: horizontal */}
      <div className="hidden md:flex items-center gap-1">
        {mainStages.map((stage, i) => {
          const order = STAGE_ORDER[stage];
          const isCompleted = !isRejected && order <= currentOrder;
          const isCurrent = stage === currentStage;

          return (
            <div key={stage} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    isCurrent
                      ? `${STAGE_COLORS[stage]} text-white ring-2 ring-offset-2 ring-blue-400`
                      : isCompleted
                      ? `${STAGE_COLORS[stage]} text-white`
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? '✓' : order + 1}
                </div>
                <span className={`text-xs mt-1 ${isCurrent ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
                  {stage}
                </span>
              </div>
              {i < mainStages.length - 1 && (
                <div className={`w-8 h-0.5 mx-1 ${order < currentOrder && !isRejected ? 'bg-blue-400' : 'bg-slate-200'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile: vertical */}
      <div className="md:hidden space-y-2">
        {mainStages.map((stage) => {
          const order = STAGE_ORDER[stage];
          const isCompleted = !isRejected && order <= currentOrder;
          const isCurrent = stage === currentStage;

          return (
            <div key={stage} className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isCurrent
                    ? `${STAGE_COLORS[stage]} text-white ring-2 ring-offset-1 ring-blue-400`
                    : isCompleted
                    ? `${STAGE_COLORS[stage]} text-white`
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {isCompleted ? '✓' : order + 1}
              </div>
              <span className={`text-sm ${isCurrent ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
                {stage}
              </span>
            </div>
          );
        })}
      </div>

      {/* Rejected indicator */}
      {isRejected && (
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
          <span className="w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs">✕</span>
          Rejected
        </div>
      )}
    </div>
  );
}
