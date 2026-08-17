import React from 'react';

export interface TabItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  /** Optional numeric badge, e.g. a pending-review count */
  count?: number;
  countTone?: 'primary' | 'amber' | 'blue' | 'slate';
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (key: string) => void;
  /** `card` sits on a panel edge, `plain` sits directly on the page background */
  variant?: 'card' | 'plain';
  className?: string;
}

const countTones = {
  primary: 'bg-primary-100 text-primary-800',
  amber: 'bg-amber-100 text-amber-800',
  blue: 'bg-blue-100 text-blue-800',
  slate: 'bg-slate-200 text-slate-700',
};

/**
 * Shared tab bar. Scrolls horizontally rather than wrapping, so a long tab set
 * stays on one line on phones instead of stacking into a multi-row block.
 */
export const Tabs: React.FC<TabsProps> = ({
  items,
  value,
  onChange,
  variant = 'card',
  className = '',
}) => {
  return (
    <div
      role="tablist"
      className={`flex items-stretch gap-1 border-b border-slate-200 overflow-x-auto no-scrollbar ${
        variant === 'card' ? 'bg-slate-50/50 px-2' : ''
      } ${className}`}
    >
      {items.map((tab) => {
        const isActive = value === tab.key;
        return (
          <button
            key={tab.key}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.key)}
            className={`flex items-center gap-2 px-3 sm:px-4 py-3.5 text-xs font-bold whitespace-nowrap border-b-2 -mb-px transition-colors ${
              isActive
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab.icon && (
              <span className={isActive ? 'text-primary-500' : 'text-slate-400'}>{tab.icon}</span>
            )}
            {tab.label}
            {typeof tab.count === 'number' && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                  countTones[tab.countTone || 'primary']
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
