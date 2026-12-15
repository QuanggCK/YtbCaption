import React, { useState } from 'react';
import {
  FolderOpen,
  LayoutTemplate,
  Upload,
  Film,
  Image as ImageIcon,
  Sparkles,
  Check,
  RotateCcw,
  Trash2
} from 'lucide-react';
import defaultAvatar from '../assets/quanggck.png';

const CAPTION_PRESETS = [
  {
    id: 'music_playing',
    name: 'Music Playing (Split)',
    desc: 'Khung góc xanh, chữ Oswald giữa',
    previewColor: '#0066ff',
    apply: (prev) => ({
      ...prev,
      presetId: 'music_playing',
      frameStyle: 'splitBracket',
      bracketMode: '2corners',
      captionText: 'Music Playing:',
      fontFamily: 'Oswald',
      fontSize: 48,
      fontWeight: '700',
      textAlign: 'center',
      borderColor: '#0066ff',
      bgColor: 'transparent',
      textColor: '#000000',
      textGlow: false,
      textStrokeWidth: 0,
      borderWidth: 10,
      entranceAnimation: 'split',
      exitAnimation: 'fold',
      entranceSpeed: 0.8,
      exitSpeed: 0.6,
      showAvatar: false
    })
  },
  {
    id: 'creator_avatar',
    name: 'Creator Badge + Avatar',
    desc: 'Banner bo góc kèm ảnh quanggck',
    previewColor: '#00cae0',
    apply: (prev) => ({
      ...prev,
      presetId: 'creator_avatar',
      frameStyle: 'classic',
      captionText: 'Quang GCK\nSubscribe Now!',
      fontFamily: 'Montserrat',
      fontSize: 34,
      fontWeight: '800',
      textAlign: 'left',
      borderColor: '#00cae0',
      borderWidth: 4,
      borderRadius: 28,
      bgColor: '#141416',
      textColor: '#ffffff',
      textGlow: false,
      textStrokeWidth: 0,
      showAvatar: true,
      avatarShape: 'circle',
      avatarBorderColor: '#00cae0',
      entranceAnimation: 'bounce',
      exitAnimation: 'fade',
      entranceSpeed: 0.6,
      exitSpeed: 0.5
    })
  },
  {
    id: 'cyber_glitch',
    name: 'Cyber Glitch Neon',
    desc: 'Hiệu ứng Glitch ma trận nổi bật',
    previewColor: '#22d3ee',
    apply: (prev) => ({
      ...prev,
      presetId: 'cyber_glitch',
      frameStyle: 'splitBracket',
      bracketMode: '4corners',
      captionText: 'NOW STREAMING',
      fontFamily: 'Montserrat',
      fontSize: 44,
      fontWeight: '900',
      textAlign: 'center',
      borderColor: '#00cae0',
      bgColor: 'rgba(15, 23, 42, 0.85)',
      textColor: '#ffffff',
      textGlow: true,
      textStrokeWidth: 0,
      borderWidth: 8,
      entranceAnimation: 'glitch',
      exitAnimation: 'glitch',
      entranceSpeed: 0.7,
      exitSpeed: 0.5,
      showAvatar: false
    })
  },
  {
    id: 'minimal_white',
    name: 'Tối giản (Minimal)',
    desc: '4 góc trắng tinh tế, mờ dần',
    previewColor: '#f4f4f5',
    apply: (prev) => ({
      ...prev,
      presetId: 'minimal_white',
      frameStyle: 'splitBracket',
      bracketMode: '4corners',
      captionText: 'Bản Tin Hôm Nay',
      fontFamily: 'Inter',
      fontSize: 42,
      fontWeight: '700',
      textAlign: 'center',
      borderColor: '#ffffff',
      bgColor: 'rgba(0, 0, 0, 0.55)',
      textColor: '#ffffff',
      textGlow: false,
      textStrokeWidth: 0,
      borderWidth: 6,
      entranceAnimation: 'fade',
      exitAnimation: 'fade',
      entranceSpeed: 0.5,
      exitSpeed: 0.5,
      showAvatar: false
    })
  }
];

