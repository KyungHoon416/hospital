import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  /** `card` draws its own surface; `bare` sits inside an existing panel */
  variant?: 'card' | 'bare';
}

/** Consistent "nothing here yet" block so empty lists never render as blank space. */
export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  variant = 'card',
}) => {
  return (
    <div
      className={`py-14 px-6 text-center ${
        variant === 'card' ? 'bg-white rounded-3xl border border-slate-200 shadow-card' : ''
      }`}
    >
      <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
        {icon || <Inbox className="w-6 h-6" />}
      </div>
      <p className="text-sm font-bold text-slate-700">{title}</p>
      {description && (
        <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
};
