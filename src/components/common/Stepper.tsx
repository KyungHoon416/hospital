import React from 'react';
import { Check } from 'lucide-react';

export interface StepItem {
  id?: number;
  label?: string;
  title?: string;
  description?: string;
}

export type Step = string | StepItem;

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepClick }) => {
  const currentLabel = (() => {
    const step = steps[currentStep - 1];
    if (!step) return '';
    return typeof step === 'string' ? step : step.label || step.title || `Step ${currentStep}`;
  })();

  return (
    <div className="w-full py-4">
      {/* Small screens can't fit seven labels side by side — name only the current step */}
      <div className="sm:hidden mb-3 flex items-baseline justify-between">
        <span className="text-sm font-bold text-primary-700">{currentLabel}</span>
        <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
          {currentStep} / {steps.length}
        </span>
      </div>

      <div className="flex items-start justify-between relative">
        {/* Connecting Background Line — pinned to the circle row, not the label block */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />

        {/* Progress Line */}
        <div
          className="absolute top-4 left-0 h-0.5 bg-primary-500 -translate-y-1/2 z-0 transition-all duration-300"
          style={{
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
          }}
        />

        {steps.map((step, idx) => {
          const stepNumber = idx + 1;
          const label = typeof step === 'string' ? step : step.label || step.title || `Step ${stepNumber}`;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <div
              key={idx}
              className="relative z-10 flex flex-col items-center group cursor-pointer"
              onClick={() => onStepClick && onStepClick(stepNumber)}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                  isCompleted
                    ? 'bg-primary-500 text-white shadow-xs'
                    : isCurrent
                    ? 'bg-white border-2 border-primary-500 text-primary-600 shadow-md ring-4 ring-primary-100'
                    : 'bg-white border border-slate-300 text-slate-400 group-hover:border-slate-400'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : stepNumber}
              </div>

              <span
                className={`hidden sm:block mt-2 text-[11px] font-semibold text-center whitespace-nowrap transition-colors ${
                  isCurrent
                    ? 'text-primary-700 font-bold'
                    : isCompleted
                    ? 'text-slate-800'
                    : 'text-slate-400'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
