import { Monitor, X } from 'lucide-react';
import type { MirroringState } from '../types';

interface MirroringPopupProps {
  mirroring: MirroringState;
  onApprove: () => void;
  onReject: () => void;
  onCloseDesktop: () => void;
}

export function MirroringPopup({
  mirroring,
  onApprove,
  onReject,
  onCloseDesktop,
}: MirroringPopupProps) {
  const showRequest = mirroring.requestingStudentId && !mirroring.showingDesktop && mirroring.countdown === null;
  const showCountdown = mirroring.approved && mirroring.countdown != null && mirroring.countdown > 0;
  const showDesktop = mirroring.showingDesktop && mirroring.requestingStudentName;

  if (!mirroring.requestingStudentId && !showDesktop) return null;

  if (showDesktop) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
        <div className="w-full max-w-4xl rounded-2xl border border-white/20 bg-slate-900/95 backdrop-blur-xl overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/20 bg-white/5">
            <span className="text-white/90 font-medium">
              {mirroring.requestingStudentName} のデスクトップ
            </span>
            <button
              type="button"
              onClick={onCloseDesktop}
              className="p-2 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="aspect-video bg-slate-800 flex items-center justify-center border-b border-white/10">
            <div className="text-center text-white/50">
              <Monitor className="w-16 h-16 mx-auto mb-2 opacity-50" />
              <p>学生のデスクトッププレビュー（デモ）</p>
              <p className="text-sm mt-1">学習者側で「3, 2, 1」カウントダウンと同期</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showCountdown) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="text-center">
          <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl font-bold text-white tabular-nums">
              {mirroring.countdown}
            </span>
          </div>
          <p className="text-white/80">ミラーリング開始まで</p>
          <p className="text-sm text-white/50 mt-1">学生側のカウントダウンと同期しています</p>
        </div>
      </div>
    );
  }

  if (showRequest) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="rounded-2xl border border-white/20 bg-slate-900/95 backdrop-blur-xl p-6 max-w-md w-full shadow-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <Monitor className="w-6 h-6 text-white/80" />
            </div>
            <p className="text-lg text-white/95">
              <strong>{mirroring.requestingStudentName}</strong>さんがミラーリングをリクエストしています
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onApprove}
              className="flex-1 py-2.5 rounded-xl bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 font-medium hover:bg-emerald-500/40 transition-colors"
            >
              承認
            </button>
            <button
              type="button"
              onClick={onReject}
              className="flex-1 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white/80 hover:bg-white/20 transition-colors"
            >
              拒否
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
