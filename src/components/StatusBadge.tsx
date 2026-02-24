import type { StudentStatus } from '../types';
import { MicOff, WifiOff } from 'lucide-react';

interface StatusBadgeProps {
  status: StudentStatus;
  recordingSeconds?: number;
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function StatusBadge({ status, recordingSeconds = 0 }: StatusBadgeProps) {
  if (status === 'recording') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        記録中 ({formatTime(recordingSeconds)})
      </span>
    );
  }
  if (status === 'stopped') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-medium">
        <MicOff className="w-3 h-3" />
        停止中
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-white/50 border border-white/20 text-xs font-medium">
      <WifiOff className="w-3 h-3" />
      オフライン
    </span>
  );
}
