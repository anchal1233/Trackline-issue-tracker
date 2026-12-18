import { CheckCircle2, CircleDot, Clock, ListTodo } from 'lucide-react';

export function StatsCards({ stats }) {
  const items = [
    {
      label: 'Total Issues',
      value: stats.total,
      icon: ListTodo,
      iconClass: 'text-slate-600 bg-slate-100',
    },
    {
      label: 'Open',
      value: stats.open,
      icon: CircleDot,
      iconClass: 'text-sky-600 bg-sky-50',
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: Clock,
      iconClass: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Done',
      value: stats.done,
      icon: CheckCircle2,
      iconClass: 'text-emerald-600 bg-emerald-50',
    },
  ];

  return (
    <section aria-label="Issue statistics" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
          >
            <div>
              <p className="text-xs font-medium text-slate-500 sm:text-sm">{item.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                {item.value}
              </p>
            </div>
            <div className={`rounded-lg p-2.5 ${item.iconClass}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
