'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SESSION_KEY = 'agent_cloud_video_intro_seen_v2';

interface CinematicIntroProps {
  replayTrigger: number;
  startWithSound?: boolean;
}

export default function CinematicIntro({
  replayTrigger,
  startWithSound = false,
}: CinematicIntroProps) {
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  // Auto-open muted on first visit (browsers block unmuted autoplay without click)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      seen = false;
    }
    if (!seen) {
      setMuted(true);
      setOpen(true);
    }
  }, []);

  // Open with sound when triggered by explicit user click
  useEffect(() => {
    if (replayTrigger > 0) {
      setMuted(!startWithSound);
      setOpen(true);
    }
  }, [replayTrigger, startWithSound]);

  // Sync video playback when modal opens
  useEffect(() => {
    if (!open) return;
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.muted = muted;
      v.play().catch(() => {
        // Fallback to muted playback if browser still blocks unmuted play
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      });
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, muted, dismiss]);

  const enableSoundFromStart = () => {
    const v = videoRef.current;
    setMuted(false);
    if (v) {
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="研究Agent的云 有声个人自我介绍大片"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#04060B]/95 text-pearl backdrop-blur-xl"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-black/50 px-5 py-3.5 sm:px-8">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-slateText">
              <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#34D399]" />
              <span className="text-pearl font-semibold">研究Agent的云</span>
              <span className="hidden sm:inline text-white/25">/</span>
              <span className="hidden sm:inline">有声个人介绍大片</span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={enableSoundFromStart}
                className="rounded-full border border-skyGlow/40 bg-skyGlow/15 px-3 py-1.5 text-xs font-medium text-skyGlow transition hover:bg-skyGlow/25"
              >
                {muted ? '🔊 开启声音重播' : '↻ 从头播放'}
              </button>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-pearl/90 transition hover:border-skyGlow/60 hover:bg-skyGlow/15"
              >
                进入主站 ✕
              </button>
            </div>
          </div>

          {/* Center 16:9 Cinema Stage */}
          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8">
            <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-skyGlow/30 bg-black shadow-[0_30px_90px_-20px_rgba(56,189,248,0.28)]">
              <video
                ref={videoRef}
                src="/videos/agent-cloud-intro.mp4"
                playsInline
                controls
                muted={muted}
                onEnded={dismiss}
                className="aspect-video w-full bg-black object-contain"
              />

              {muted && (
                <div className="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center px-4">
                  <button
                    type="button"
                    onClick={enableSoundFromStart}
                    className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-skyGlow to-iris px-5 py-2.5 text-sm font-semibold text-obsidian shadow-cloud transition hover:scale-105"
                  >
                    <span>🔊 点击开启声音 · 完整收听自我介绍</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom hint */}
          <div className="border-t border-white/10 bg-black/50 px-5 py-3 text-center font-mono text-[11px] text-slateText">
            播放完毕将自动进入「研究Agent的云」主页 · 随时可按 ESC 或右上角跳过
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
