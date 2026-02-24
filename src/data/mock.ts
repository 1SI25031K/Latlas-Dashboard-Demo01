import type { ClassItem, Student, ActivityLog } from '../types';

const now = Date.now();

export const MOCK_STUDENTS: Student[] = [
  {
    id: 's1',
    name: '九大花子',
    studentId: '1SI25031E',
    status: 'recording',
    recordingSeconds: 260, // 04:20
    lastActivityAt: now - 30_000,
    voiceEnergyLevel: 0.6,
    contributionScore: 82,
    aiLiteracyScore: 78,
    violationDetected: false,
  },
  {
    id: 's2',
    name: '山田太郎',
    studentId: '1SI25032E',
    status: 'stopped',
    lastActivityAt: now - 120_000,
    voiceEnergyLevel: 0.2,
    contributionScore: 65,
    aiLiteracyScore: 70,
    violationDetected: false,
  },
  {
    id: 's3',
    name: '佐藤次郎',
    studentId: '1SI25033E',
    status: 'offline',
    lastActivityAt: now - 20 * 60 * 1000, // 20分前 → 停滞アラート表示用
    voiceEnergyLevel: 0,
    contributionScore: 58,
    aiLiteracyScore: 62,
    violationDetected: false,
  },
];

export const MOCK_CLASSES: ClassItem[] = [
  {
    id: 'c1',
    name: 'Intensive English JI',
    students: MOCK_STUDENTS,
  },
  {
    id: 'c2',
    name: 'Advanced Writing',
    students: [],
  },
];

const initialLogs: ActivityLog[] = [
  {
    id: 'log1',
    studentId: 's1',
    studentName: '九大花子',
    type: 'powerpoint',
    description: 'PowerPointでスライドを編集しています',
    timestamp: now - 10000,
  },
  {
    id: 'log2',
    studentId: 's1',
    studentName: '九大花子',
    type: 'typing',
    description: 'ドキュメントにテキストを入力中',
    timestamp: now - 5000,
  },
];

export const INITIAL_ACTIVITY_LOGS = initialLogs;

export const ACTIVITY_TEMPLATES: { type: ActivityLog['type']; descriptions: string[] }[] = [
  { type: 'powerpoint', descriptions: ['PowerPointでスライドを編集しています', 'スライドに図を追加しました', 'アニメーションを設定しました'] },
  { type: 'browser', descriptions: ['ブラウザでリサーチ中', '参考文献を閲覧しています'] },
  { type: 'typing', descriptions: ['ドキュメントにテキストを入力中', 'レポートを執筆中'] },
  { type: 'app_switch', descriptions: ['アプリを切り替えました', '別のウィンドウで作業中'] },
  { type: 'voice', descriptions: ['音声で議論に参加しています', 'グループで発言中'] },
];

export const TEACHER_NAME = 'Sarah Jenkins 先生';
