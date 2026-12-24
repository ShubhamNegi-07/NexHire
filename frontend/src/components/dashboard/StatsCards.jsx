import { Users, History } from "lucide-react";

export default function StatsCards({ activeSessionsCount, recentSessionsCount }) {
  return (
    <dl className="studio-stats grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <div><dt><Users size={18} /> Active sessions</dt><dd>{activeSessionsCount}</dd></div>
      <div><dt><History size={18} /> Recently completed</dt><dd>{recentSessionsCount}</dd></div>
    </dl>
  );
}
