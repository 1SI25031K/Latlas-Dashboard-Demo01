export type StudentStatus = 'recording' | 'stopped' | 'offline';

export interface Student {
  id: string;
  name: string;
  studentId: string; // e.g. 1SI25031E
  status: StudentStatus;
  recordingSeconds?: number; // for 記録中 (04:20)
  lastActivityAt?: number; // timestamp for 停滞アラート
  voiceEnergyLevel?: number; // 0-1 for 停滞
  contributionScore?: number; // 努力の質
  aiLiteracyScore?: number;
  violationDetected?: boolean; // 不正検知で赤点滅
}

export interface ClassItem {
  id: string;
  name: string;
  students: Student[];
}

export type ActivityType = 'powerpoint' | 'browser' | 'typing' | 'app_switch' | 'voice';

export interface ActivityLog {
  id: string;
  studentId: string;
  studentName: string;
  type: ActivityType;
  description: string;
  timestamp: number;
}

export interface MirroringState {
  requestingStudentId: string | null;
  requestingStudentName: string | null;
  approved: boolean;
  countdown: number | null; // 3, 2, 1
  showingDesktop: boolean;
}

export type ExamPhase = 'idle' | 'countdown' | 'in_progress'; // countdown = 10秒後開始の起点
