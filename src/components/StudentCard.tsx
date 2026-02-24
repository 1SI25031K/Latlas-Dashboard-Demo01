import { Monitor, AlertTriangle } from 'lucide-react';
import type { Student } from '../types';
import { StatusBadge } from './StatusBadge';

interface StudentCardProps {
  student: Student;
  recordingSeconds?: number; // リアルタイムで増える秒数
  isViolation?: boolean;
  isStagnant?: boolean;
  onRequestMirror?: (studentId: string, name: string) => void;
}

export function StudentCard({
  student,
  recordingSeconds,
  isViolation = false,
  isStagnant = false,
  onRequestMirror,
}: StudentCardProps) {
  const sec = student.status === 'recording' ? (recordingSeconds ?? student.recordingSeconds ?? 0) : 0;

  return (
    <div
      className={`rounded-2xl border bg-white/5 backdrop-blur-xl p-4 transition-all ${
        isViolation ? 'animate-flash-red border-red-500/50' : 'border-white/20'
      } ${isStagnant ? 'ring-2 ring-amber-400/50' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-white/95">{student.name}</span>
            <span className="text-xs text-white/50">{student.studentId}</span>
            {isStagnant && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 text-xs">
                <AlertTriangle className="w-3 h-3" />
                停滞
              </span>
            )}
          </div>
          <div className="mt-2">
            <StatusBadge status={student.status} recordingSeconds={sec} />
          </div>
          <div className="mt-3 flex gap-4 text-xs">
            <div>
              <span className="text-white/50">貢献度</span>
              <span className="ml-1 text-white/90">{student.contributionScore ?? '—'}%</span>
            </div>
            <div>
              <span className="text-white/50">AIリテラシー</span>
              <span className="ml-1 text-white/90">{student.aiLiteracyScore ?? '—'}%</span>
            </div>
          </div>
        </div>
        {onRequestMirror && student.status !== 'offline' && (
          <button
            type="button"
            onClick={() => onRequestMirror(student.id, student.name)}
            className="shrink-0 p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white/80 hover:text-white transition-colors"
            title="ミラーリングをシミュレート"
          >
            <Monitor className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
