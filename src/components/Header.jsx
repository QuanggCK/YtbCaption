import React from 'react';
import { Scissors, Download, RotateCcw } from 'lucide-react';

export default function Header({ onExport, isExporting, onResetConfig }) {
  return (
    <header className="h-12 shrink-0 bg-[#141416] border-b border-[#26262a] px-4 flex items-center justify-between select-none z-40">
      {/* Left: Brand & Project Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-[#00cae0] flex items-center justify-center text-black shadow-sm">
            <Scissors className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span className="font-bold text-sm tracking-tight text-white">
            YtbCaption
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#2a2a2f]">
          <span className="text-xs text-zinc-400 font-medium">Dự án Caption</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#232327] text-zinc-400 border border-[#2f2f35] font-mono">
            720P
          </span>
        </div>
      </div>

      {/* Center: Studio Info */}
      <div className="hidden md:flex items-center gap-2 text-[11px] text-zinc-500 font-mono">
        <span>1280 × 720</span>
        <span>·</span>
        <span>16:9</span>
        <span>·</span>
        <span className="text-zinc-400">Space: Phát / Tạm dừng</span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onResetConfig}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#232327] hover:bg-[#2c2c32] text-zinc-300 text-xs font-medium transition-colors border border-[#2e2e34]"
          title="Khôi phục cài đặt mặc định"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Đặt lại</span>
        </button>

        <button
          onClick={onExport}
          disabled={isExporting}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#00cae0] hover:bg-[#1ad6eb] text-black font-semibold text-xs transition-all active:scale-95 disabled:opacity-50 shadow-sm"
        >
          <Download className="w-3.5 h-3.5 stroke-[2.2]" />
          <span>{isExporting ? 'Đang xuất...' : 'Xuất'}</span>
        </button>
      </div>
    </header>
  );
}
