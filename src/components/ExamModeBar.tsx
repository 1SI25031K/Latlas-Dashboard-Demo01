import { ShieldAlert, AlertTriangle } from 'lucide-react';
import type { ExamPhase } from '../types';

interface ExamModeBarProps {
  examPhase: ExamPhase;
  examRemainingSeconds: number;
  onStartExam: () => void;
  onTriggerViolation?: (studentId: string) => void;
  firstStudentId?: string;
}

function formatExamTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamModeBar({
  examPhase,
  examRemainingSeconds,
  onStartExam,
  onTriggerViolation,
  firstStudentId,
}: ExamModeBarProps) {
  if (examPhase === 'idle') {
    return (
      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl">
        <div className="flex items-center gap-2 text-white/80">
          <ShieldAlert className="w-5 h-5" />
          <span>試験モード</span>
        </div>
        <button
          type="button"
          onClick={onStartExam}
          className="px-4 py-2 rounded-xl bg-amber-500/30 border border-amber-500/50 text-amber-300 font-medium hover:bg-amber-500/40 transition-colors"
        >
          試験モード開始
        </button>
      </div>
    );
  }

  if (examPhase === 'countdown') {
    return (
      <div className="flex items-center gap-4 p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 backdrop-blur-xl">
        <ShieldAlert className="w-5 h-5 text-amber-400" />
        <span className="text-amber-200">全学生に試験開始を送信中… 10秒後に開始</span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-red-500/30 bg-red-500/10 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-red-400" />
        <span className="text-red-200 font-medium">不正検知アラート待機中</span>
        <span className="text-white/80 tabular-nums">{formatExamTime(examRemainingSeconds)}</span>
      </div>
      {onTriggerViolation && firstStudentId && (
        <button
          type="button"
          onClick={() => onTriggerViolation(firstStudentId)}
          className="text-xs px-3 py-1.5 rounded-lg bg-red-500/30 text-red-300 hover:bg-red-500/50 transition-colors"
        >
          不正検知をシミュレート
        </button>
      )}
    </div>
  );
}
