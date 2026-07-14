import React from "react";

export function PageHeader({ overline, title, description, actions }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
      <div>
        {overline && (
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">
            {overline}
          </div>
        )}
        <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tighter leading-[0.95]">
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground mt-3 max-w-2xl text-sm md:text-base">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="border border-dashed border-border rounded-lg p-12 text-center">
      {Icon && <Icon size={40} className="mx-auto text-muted-foreground mb-3" />}
      <h3 className="font-display font-bold text-lg">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1 mb-4">{message}</p>
      {action}
    </div>
  );
}

export function StatBadge({ color = "muted", children }) {
  const colors = {
    muted: "bg-muted text-muted-foreground border-border",
    success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25",
    danger: "bg-primary/10 text-primary border-primary/25",
    info: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25",
    violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-wider ${colors[color]}`}>
      {children}
    </span>
  );
}

export const statusColor = (s) => {
  const map = {
    open: "info", "in-progress": "warning", submitted: "violet",
    reopened: "danger", closed: "success",
    active: "success", "on-hold": "warning", "at-risk": "danger", completed: "success",
    planning: "info", review: "violet", archived: "muted",
    upcoming: "info", overdue: "danger",
    pending: "warning", approved: "success", rejected: "danger",
    excellent: "success", good: "info", critical: "danger",
    low: "muted", medium: "info", high: "warning", critical_p: "danger",
  };
  return map[s] || "muted";
};
