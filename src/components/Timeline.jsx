import React, { useRef, useState, useEffect } from 'react';
import { Type, Film, Clock, Crosshair } from 'lucide-react';

export default function Timeline({
  currentTime,
  setCurrentTime,
  totalDuration,
  setTotalDuration,
  startTime,
  setStartTime,
  duration,
  setDuration,
  videoRef,
  captionText,
  videoFileName,
  hasVideo
}) {
  const laneRef = useRef(null);
  const [dragMode, setDragMode] = useState(null); // 'scrub' | 'move' | 'trim-left' | 'trim-right'
  const dragStartRef = useRef({ clientX: 0, startTime: 0, duration: 0 });

  const endTime = Math.min(totalDuration, startTime + duration);
  const startPercent = Math.min(100, Math.max(0, (startTime / totalDuration) * 100));
  const endPercent = Math.min(100, Math.max(0, (endTime / totalDuration) * 100));
  const activeWidthPercent = Math.max(2, endPercent - startPercent);
  const playheadPercent = Math.min(100, Math.max(0, (currentTime / totalDuration) * 100));

  const seekToClientX = (clientX) => {
    if (!laneRef.current) return;
    const rect = laneRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const newTime = Number((ratio * totalDuration).toFixed(2));
    setCurrentTime(newTime);
    if (videoRef.current && hasVideo) {
      videoRef.current.currentTime = newTime;
    }
  };

  useEffect(() => {
    if (!dragMode) return;

    const handleMouseMove = (e) => {
      if (!laneRef.current) return;
      const rect = laneRef.current.getBoundingClientRect();
      const deltaPx = e.clientX - dragStartRef.current.clientX;
      const deltaSec = (deltaPx / rect.width) * totalDuration;

      if (dragMode === 'scrub') {
        seekToClientX(e.clientX);
      } else if (dragMode === 'move') {
        const maxStart = Math.max(0, totalDuration - dragStartRef.current.duration);
        const nextStart = Math.min(maxStart, Math.max(0, dragStartRef.current.startTime + deltaSec));
        setStartTime(Number(nextStart.toFixed(1)));
      } else if (dragMode === 'trim-left') {
        const origEnd = dragStartRef.current.startTime + dragStartRef.current.duration;
        const nextStart = Math.min(origEnd - 0.5, Math.max(0, dragStartRef.current.startTime + deltaSec));
        const nextDuration = origEnd - nextStart;
        setStartTime(Number(nextStart.toFixed(1)));
        setDuration(Number(nextDuration.toFixed(1)));
      } else if (dragMode === 'trim-right') {
        const maxDur = Math.max(0.5, totalDuration - dragStartRef.current.startTime);
        const nextDuration = Math.min(maxDur, Math.max(0.5, dragStartRef.current.duration + deltaSec));
        setDuration(Number(nextDuration.toFixed(1)));
      }
    };

    const handleMouseUp = () => {
      setDragMode(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragMode, totalDuration, setStartTime, setDuration]);

  const startClipDrag = (e, mode) => {
    e.stopPropagation();
    setDragMode(mode);
    dragStartRef.current = {
      clientX: e.clientX,
      startTime,
      duration
    };
  };

  const handleRulerMouseDown = (e) => {
    setDragMode('scrub');
    seekToClientX(e.clientX);
  };

  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1];

  return (
    <section className="h-44 sm:h-48 shrink-0 bg-[#141416] border-t border-[#26262a] flex flex-col select-none">
      {/* Timeline Toolbar */}
      <div className="h-9 shrink-0 px-3 border-b border-[#26262a] flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-zinc-200">Timeline</span>
          <button
            onClick={() => {
              setCurrentTime(startTime);
              if (videoRef.current && hasVideo) videoRef.current.currentTime = startTime;
            }}
            className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded bg-[#232327] hover:bg-[#2c2c32] text-[10px] text-zinc-300 border border-[#2e2e34] transition-colors"
            title="Đưa đầu phát tới vị trí bắt đầu Caption"
          >
            <Crosshair className="w-3 h-3 text-[#00cae0]" />
            <span>Tới Caption</span>
          </button>
        </div>

        {/* Timing Controls (Numeric + Total Duration) */}
        <div className="flex items-center gap-3 text-[11px]">
          <label className="flex items-center gap-1 text-zinc-400">
            <span>Bắt đầu:</span>
            <input
              type="number"
              min={0}
              max={Math.max(0, totalDuration - 0.5)}
              step={0.1}
              value={startTime}
              onChange={(e) => setStartTime(Math.max(0, parseFloat(e.target.value) || 0))}
              className="w-14 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-0.5 text-center font-mono text-[#00cae0] focus:border-[#00cae0] outline-none"
            />
            <span className="text-zinc-500">s</span>
          </label>

          <label className="flex items-center gap-1 text-zinc-400">
            <span>Thời lượng:</span>
            <input
              type="number"
              min={0.5}
              max={totalDuration}
              step={0.1}
              value={duration}
              onChange={(e) => setDuration(Math.max(0.5, parseFloat(e.target.value) || 1))}
              className="w-14 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-0.5 text-center font-mono text-[#00cae0] focus:border-[#00cae0] outline-none"
            />
            <span className="text-zinc-500">s</span>
          </label>

          <label className="flex items-center gap-1 text-zinc-400 pl-2 border-l border-[#26262a]">
            <Clock className="w-3 h-3 text-zinc-500 hidden sm:inline" />
            <span>Tổng:</span>
            <input
              type="number"
              min={3}
              max={120}
              value={totalDuration}
              onChange={(e) => setTotalDuration(Math.max(1, parseFloat(e.target.value) || 10))}
              className="w-12 bg-[#111113] border border-[#2c2c32] rounded px-1.5 py-0.5 text-center font-mono text-zinc-200 focus:border-[#00cae0] outline-none"
            />
            <span className="text-zinc-500">s</span>
          </label>
        </div>
      </div>

      {/* Multi-Track Area */}
      <div className="flex-1 flex flex-col bg-[#111113] relative overflow-hidden">
        {/* Time Ruler Row */}
        <div className="h-6 shrink-0 flex border-b border-[#26262a] bg-[#141416]">
          <div className="w-24 sm:w-32 shrink-0 border-r border-[#26262a] px-2.5 flex items-center text-[10px] font-mono text-zinc-500">
            00:00.0
          </div>
          <div
            ref={laneRef}
            onMouseDown={handleRulerMouseDown}
            className="flex-1 relative cursor-pointer"
          >
            {ticks.map((t) => (
              <div
                key={t}
                className="absolute top-0 bottom-0 flex flex-col justify-between pointer-events-none"
                style={{
                  left: `${t * 100}%`,
                  transform: t === 1 ? 'translateX(-100%)' : t === 0 ? 'none' : 'translateX(-50%)'
                }}
              >
                <span className="text-[9px] font-mono text-zinc-500 px-1 pt-0.5">
                  {(t * totalDuration).toFixed(1)}s
                </span>
                <div className="w-px h-1.5 bg-zinc-700 mx-auto" />
              </div>
            ))}
          </div>
        </div>

        {/* Tracks Container with Playhead Overlay */}
        <div className="flex-1 flex flex-col relative">
          {/* Track 1: Caption Track */}
          <div className="flex-1 flex border-b border-[#222226] min-h-[44px]">
            <div className="w-24 sm:w-32 shrink-0 border-r border-[#26262a] bg-[#141416] px-2.5 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-[#00cae0] shrink-0" />
              <span className="text-[11px] font-medium text-zinc-300 truncate">Caption</span>
            </div>

            <div
              onMouseDown={handleRulerMouseDown}
              className="flex-1 relative flex items-center cursor-pointer"
            >
              {/* Draggable & Trimmable Caption Clip */}
              <div
                onMouseDown={(e) => startClipDrag(e, 'move')}
                style={{
                  left: `${startPercent}%`,
                  width: `${activeWidthPercent}%`
                }}
                className="absolute h-8 bg-[#00cae0]/20 hover:bg-[#00cae0]/25 border border-[#00cae0] rounded flex items-center justify-between overflow-hidden cursor-grab active:cursor-grabbing group transition-colors"
                title="Kéo để di chuyển vị trí, hoặc kéo 2 đầu để chỉnh thời lượng"
              >
                {/* Left Trim Handle */}
                <div
                  onMouseDown={(e) => startClipDrag(e, 'trim-left')}
                  className="w-2 h-full bg-[#00cae0]/60 group-hover:bg-[#00cae0] cursor-ew-resize shrink-0 flex items-center justify-center"
                >
                  <div className="w-0.5 h-3 bg-black/50 rounded-full" />
                </div>

                {/* Clip Label */}
                <div className="flex-1 px-2 min-w-0 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-white truncate">
                    {captionText || 'Caption'}
                  </span>
                  <span className="text-[9px] font-mono text-[#00cae0] shrink-0 hidden sm:inline">
                    {startTime}s - {endTime.toFixed(1)}s
                  </span>
                </div>

                {/* Right Trim Handle */}
                <div
                  onMouseDown={(e) => startClipDrag(e, 'trim-right')}
                  className="w-2 h-full bg-[#00cae0]/60 group-hover:bg-[#00cae0] cursor-ew-resize shrink-0 flex items-center justify-center"
                >
                  <div className="w-0.5 h-3 bg-black/50 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Track 2: Video Nền Track */}
          <div className="flex-1 flex min-h-[40px]">
            <div className="w-24 sm:w-32 shrink-0 border-r border-[#26262a] bg-[#141416] px-2.5 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="text-[11px] font-medium text-zinc-300 truncate">Video nền</span>
            </div>

            <div
              onMouseDown={handleRulerMouseDown}
              className="flex-1 relative flex items-center px-0.5 cursor-pointer"
            >
              <div className="w-full h-7 rounded bg-[#1b202e] border border-[#2d364d] flex items-center px-2.5">
                <span className="text-[10px] font-medium text-indigo-200/80 truncate">
                  {hasVideo ? videoFileName || 'Video nền đã tải' : 'Nền mặc định (Gradient Studio)'}
                </span>
              </div>
            </div>
          </div>

          {/* Playhead Line Overlay (aligned to the right track area) */}
          <div className="absolute inset-y-0 left-24 sm:left-32 right-0 pointer-events-none">
            <div
              className="absolute top-[-24px] bottom-0 w-px bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]"
              style={{ left: `${playheadPercent}%` }}
            >
              {/* CapCut Playhead Top Handle */}
              <div className="w-2.5 h-3 bg-white -translate-x-1/2 rounded-t-sm clip-playhead flex items-end justify-center">
                <div className="w-1.5 h-1.5 bg-white rotate-45 translate-y-0.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
