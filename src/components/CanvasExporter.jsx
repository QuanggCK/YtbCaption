import React from 'react';
import { Download, Loader2, CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function CanvasExporter({
  isExporting,
  progressPercent,
  exportResult,
  onClose,
  error
}) {
  if (!isExporting && !exportResult && !error) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#18181b] border border-[#2c2c32] rounded-xl p-6 max-w-md w-full shadow-2xl relative">
        {/* Close Button */}
        {!isExporting && (
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 text-zinc-400 hover:text-white bg-[#232327] p-1.5 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* State 1: Exporting in progress */}
        {isExporting && (
          <div className="text-center space-y-4 py-2">
            <div className="w-14 h-14 rounded-xl bg-[#00cae0]/10 border border-[#00cae0]/30 text-[#00cae0] flex items-center justify-center mx-auto">
              <Loader2 className="w-7 h-7 animate-spin" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">Đang xuất video MP4...</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Hệ thống đang render từng khung hình và mã hóa video.
              </p>
              <p className="text-[11px] text-[#00cae0]/80 mt-1">
                Giữ tab trình duyệt mở để đảm bảo tốc độ xuất nhanh nhất.
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-zinc-400">Tiến trình</span>
                <span className="text-[#00cae0] font-bold">{progressPercent}%</span>
              </div>
              <div className="w-full bg-[#111113] h-2.5 rounded-full overflow-hidden border border-[#26262a] p-0.5">
                <div
                  className="bg-[#00cae0] h-full rounded-full transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={onClose}
                className="w-full py-2 rounded-lg bg-[#232327] hover:bg-[#2c2c32] text-zinc-300 text-xs font-medium transition-colors"
              >
                Hủy xuất
              </button>
            </div>
          </div>
        )}

        {/* State 2: Complete Success */}
        {!isExporting && exportResult && (
          <div className="text-center space-y-4 py-2">
            <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">Xuất video thành công!</h3>
              <p className="text-xs text-zinc-400 mt-1">
                File MP4 đã sẵn sàng để tải về máy.
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <a
                href={exportResult.url}
                download={exportResult.filename || 'ytb_caption_video.mp4'}
                className="w-full py-2.5 rounded-lg bg-[#00cae0] hover:bg-[#1ad6eb] text-black font-semibold text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Tải về MP4 ngay</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2 rounded-lg bg-[#232327] hover:bg-[#2c2c32] text-zinc-300 text-xs font-medium transition-colors"
              >
                Đóng
              </button>
            </div>
          </div>
        )}

        {/* State 3: Error */}
        {!isExporting && error && (
          <div className="text-center space-y-4 py-2">
            <div className="w-14 h-14 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
              <AlertCircle className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">Có lỗi xảy ra</h3>
              <p className="text-xs text-rose-300 mt-1">{error}</p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2 rounded-lg bg-[#232327] hover:bg-[#2c2c32] text-zinc-300 text-xs font-medium"
            >
              Đóng
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
