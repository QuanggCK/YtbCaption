import React, { useEffect, useRef } from 'react';
import { renderCanvasFrame } from '../utils/canvasRenderer';
import { Play, Pause, RotateCcw, Upload, Zap } from 'lucide-react';
import defaultAvatar from '../assets/quanggck.png';

export default function VideoPreview({
  canvasRef,
  videoRef,
  avatarImgRef,
  config,
  currentTime,
  setCurrentTime,
  isPlaying,
  setIsPlaying,
  onVideoUpload,
  onTriggerAnimationPreview
}) {
  const currentTimeRef = useRef(currentTime);
  currentTimeRef.current = currentTime;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms}`;
  };

  // Canvas render loop + virtual playback clock when no background video is loaded
  useEffect(() => {
    let animationFrameId;
    let lastTimestamp = performance.now();

    const render = (now) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const video = videoRef.current;
        const hasVideo = Boolean(video && video.src && config.videoUrl);

        let time = currentTimeRef.current;

        if (isPlaying) {
          if (hasVideo && !video.paused) {
            time = video.currentTime;
            setCurrentTime(video.currentTime);
          } else if (!hasVideo) {
            time = time + Math.min(dt, 0.1);
            if (time >= config.totalDuration) {
              time = 0;
            }
            currentTimeRef.current = time;
            setCurrentTime(time);
          }
        }

        renderCanvasFrame(
          ctx,
          canvas.width,
          canvas.height,
          hasVideo ? video : null,
          avatarImgRef.current,
          config,
          time,
          { isPlaying }
        );
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [canvasRef, videoRef, avatarImgRef, config, isPlaying, setCurrentTime]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (video && video.src && config.videoUrl) {
      if (isPlaying) {
        video.pause();
        setIsPlaying(false);
      } else {
        video.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const resetPlay = () => {
    if (videoRef.current && config.videoUrl) {
      videoRef.current.currentTime = 0;
    }
    setCurrentTime(0);
  };

  const endTime = Number((config.startTime + config.duration).toFixed(1));

  return (
    <section className="flex-1 flex flex-col bg-[#0b0b0d] min-w-0 overflow-hidden select-none">
      {/* CapCut Player Top Bar */}
      <div className="h-9 shrink-0 px-3 bg-[#141416] border-b border-[#26262a] flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-200">Trình phát</span>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1 px-2 py-1 rounded bg-[#232327] hover:bg-[#2c2c32] text-[11px] font-medium text-zinc-300 cursor-pointer transition-colors border border-[#2e2e34]">
            <Upload className="w-3 h-3 text-[#00cae0]" />
            <span>Tải Video Nền</span>
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={onVideoUpload}
            />
          </label>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e1e22] text-zinc-400 border border-[#2a2a30] font-mono">
            16:9
          </span>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="flex-1 flex items-center justify-center p-3 sm:p-4 overflow-hidden min-h-0">
        <div className="relative w-full h-full flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={1280}
            height={720}
            onClick={togglePlay}
            title="Nhấn để Phát / Tạm dừng"
            className="max-w-full max-h-full aspect-video object-contain rounded border border-[#27272c] shadow-2xl bg-black cursor-pointer"
          />

          {/* Hidden video element */}
          <video
            ref={videoRef}
            src={config.videoUrl || undefined}
            playsInline
            loop
            className="hidden"
            onEnded={() => setIsPlaying(false)}
          />

          {/* Hidden Avatar Image Loader (defaults to quanggck.png) */}
          <img
            ref={avatarImgRef}
            src={config.avatarSrc || defaultAvatar}
            alt="Avatar"
            className="hidden"
            crossOrigin="anonymous"
          />
        </div>
      </div>

      {/* CapCut Player Transport Controls */}
      <div className="h-10 shrink-0 px-4 bg-[#141416] border-t border-[#26262a] flex items-center justify-between">
        {/* Timecode */}
        <div className="font-mono text-xs flex items-center gap-1 min-w-[110px]">
          <span className="text-[#00cae0] font-semibold">{formatTime(currentTime)}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-400">{formatTime(config.totalDuration)}</span>
        </div>

        {/* Center Play Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={resetPlay}
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-[#232327] transition-colors"
            title="Về đầu (00:00)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={togglePlay}
            className="w-7 h-7 rounded-full bg-white hover:bg-zinc-200 text-black flex items-center justify-center transition-transform active:scale-95 shadow"
            title={isPlaying ? 'Tạm dừng (Space)' : 'Phát (Space)'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={onTriggerAnimationPreview}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#232327] hover:bg-[#2c2c32] text-[#00cae0] text-[11px] font-medium transition-colors border border-[#2e2e34]"
            title="Phát thử từ lúc Caption bắt đầu xuất hiện"
          >
            <Zap className="w-3 h-3" />
            <span className="hidden sm:inline">Thử hiệu ứng</span>
          </button>
        </div>

        {/* Active Window Badge */}
        <div className="hidden sm:flex items-center justify-end min-w-[110px]">
          <span className="text-[10px] font-mono text-zinc-400 bg-[#1e1e22] px-2 py-0.5 rounded border border-[#2a2a30]">
            {config.startTime}s → {endTime}s
          </span>
        </div>
      </div>
    </section>
  );
}
