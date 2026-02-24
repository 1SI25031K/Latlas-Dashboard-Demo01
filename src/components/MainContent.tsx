import { Users } from 'lucide-react';
import type { Student } from '../types';
import { StudentCard } from './StudentCard';
import { ExamModeBar } from './ExamModeBar';
import type { ExamPhase } from '../types';

interface MainContentProps {
  students: Student[];
  examPhase: ExamPhase;
  examRemainingSeconds: number;
  violationStudentIds: Set<string>;
  displayRecordingSeconds: number;
  onStartExam: () => void;
  onTriggerViolation: (studentId: string) => void;
  onRequestMirror: (studentId: string, name: string) => void;
  isStagnant: (lastActivityAt: number | undefined) => boolean;
}

export function MainContent({
  students,
  examPhase,
  examRemainingSeconds,
  violationStudentIds,
  displayRecordingSeconds,
  onStartExam,
  onTriggerViolation,
  onRequestMirror,
  isStagnant,
}: MainContentProps) {
  return (
    <main className="flex-1 flex flex-col min-w-0 overflow-auto p-6">
      <ExamModeBar
        examPhase={examPhase}
        examRemainingSeconds={examRemainingSeconds}
        onStartExam={onStartExam}
        onTriggerViolation={onTriggerViolation}
        firstStudentId={students[0]?.id}
      />
      <div className="mt-6">
        <div className="flex items-center gap-2 text-white/80 mb-4">
          <Users className="w-5 h-5" />
          <h2 className="font-semibold text-lg">参加学生</h2>
        </div>
        {students.length === 0 ? (
          <div className="rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl p-8 text-center text-white/50">
            このクラスに学生はいません
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                recordingSeconds={displayRecordingSeconds}
                isViolation={violationStudentIds.has(student.id)}
                isStagnant={isStagnant(student.lastActivityAt)}
                onRequestMirror={onRequestMirror}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