export default function LeftSidebar({
  config,
  setConfig,
  onVideoUpload,
  onAvatarUpload,
  videoFileName,
  onClearVideo
}) {
  const [activeNav, setActiveNav] = useState('media');

  const handleResetAvatar = () => {
    setConfig((prev) => ({ ...prev, avatarSrc: defaultAvatar }));
  };

  return (
    <aside className="flex shrink-0 bg-[#141416] border-r border-[#26262a] select-none">
      {/* Far-Left Vertical Icon Rail (CapCut style) */}
      <div className="w-14 bg-[#111113] border-r border-[#222226] flex flex-col items-center py-2.5 gap-1.5">
        <button
          onClick={() => setActiveNav('media')}
          className={`w-11 py-2 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors ${
            activeNav === 'media'
              ? 'bg-[#232328] text-[#00cae0]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#1b1b1f]'
          }`}
        >
          <FolderOpen className="w-4 h-4" />
          <span className="text-[10px] font-medium leading-none">Media</span>
        </button>

        <button
          onClick={() => setActiveNav('templates')}
          className={`w-11 py-2 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors ${
            activeNav === 'templates'
              ? 'bg-[#232328] text-[#00cae0]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#1b1b1f]'
          }`}
        >
          <LayoutTemplate className="w-4 h-4" />
          <span className="text-[10px] font-medium leading-none">Mẫu</span>
        </button>
      </div>

      {/* Resource Drawer */}
      <div className="w-60 xl:w-64 bg-[#18181b] flex flex-col overflow-hidden">
        <div className="h-9 px-3 border-b border-[#26262a] flex items-center justify-between shrink-0">
          <span className="text-xs font-semibold text-zinc-200">
            {activeNav === 'media' ? 'Phương tiện (Media)' : 'Mẫu Caption nhanh'}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4 custom-scrollbar">
          {activeNav === 'media' && (
            <>
              {/* Video Nền */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-zinc-400 flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-[#00cae0]" />
                    Video nền
                  </span>
                  {config.videoUrl && (
                    <button
                      onClick={onClearVideo}
                      className="text-[10px] text-zinc-500 hover:text-rose-400 flex items-center gap-0.5 transition-colors"
                      title="Xóa video nền"
                    >
                      <Trash2 className="w-3 h-3" />
                      Xóa
                    </button>
                  )}
                </div>

                <label className="flex flex-col items-center justify-center gap-1.5 border border-dashed border-[#34343b] hover:border-[#00cae0] bg-[#121214] hover:bg-[#16161a] rounded-lg p-3.5 cursor-pointer transition-all group">
                  <div className="w-8 h-8 rounded-full bg-[#232327] group-hover:bg-[#00cae0]/15 flex items-center justify-center transition-colors">
                    <Upload className="w-4 h-4 text-[#00cae0]" />
                  </div>
                  <span className="text-xs font-medium text-zinc-200 text-center">
                    {config.videoUrl ? 'Đổi video nền khác' : 'Nhập video từ máy'}
                  </span>
                  <span className="text-[10px] text-zinc-500 truncate max-w-full px-2">
                    {videoFileName || 'MP4, WebM, MOV...'}
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={onVideoUpload}
                  />
                </label>
              </div>

              {/* Ảnh chính / Avatar (quanggck.png) */}
              <div className="space-y-2 pt-2 border-t border-[#26262a]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-zinc-400 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-[#00cae0]" />
                    Ảnh chính / Avatar
                  </span>
                  <button
                    onClick={handleResetAvatar}
                    className="text-[10px] text-zinc-500 hover:text-[#00cae0] flex items-center gap-0.5 transition-colors"
                    title="Dùng lại ảnh mặc định quanggck.png"
                  >
                    <RotateCcw className="w-2.5 h-2.5" />
                    Mặc định
                  </button>
                </div>

                <div className="bg-[#121214] border border-[#26262a] rounded-lg p-2.5 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={config.avatarSrc || defaultAvatar}
                      alt="Ảnh chính"
                      className="w-12 h-12 rounded-lg object-cover border border-[#323238] bg-[#1e1e22] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-zinc-200 truncate">
                        {config.avatarSrc === defaultAvatar ? 'quanggck.png' : 'Ảnh tùy chỉnh'}
                      </p>
                      <button
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, showAvatar: !prev.showAvatar }))
                        }
                        className={`mt-1 px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                          config.showAvatar
                            ? 'bg-[#00cae0]/20 text-[#00cae0] border border-[#00cae0]/40'
                            : 'bg-[#232327] text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {config.showAvatar ? 'Đang hiện trên khung' : 'Bật hiện Avatar'}
                      </button>
                    </div>
                  </div>

                  <label className="w-full py-1.5 rounded-md bg-[#232327] hover:bg-[#2c2c32] text-zinc-300 text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                    <Upload className="w-3 h-3 text-[#00cae0]" />
                    <span>Tải ảnh khác</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={onAvatarUpload}
                    />
                  </label>
                </div>
              </div>
            </>
          )}

          {activeNav === 'templates' && (
            <div className="space-y-2">
              <p className="text-[11px] text-zinc-400">
                Chọn nhanh 1 mẫu để áp dụng kiểu chữ, khung và hiệu ứng:
              </p>
              <div className="space-y-2">
                {CAPTION_PRESETS.map((preset) => {
                  const isActive = config.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => setConfig((prev) => preset.apply(prev))}
                      className={`w-full text-left p-2.5 rounded-lg border transition-all ${
                        isActive
                          ? 'bg-[#00cae0]/10 border-[#00cae0] text-white'
                          : 'bg-[#121214] border-[#26262a] hover:border-[#38383f] text-zinc-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: preset.previewColor }}
                          />
                          <span className="text-xs font-semibold truncate">{preset.name}</span>
                        </div>
                        {isActive && <Check className="w-3.5 h-3.5 text-[#00cae0] shrink-0" />}
                      </div>
                      <p className="text-[10px] text-zinc-400 mt-1 pl-4">{preset.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <div className="bg-[#121214] border border-[#26262a] rounded-lg p-2.5 text-[11px] text-zinc-400 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#00cae0] shrink-0 mt-0.5" />
                  <span>Bạn có thể tinh chỉnh chi tiết từng thông số ở bảng bên phải.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
