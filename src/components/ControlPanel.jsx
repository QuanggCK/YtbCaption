import React, { useState } from 'react';
import {
  Type,
  Layout,
  User,
  Sparkles,
  Upload,
  Zap,
  AlignLeft,
  AlignCenter,
  AlignRight
} from 'lucide-react';
import defaultAvatar from '../assets/quanggck.png';

const GOOGLE_FONTS = [
  { label: 'Inter (Hiện đại)', value: 'Inter' },
  { label: 'Outfit (Sang trọng)', value: 'Outfit' },
  { label: 'Montserrat (Gaming)', value: 'Montserrat' },
  { label: 'Oswald (Thể thao)', value: 'Oswald' },
  { label: 'Press Start 2P (Pixel)', value: 'Press Start 2P' },
  { label: 'Poppins (Thân thiện)', value: 'Poppins' },
  { label: 'Roboto (Chuẩn HD)', value: 'Roboto' }
];

export default function ControlPanel({
  config,
  setConfig,
  onTriggerAnimationPreview,
  onAvatarUpload
}) {
  const [activeTab, setActiveTab] = useState('text');

  const updateConfig = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const tabs = [
    { id: 'text', label: 'Văn bản', icon: Type },
    { id: 'badge', label: 'Khung', icon: Layout },
    { id: 'avatar', label: 'Avatar', icon: User },
    { id: 'anim', label: 'Hiệu ứng', icon: Sparkles }
  ];

  return (
    <aside className="w-full lg:w-80 xl:w-[340px] shrink-0 bg-[#141416] border-l border-[#26262a] flex flex-col overflow-hidden select-none">
      {/* Inspector Header */}
      <div className="h-9 shrink-0 px-3 border-b border-[#26262a] flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-200">Chi tiết</span>
        <span className="text-[10px] text-zinc-500">Thuộc tính Caption</span>
      </div>

      {/* CapCut Underline Tab Bar */}
      <div className="grid grid-cols-4 border-b border-[#26262a] bg-[#141416] shrink-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1 py-2.5 text-[11px] font-medium border-b-2 transition-colors ${
                isActive
                  ? 'border-[#00cae0] text-[#00cae0] bg-[#1a1a1e]/60'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-[#1a1a1e]/30'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Properties Body */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {/* ================= TAB 1: VĂN BẢN ================= */}
        {activeTab === 'text' && (
          <div className="space-y-3">
            {/* Nội dung */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-1.5">
              <label className="block text-[11px] font-medium text-zinc-400">
                Nội dung văn bản
              </label>
              <textarea
                rows={3}
                value={config.captionText}
                onChange={(e) => updateConfig('captionText', e.target.value)}
                placeholder="Nhập nội dung caption..."
                className="w-full bg-[#111113] border border-[#2c2c32] rounded-md p-2 text-xs text-zinc-100 placeholder-zinc-600 focus:border-[#00cae0] outline-none transition-colors resize-none"
              />
            </div>

            {/* Phông chữ & Độ dày */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <span className="block text-[11px] font-medium text-zinc-400">Phông chữ</span>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={config.fontFamily}
                  onChange={(e) => updateConfig('fontFamily', e.target.value)}
                  className="w-full bg-[#111113] border border-[#2c2c32] rounded-md px-2 py-1.5 text-xs text-zinc-200 focus:border-[#00cae0] outline-none"
                >
                  {GOOGLE_FONTS.map((font) => (
                    <option key={font.value} value={font.value}>
                      {font.label}
                    </option>
                  ))}
                </select>

                <select
                  value={config.fontWeight}
                  onChange={(e) => updateConfig('fontWeight', e.target.value)}
                  className="w-full bg-[#111113] border border-[#2c2c32] rounded-md px-2 py-1.5 text-xs text-zinc-200 focus:border-[#00cae0] outline-none"
                >
                  <option value="400">Thường (400)</option>
                  <option value="600">Vừa (600)</option>
                  <option value="700">Đậm (700)</option>
                  <option value="800">Rất đậm (800)</option>
                  <option value="900">Black (900)</option>
                </select>
              </div>

              {/* Cỡ chữ */}
              <div className="pt-1">
                <div className="flex justify-between items-center text-[11px] mb-1.5">
                  <span className="text-zinc-400">Cỡ chữ</span>
                  <span className="font-mono text-[#00cae0] bg-[#111113] px-1.5 py-0.5 rounded text-[10px]">
                    {config.fontSize}px
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={72}
                  value={config.fontSize}
                  onChange={(e) => updateConfig('fontSize', parseInt(e.target.value, 10))}
                  className="w-full capcut-slider"
                />
              </div>

              {/* Căn lề */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-zinc-400">Căn lề</span>
                <div className="flex bg-[#111113] border border-[#2c2c32] rounded-md p-0.5 gap-0.5">
                  {[
                    { id: 'left', icon: AlignLeft, title: 'Căn trái' },
                    { id: 'center', icon: AlignCenter, title: 'Căn giữa' },
                    { id: 'right', icon: AlignRight, title: 'Căn phải' }
                  ].map((align) => {
                    const AlignIcon = align.icon;
                    const active = (config.textAlign || 'center') === align.id;
                    return (
                      <button
                        key={align.id}
                        onClick={() => updateConfig('textAlign', align.id)}
                        title={align.title}
                        className={`p-1.5 rounded transition-colors ${
                          active
                            ? 'bg-[#2a2a32] text-[#00cae0]'
                            : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        <AlignIcon className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Màu sắc & Glow */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <span className="block text-[11px] font-medium text-zinc-400">Màu & Phát sáng</span>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-zinc-300">Màu chữ</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={config.textColor}
                    onChange={(e) => updateConfig('textColor', e.target.value)}
                    className="w-6 h-6 rounded bg-transparent border-0 cursor-pointer p-0"
                  />
                  <input
                    type="text"
                    value={config.textColor}
                    onChange={(e) => updateConfig('textColor', e.target.value)}
                    className="w-20 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-1 text-[11px] font-mono text-zinc-200"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] text-zinc-300">Phát sáng (Glow)</span>
                <button
                  onClick={() => updateConfig('textGlow', !config.textGlow)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                    config.textGlow
                      ? 'bg-[#00cae0]/20 text-[#00cae0] border border-[#00cae0]/40'
                      : 'bg-[#111113] text-zinc-400 border border-[#2c2c32]'
                  }`}
                >
                  {config.textGlow ? 'Đang bật' : 'Tắt'}
                </button>
              </div>
            </div>

            {/* Viền chữ (Stroke) */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-zinc-400">Viền chữ (Stroke)</span>
                <span className="font-mono text-[#00cae0] bg-[#111113] px-1.5 py-0.5 rounded text-[10px]">
                  {config.textStrokeWidth > 0 ? `${config.textStrokeWidth}px` : 'Tắt'}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={config.textStrokeWidth || 0}
                onChange={(e) => updateConfig('textStrokeWidth', parseFloat(e.target.value))}
                className="w-full capcut-slider"
              />

              <div
                className={`flex items-center justify-between pt-1 ${
                  config.textStrokeWidth > 0 ? '' : 'opacity-40 pointer-events-none'
                }`}
              >
                <span className="text-[11px] text-zinc-300">Màu viền</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={config.textStrokeColor || '#ffffff'}
                    onChange={(e) => updateConfig('textStrokeColor', e.target.value)}
                    className="w-6 h-6 rounded bg-transparent border-0 cursor-pointer p-0"
                  />
                  <input
                    type="text"
                    value={config.textStrokeColor || '#ffffff'}
                    onChange={(e) => updateConfig('textStrokeColor', e.target.value)}
                    className="w-20 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-1 text-[11px] font-mono text-zinc-200"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: KHUNG BANNER ================= */}
        {activeTab === 'badge' && (
          <div className="space-y-3">
            {/* Kiểu khung */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2">
              <span className="block text-[11px] font-medium text-zinc-400">Kiểu khung</span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => updateConfig('frameStyle', 'splitBracket')}
                  className={`p-2 rounded-md border text-left transition-colors ${
                    (config.frameStyle || 'splitBracket') === 'splitBracket'
                      ? 'bg-[#00cae0]/15 border-[#00cae0] text-white'
                      : 'bg-[#111113] border-[#2c2c32] text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  <p className="text-[11px] font-semibold">Khung Góc Split</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Góc tách/gập hiện đại</p>
                </button>

                <button
                  onClick={() => updateConfig('frameStyle', 'classic')}
                  className={`p-2 rounded-md border text-left transition-colors ${
                    config.frameStyle === 'classic'
                      ? 'bg-[#00cae0]/15 border-[#00cae0] text-white'
                      : 'bg-[#111113] border-[#2c2c32] text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  <p className="text-[11px] font-semibold">Banner Bo Góc</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Badge bo tròn cổ điển</p>
                </button>
              </div>

              {(config.frameStyle || 'splitBracket') === 'splitBracket' && (
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-zinc-400">Số góc viền</span>
                  <div className="flex bg-[#111113] border border-[#2c2c32] rounded-md p-0.5 gap-0.5">
                    {[
                      { id: '2corners', label: '2 góc' },
                      { id: '4corners', label: '4 góc' }
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => updateConfig('bracketMode', m.id)}
                        className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
                          (config.bracketMode || '2corners') === m.id
                            ? 'bg-[#2a2a32] text-[#00cae0]'
                            : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Màu sắc khung */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <span className="block text-[11px] font-medium text-zinc-400">Màu sắc</span>

              <div className="flex items-center justify-between">
                <span className="text-[11px] text-zinc-300">Màu viền góc</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={config.borderColor || '#0066ff'}
                    onChange={(e) => updateConfig('borderColor', e.target.value)}
                    className="w-6 h-6 rounded bg-transparent border-0 cursor-pointer p-0"
                  />
                  <input
                    type="text"
                    value={config.borderColor}
                    onChange={(e) => updateConfig('borderColor', e.target.value)}
                    className="w-20 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-1 text-[11px] font-mono text-zinc-200"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-zinc-300">Màu nền</span>
                  <button
                    onClick={() =>
                      updateConfig(
                        'bgColor',
                        config.bgColor === 'transparent' ? 'rgba(20,20,22,0.85)' : 'transparent'
                      )
                    }
                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
                      config.bgColor === 'transparent'
                        ? 'bg-[#00cae0]/20 text-[#00cae0] border border-[#00cae0]/40'
                        : 'bg-[#111113] text-zinc-400 border border-[#2c2c32]'
                    }`}
                  >
                    {config.bgColor === 'transparent' ? 'Trong suốt' : 'Bật trong suốt'}
                  </button>
                </div>

                {config.bgColor !== 'transparent' && (
                  <div className="flex items-center justify-end gap-1.5">
                    <input
                      type="color"
                      value={
                        config.bgColor && config.bgColor.startsWith('#')
                          ? config.bgColor
                          : '#141416'
                      }
                      onChange={(e) => updateConfig('bgColor', e.target.value)}
                      className="w-6 h-6 rounded bg-transparent border-0 cursor-pointer p-0"
                    />
                    <input
                      type="text"
                      value={config.bgColor}
                      onChange={(e) => updateConfig('bgColor', e.target.value)}
                      className="w-28 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-1 text-[11px] font-mono text-zinc-200"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Kích thước & Độ dày */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <span className="block text-[11px] font-medium text-zinc-400">Kích thước khung</span>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-300">Độ dày viền</span>
                  <span className="font-mono text-[#00cae0] text-[10px]">{config.borderWidth}px</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={24}
                  value={config.borderWidth}
                  onChange={(e) => updateConfig('borderWidth', parseInt(e.target.value, 10))}
                  className="w-full capcut-slider"
                />
              </div>

              {config.frameStyle === 'classic' && (
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-zinc-300">Bo góc</span>
                    <span className="font-mono text-[#00cae0] text-[10px]">{config.borderRadius}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={50}
                    value={config.borderRadius}
                    onChange={(e) => updateConfig('borderRadius', parseInt(e.target.value, 10))}
                    className="w-full capcut-slider"
                  />
                </div>
              )}

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-300">Chiều rộng (W)</span>
                  <span className="font-mono text-[#00cae0] text-[10px]">{config.bannerWidth}px</span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={800}
                  value={config.bannerWidth}
                  onChange={(e) => updateConfig('bannerWidth', parseInt(e.target.value, 10))}
                  className="w-full capcut-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-300">Chiều cao (H)</span>
                  <span className="font-mono text-[#00cae0] text-[10px]">{config.bannerHeight}px</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={240}
                  value={config.bannerHeight}
                  onChange={(e) => updateConfig('bannerHeight', parseInt(e.target.value, 10))}
                  className="w-full capcut-slider"
                />
              </div>
            </div>

            {/* Vị trí (Transform X/Y) */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <span className="block text-[11px] font-medium text-zinc-400">Vị trí (Position)</span>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-zinc-300">X</span>
                    <span className="font-mono text-[#00cae0] text-[10px]">{config.posX}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={85}
                    value={config.posX}
                    onChange={(e) => updateConfig('posX', parseInt(e.target.value, 10))}
                    className="w-full capcut-slider"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-zinc-300">Y</span>
                    <span className="font-mono text-[#00cae0] text-[10px]">{config.posY}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={85}
                    value={config.posY}
                    onChange={(e) => updateConfig('posY', parseInt(e.target.value, 10))}
                    className="w-full capcut-slider"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: AVATAR ================= */}
        {activeTab === 'avatar' && (
          <div className="space-y-3">
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-200">Hiển thị Avatar</span>
              <button
                onClick={() => updateConfig('showAvatar', !config.showAvatar)}
                className={`px-3 py-1 rounded text-[11px] font-semibold transition-colors ${
                  config.showAvatar
                    ? 'bg-[#00cae0] text-black'
                    : 'bg-[#111113] text-zinc-400 border border-[#2c2c32]'
                }`}
              >
                {config.showAvatar ? 'Đang bật' : 'Đang tắt'}
              </button>
            </div>

            {/* Ảnh Avatar hiện tại */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <div className="flex items-center gap-3">
                <img
                  src={config.avatarSrc || defaultAvatar}
                  alt="Avatar preview"
                  className="w-12 h-12 rounded-lg object-cover border border-[#323238] bg-[#111113]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-zinc-200 truncate">
                    {config.avatarSrc === defaultAvatar ? 'quanggck.png (Mặc định)' : 'Ảnh đã tải lên'}
                  </p>
                  <label className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#232327] hover:bg-[#2c2c32] text-[11px] text-zinc-200 cursor-pointer transition-colors">
                    <Upload className="w-3 h-3 text-[#00cae0]" />
                    <span>Chọn ảnh mới</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={onAvatarUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Hình dạng & Màu viền */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-zinc-300">Hình dạng</span>
                <select
                  value={config.avatarShape}
                  onChange={(e) => updateConfig('avatarShape', e.target.value)}
                  className="bg-[#111113] border border-[#2c2c32] rounded px-2 py-1 text-xs text-zinc-200 focus:border-[#00cae0] outline-none"
                >
                  <option value="circle">Tròn</option>
                  <option value="square">Bo vuông</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] text-zinc-300">Màu viền</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={config.avatarBorderColor}
                    onChange={(e) => updateConfig('avatarBorderColor', e.target.value)}
                    className="w-6 h-6 rounded bg-transparent border-0 cursor-pointer p-0"
                  />
                  <input
                    type="text"
                    value={config.avatarBorderColor}
                    onChange={(e) => updateConfig('avatarBorderColor', e.target.value)}
                    className="w-20 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-1 text-[11px] font-mono text-zinc-200"
                  />
                </div>
              </div>
            </div>

            {/* Kích thước & Overlap */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2.5">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-300">Kích thước Avatar</span>
                  <span className="font-mono text-[#00cae0] text-[10px]">{config.avatarSize}px</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={220}
                  value={config.avatarSize}
                  onChange={(e) => updateConfig('avatarSize', parseInt(e.target.value, 10))}
                  className="w-full capcut-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-300">Độ đè khung</span>
                  <span className="font-mono text-[#00cae0] text-[10px]">{config.avatarOverlap}px</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={config.avatarOverlap}
                  onChange={(e) => updateConfig('avatarOverlap', parseInt(e.target.value, 10))}
                  className="w-full capcut-slider"
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: HIỆU ỨNG ================= */}
        {activeTab === 'anim' && (
          <div className="space-y-3">
            {/* Hiệu ứng Vào */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-zinc-300">Vào (In)</span>
                <span className="text-[10px] font-mono text-[#00cae0]">
                  {config.entranceAnimation === 'none' ? 'Tắt' : `${config.entranceSpeed}s`}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'split', name: 'Tách giữa (Split)' },
                  { id: 'bounce', name: 'Nảy (Bounce)' },
                  { id: 'fade', name: 'Mờ dần (Fade)' },
                  { id: 'glitch', name: 'Glitch' },
                  { id: 'none', name: 'Không' }
                ].map((anim) => {
                  const selected = config.entranceAnimation === anim.id;
                  return (
                    <button
                      key={anim.id}
                      onClick={() => updateConfig('entranceAnimation', anim.id)}
                      className={`px-2 py-1.5 rounded-md border text-[11px] text-left transition-colors ${
                        selected
                          ? 'bg-[#00cae0]/15 border-[#00cae0] text-[#00cae0] font-semibold'
                          : 'bg-[#111113] border-[#2c2c32] text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {anim.name}
                    </button>
                  );
                })}
              </div>

              <div className={config.entranceAnimation === 'none' ? 'opacity-40 pointer-events-none pt-1' : 'pt-1'}>
                <input
                  type="range"
                  min={0.2}
                  max={2.5}
                  step={0.1}
                  value={config.entranceSpeed}
                  disabled={config.entranceAnimation === 'none'}
                  onChange={(e) => updateConfig('entranceSpeed', parseFloat(e.target.value))}
                  className="w-full capcut-slider"
                />
              </div>
            </div>

            {/* Hiệu ứng Ra */}
            <div className="bg-[#1a1a1e] border border-[#26262b] rounded-lg p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-zinc-300">Ra (Out)</span>
                <span className="text-[10px] font-mono text-[#00cae0]">
                  {config.exitAnimation === 'none' ? 'Tắt' : `${config.exitSpeed}s`}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'fold', name: 'Gập giữa (Fold)' },
                  { id: 'bounce', name: 'Thu nhỏ (Bounce)' },
                  { id: 'fade', name: 'Mờ dần (Fade)' },
                  { id: 'glitch', name: 'Glitch' },
                  { id: 'none', name: 'Không' }
                ].map((anim) => {
                  const selected = config.exitAnimation === anim.id;
                  return (
                    <button
                      key={anim.id}
                      onClick={() => updateConfig('exitAnimation', anim.id)}
                      className={`px-2 py-1.5 rounded-md border text-[11px] text-left transition-colors ${
                        selected
                          ? 'bg-[#00cae0]/15 border-[#00cae0] text-[#00cae0] font-semibold'
                          : 'bg-[#111113] border-[#2c2c32] text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {anim.name}
                    </button>
                  );
                })}
              </div>

              <div className={config.exitAnimation === 'none' ? 'opacity-40 pointer-events-none pt-1' : 'pt-1'}>
                <input
                  type="range"
                  min={0.2}
                  max={2.5}
                  step={0.1}
                  value={config.exitSpeed}
                  disabled={config.exitAnimation === 'none'}
                  onChange={(e) => updateConfig('exitSpeed', parseFloat(e.target.value))}
                  className="w-full capcut-slider"
                />
              </div>
            </div>

            <button
              onClick={onTriggerAnimationPreview}
              className="w-full py-2 rounded-md bg-[#00cae0]/15 hover:bg-[#00cae0]/25 border border-[#00cae0]/40 text-[#00cae0] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors active:scale-95"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Xem trước hiệu ứng</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
