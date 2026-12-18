export const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

const PRIORITY_STYLES = {
  low: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  medium: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  high: 'bg-rose-50 text-rose-700 ring-rose-600/20',
};

export function PriorityBadge({ priority }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
        PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium
      }`}
    >
      {PRIORITY_LABELS[priority] || priority}
    </span>
  );
}
