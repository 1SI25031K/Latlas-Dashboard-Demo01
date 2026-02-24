import { useState, useCallback, useEffect } from 'react';
import type { ClassItem, ActivityLog, MirroringState, ExamPhase } from '../types';
import { MOCK_CLASSES, INITIAL_ACTIVITY_LOGS, ACTIVITY_TEMPLATES } from '../data/mock';

const STAGNATION_MS = 15 * 60 * 1000; // 15分
const ACTIVITY_INTERVAL_MS = 5000; // 5秒ごと
const EXAM_COUNTDOWN_SEC = 10 * 60; // 10:00
const MIRROR_COUNTDOWN_SEC = 3; // 3, 2, 1

export function useDashboardStore() {
  const [classes] = useState<ClassItem[]>(MOCK_CLASSES);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(MOCK_CLASSES[0]?.id ?? null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [mirroring, setMirroring] = useState<MirroringState>({
    requestingStudentId: null,
    requestingStudentName: null,
    approved: false,
    countdown: null,
    showingDesktop: false,
  });
  const [examPhase, setExamPhase] = useState<ExamPhase>('idle');
  const [examRemainingSeconds, setExamRemainingSeconds] = useState(EXAM_COUNTDOWN_SEC);
  const [violationStudentIds, setViolationStudentIds] = useState<Set<string>>(new Set());
  const [recordingTicker, setRecordingTicker] = useState(0); // 記録中の学生の経過秒数（表示用に1秒ごと加算）

  const selectedClass = classes.find((c) => c.id === selectedClassId) ?? null;
  const students = selectedClass?.students ?? [];

  // 記録中ステータスの学生の表示用タイマーを1秒ごとに更新
  const recordingStudent = students.find((s) => s.status === 'recording');
  useEffect(() => {
    if (!recordingStudent) return;
    const interval = setInterval(() => setRecordingTicker((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [recordingStudent?.id]);
  const displayRecordingSeconds = recordingStudent
    ? (recordingStudent.recordingSeconds ?? 0) + recordingTicker
    : 0;

  // 5秒ごとにログを1件追加（九大花子を中心にモック）
  useEffect(() => {
    const student = students[0];
    if (!student) return;
    const interval = setInterval(() => {
      const template = ACTIVITY_TEMPLATES[Math.floor(Math.random() * ACTIVITY_TEMPLATES.length)];
      const desc = template.descriptions[Math.floor(Math.random() * template.descriptions.length)];
      setActivityLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          studentId: student.id,
          studentName: student.name,
          type: template.type,
          description: desc,
          timestamp: Date.now(),
        },
        ...prev.slice(0, 49),
      ]);
    }, ACTIVITY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [students]);

  // 試験モード カウントダウン
  useEffect(() => {
    if (examPhase !== 'in_progress') return;
    const t = setInterval(() => {
      setExamRemainingSeconds((s) => {
        if (s <= 1) {
          clearInterval(t);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [examPhase]);

  const startExamMode = useCallback(() => {
    setExamPhase('countdown');
    setExamRemainingSeconds(EXAM_COUNTDOWN_SEC);
    // デモ: 10秒後に試験開始（学生側にリクエストが飛ぶ想定）
    setTimeout(() => {
      setExamPhase('in_progress');
    }, 10_000);
  }, []);

  const requestMirroring = useCallback((studentId: string, studentName: string) => {
    setMirroring({
      requestingStudentId: studentId,
      requestingStudentName: studentName,
      approved: false,
      countdown: null,
      showingDesktop: false,
    });
  }, []);

  const approveMirroring = useCallback(() => {
    setMirroring((m) => ({
      ...m,
      approved: true,
      countdown: MIRROR_COUNTDOWN_SEC,
      showingDesktop: false,
    }));
  }, []);

  // 3, 2, 1 カウントダウン（学生側と同期する演出）
  useEffect(() => {
    if (mirroring.countdown === null || mirroring.countdown <= 0) {
      if (mirroring.approved && mirroring.countdown === 0) {
        setMirroring((m) => ({ ...m, showingDesktop: true, countdown: null }));
      }
      return;
    }
    const t = setTimeout(() => {
      setMirroring((m) => ({
        ...m,
        countdown: (m.countdown ?? 0) - 1,
      }));
    }, 1000);
    return () => clearTimeout(t);
  }, [mirroring.approved, mirroring.countdown]);

  const closeMirroring = useCallback(() => {
    setMirroring({
      requestingStudentId: null,
      requestingStudentName: null,
      approved: false,
      countdown: null,
      showingDesktop: false,
    });
  }, []);

  const triggerViolation = useCallback((studentId: string) => {
    setViolationStudentIds((prev) => new Set(prev).add(studentId));
    setTimeout(() => {
      setViolationStudentIds((prev) => {
        const next = new Set(prev);
        next.delete(studentId);
        return next;
      });
    }, 5000);
  }, []);

  const isStagnant = useCallback(
    (lastActivityAt: number | undefined) =>
      lastActivityAt != null && Date.now() - lastActivityAt > STAGNATION_MS,
    []
  );

  return {
    classes,
    selectedClassId,
    setSelectedClassId,
    selectedClass,
    students,
    activityLogs,
    mirroring,
    examPhase,
    examRemainingSeconds,
    violationStudentIds,
    displayRecordingSeconds,
    requestMirroring,
    approveMirroring,
    closeMirroring,
    startExamMode,
    triggerViolation,
    isStagnant,
    EXAM_COUNTDOWN_SEC,
  };
}
