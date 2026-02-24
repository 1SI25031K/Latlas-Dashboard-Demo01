import { LayoutDashboard, Users } from 'lucide-react';
import type { ClassItem } from '../types';

interface SidebarProps {
  classes: ClassItem[];
  selectedClassId: string | null;
  onSelectClass: (id: string) => void;
  teacherName: string;
}

export function Sidebar({ classes, selectedClassId, onSelectClass, teacherName }: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 flex flex-col border-r border-white/20 bg-black/20 backdrop-blur-xl">
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center gap-2 text-white/90">
          <LayoutDashboard className="w-6 h-6" />
          <span className="font-semibold text-lg">Latlas Dashboard</span>
        </div>
        <p className="mt-2 text-sm text-white/60">{teacherName}</p>
      </div>
      <nav className="flex-1 p-3 overflow-auto">
        <p className="text-xs font-medium text-white/50 uppercase tracking-wider px-2 mb-2">
          クラス
        </p>
        {classes.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelectClass(c.id)}
            className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-left transition-all ${
              selectedClassId === c.id
                ? 'bg-white/15 text-white border border-white/20'
                : 'text-white/70 hover:bg-white/10 hover:text-white/90'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span className="truncate">{c.name}</span>
            {c.students.length > 0 && (
              <span className="ml-auto text-xs text-white/50">{c.students.length}</span>
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
}
