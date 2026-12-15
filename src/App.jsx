import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import LeftSidebar from './components/LeftSidebar';
import VideoPreview from './components/VideoPreview';
import Timeline from './components/Timeline';
import ControlPanel from './components/ControlPanel';
import CanvasExporter from './components/CanvasExporter';
import { exportVideoTrack } from './utils/exportVideo';
import defaultAvatar from './assets/quanggck.png';

const DEFAULT_CONFIG = {
  presetId: 'music_playing',
  captionText: 'Music Playing:',
  fontFamily: 'Oswald',
  fontSize: 48,
  fontWeight: '700',
  lineHeight: 1.15,
  textAlign: 'center',
  textColor: '#000000',
  textGlow: false,
  textStrokeWidth: 0,
  textStrokeColor: '#ffffff',

  // Frame Style & Border
  frameStyle: 'splitBracket', // 'classic' | 'splitBracket'
  bracketMode: '2corners', // '2corners' | '4corners'
  borderColor: '#0066ff',
  borderWidth: 10,
  borderRadius: 0,
  bgColor: 'transparent',
  bgType: 'solid',
  bannerWidth: 560,
  bannerHeight: 140,

  // Positioning
  posX: 20,
  posY: 35,
  scale: 1,

  // Avatar (default image from src/assets/quanggck.png)
  showAvatar: false,
  avatarSrc: defaultAvatar,
  avatarShape: 'circle',
  avatarSize: 150,
  avatarBorderColor: '#0066ff',
  avatarBorderWidth: 4,
  avatarOverlap: 50,

  // Animations (Fade, Bounce, Glitch, Split, Fold)
  entranceAnimation: 'split',
  exitAnimation: 'fold',
  entranceSpeed: 0.8,
  exitSpeed: 0.6,

  // Video & Timing
  videoUrl: null,
  totalDuration: 10,
  startTime: 0,
  duration: 8
};

export default function App() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [videoFileName, setVideoFileName] = useState('');

  // Playback & Canvas Refs
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const avatarImgRef = useRef(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Exporter State
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportResult, setExportResult] = useState(null);
  const [exportError, setExportError] = useState(null);

  const exportControllerRef = useRef(null);

  // CapCut-style Spacebar Play/Pause shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        e.preventDefault();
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
          setIsPlaying((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, config.videoUrl]);

  const handleResetConfig = () => {
    setConfig((prev) => ({
      ...DEFAULT_CONFIG,
      videoUrl: prev.videoUrl,
      avatarSrc: prev.avatarSrc || defaultAvatar
    }));
  };

  // Video Upload
  const handleVideoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoFileName(file.name);
      setConfig((prev) => ({ ...prev, videoUrl: url }));
      if (videoRef.current) {
        videoRef.current.onloadedmetadata = () => {
          if (videoRef.current.duration) {
            setConfig((prev) => ({
              ...prev,
              totalDuration: Math.round(videoRef.current.duration)
            }));
          }
        };
      }
    }
  };

  const handleClearVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
    }
    setIsPlaying(false);
    setVideoFileName('');
    setConfig((prev) => ({ ...prev, videoUrl: null }));
  };

  // Avatar Upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setConfig((prev) => ({ ...prev, avatarSrc: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Quick Animation Preview Trigger
  const triggerAnimationPreview = () => {
    if (videoRef.current && config.videoUrl) {
      videoRef.current.currentTime = config.startTime;
      if (!isPlaying) {
        videoRef.current.play().catch(() => {});
      }
    }
    setCurrentTime(config.startTime);
    setIsPlaying(true);
  };

  // Export Action
  const handleStartExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    setExportResult(null);
    setExportError(null);

    const controller = await exportVideoTrack({
      canvasRef,
      videoRef,
      avatarImgRef,
      config,
      onProgress: (percent) => setExportProgress(percent),
      onComplete: (result) => {
        setIsExporting(false);
        setExportResult(result);
        exportControllerRef.current = null;
      },
      onError: (err) => {
        setIsExporting(false);
        setExportError(err.message || 'Lỗi khi xuất video');
        exportControllerRef.current = null;
      }
    });

    exportControllerRef.current = controller;
  };

  const handleCloseExportModal = () => {
    if (isExporting && exportControllerRef.current) {
      exportControllerRef.current.cancel();
      exportControllerRef.current = null;
    }
    setIsExporting(false);
    setExportResult(null);
    setExportError(null);
  };

  return (
    <div className="min-h-screen lg:h-screen bg-[#0d0d0f] text-zinc-100 flex flex-col lg:overflow-hidden">
      {/* Top CapCut Header */}
      <Header
        onExport={handleStartExport}
        isExporting={isExporting}
        onResetConfig={handleResetConfig}
      />

      {/* Upper 3-Pane CapCut Studio Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 lg:overflow-hidden">
        {/* Left: Media & Presets */}
        <LeftSidebar
          config={config}
          setConfig={setConfig}
          onVideoUpload={handleVideoUpload}
          onAvatarUpload={handleAvatarUpload}
          videoFileName={videoFileName}
          onClearVideo={handleClearVideo}
        />

        {/* Center: Player */}
        <VideoPreview
          canvasRef={canvasRef}
          videoRef={videoRef}
          avatarImgRef={avatarImgRef}
          config={config}
          currentTime={currentTime}
          setCurrentTime={setCurrentTime}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          onVideoUpload={handleVideoUpload}
          onTriggerAnimationPreview={triggerAnimationPreview}
        />

        {/* Right: Inspector */}
        <ControlPanel
          config={config}
          setConfig={setConfig}
          onTriggerAnimationPreview={triggerAnimationPreview}
          onAvatarUpload={handleAvatarUpload}
        />
      </div>

      {/* Bottom: Multi-Track CapCut Timeline */}
      <Timeline
        currentTime={currentTime}
        setCurrentTime={setCurrentTime}
        totalDuration={config.totalDuration}
        setTotalDuration={(val) => setConfig((prev) => ({ ...prev, totalDuration: val }))}
        startTime={config.startTime}
        setStartTime={(val) => setConfig((prev) => ({ ...prev, startTime: val }))}
        duration={config.duration}
        setDuration={(val) => setConfig((prev) => ({ ...prev, duration: val }))}
        videoRef={videoRef}
        captionText={config.captionText}
        videoFileName={videoFileName}
        hasVideo={Boolean(config.videoUrl)}
      />

      {/* Export Modal */}
      <CanvasExporter
        isExporting={isExporting}
        progressPercent={exportProgress}
        exportResult={exportResult}
        error={exportError}
        onClose={handleCloseExportModal}
      />
    </div>
  );
}
