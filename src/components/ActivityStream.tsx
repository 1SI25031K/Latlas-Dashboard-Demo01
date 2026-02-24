import { Activity, FileText, Globe, Keyboard, MessageCircle, Layout } from 'lucide-react';
import type { ActivityLog } from '../types';

function logIcon(type: ActivityLog['type']) {
  switch (type) {
    case 'powerpoint':
      return <Layout className="w-4 h-4 text-blue-400" />;
    case 'browser':
      return <Globe className="w-4 h-4 text-emerald-400" />;
    case 'typing':
      return <Keyboard className="w-4 h-4 text-amber-400" />;
    case 'voice':
      return <MessageCircle className="w-4 h-4 text-violet-400" />;
    default:
      return <FileText className="w-4 h-4 text-white/50" />;
  }
}

function formatTime(ts: number) {
  const d = new Date(ts);
  return d.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

interface ActivityStreamProps {
  logs: ActivityLog[];
}

export function ActivityStream({ logs }: ActivityStreamProps) {
  return (
    <aside className="w-80 shrink-0 flex flex-col border-l border-white/20 bg-black/20 backdrop-blur-xl">
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center gap-2 text-white/90">
          <Activity className="w-5 h-5" />
          <span className="font-semibold">最新の活動</span>
        </div>
        <p className="text-xs text-white/50 mt-1">リアルタイムで更新</p>
      </div>
      <div className="flex-1 overflow-auto p-3 space-y-2">
        {logs.length === 0 ? (
          <p className="text-white/40 text-sm py-4">まだ活動はありません</p>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="flex gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="shrink-0 mt-0.5">{logIcon(log.type)}</div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-white/70">{log.studentName}</p>
                <p className="text-sm text-white/90 truncate">{log.description}</p>
                <p className="text-xs text-white/40 mt-0.5">{formatTime(log.timestamp)}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
