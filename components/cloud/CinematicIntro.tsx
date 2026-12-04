'use client';

import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SESSION_KEY = 'agent_cloud_intro_seen_v1';
const TOTAL_MS = 4900;

interface CinematicIntroProps {
  replayTrigger: number;
}

const SCENES = [
  { id: 0, start: 0, end: 1250 },
  { id: 1, start: 1250, end: 2650 },
  { id: 2, start: 2650, end: 3900 },
  { id: 3, start: 3900, end: TOTAL_MS },
];

export default function CinematicIntro({ replayTrigger }: CinematicIntroProps) {
  const [open, setOpen] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage failure
    }
  }, []);

  // Auto-play on first visit (respects prefers-reduced-motion)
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
      setElapsed(0);
      setOpen(true);
    }
  }, []);

  // Replay on user click
  useEffect(() => {
    if (replayTrigger > 0) {
      setElapsed(0);
      setOpen(true);
    }
  }, [replayTrigger]);

  // High-precision playback clock
  useEffect(() => {
    if (!open) return;
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const dt = now - start;
      if (dt >= TOTAL_MS) {
        setElapsed(TOTAL_MS);
        dismiss();
        return;
      }
      setElapsed(dt);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, dismiss]);

  const activeScene = SCENES.findIndex((s) => elapsed >= s.start && elapsed < s.end);
  const scene = activeScene === -1 ? 3 : activeScene;
  const progress = Math.min(100, (elapsed / TOTAL_MS) * 100);
  const sec = (elapsed / 1000).toFixed(2).padStart(5, '0');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="研究Agent的云 个人介绍开场动效"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#04060B] text-pearl select-none overflow-hidden"
        >
          {/* Ambient glow layer */}
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              animate={{
                scale: [1, 1.18, 1.06],
                opacity: [0.28, 0.48, 0.32],
              }}
              transition={{ duration: 4.5, ease: 'easeInOut' }}
              className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,rgba(129,140,248,0.18)_42%,transparent_72%)] blur-3xl"
            />
            <div className="cloud-grid-bg absolute inset-0 opacity-60" />
          </div>

          {/* Top cinematic letterbox bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-black/50 px-5 py-3.5 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-slateText">
              <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#34D399]" />
              <span className="text-pearl/90">AGENT CLOUD</span>
              <span className="hidden sm:inline text-white/25">/</span>
              <span className="hidden sm:inline">INTRO REEL · 2026</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[11px] tabular-nums text-skyGlow/80">
                00:{sec}s
              </span>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-pearl/90 transition hover:border-skyGlow/60 hover:bg-skyGlow/15"
              >
                跳过片头 ✕
              </button>
            </div>
          </div>

          {/* Center kinetic stage */}
          <div className="relative z-10 flex flex-1 items-center justify-center px-6">
            <AnimatePresence mode="wait">
              {scene === 0 && (
                <motion.div
                  key="scene-0"
                  initial={{ opacity: 0, y: 26, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 1.04 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center max-w-4xl"
                >
                  <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.42em] text-skyGlow">
                    INTRODUCING · AI BUILDER
                  </p>
                  <h2 className="mt-5 font-hans text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gradient-cloud leading-[1.12]">
                    你好，我是研究Agent的云
                  </h2>
                  <p className="mt-5 font-mono text-sm sm:text-base tracking-[0.2em] text-slateText">
                    杜亮宽 · 风云 · OLANDO · 北京
                  </p>
                </motion.div>
              )}

              {scene === 1 && (
                <motion.div
                  key="scene-1"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-4xl"
                >
                  <p className="text-center font-mono text-xs uppercase tracking-[0.35em] text-iris mb-6">
                    PROOF OF WORK · 真实交付战绩
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:gap-5">
                    {[
                      { num: '3.68万+', sub: 'DSH Desktop GitHub Stars · 日活过万' },
                      { num: '3 段实战', sub: '精英座 FDE · 北大医学部 · 美团 Agent' },
                      { num: '550+ / 100+', sub: '京西智谷 OpenClaw 峰会报名与到场' },
                      { num: '48 小时', sub: '京东 Aidol 硬件原型 · DemoShow 爆灯' },
                    ].map((item, idx) => (
                      <motion.div
                        key={item.num}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08, duration: 0.32 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-md"
                      >
                        <div className="font-hans text-2xl sm:text-4xl font-bold text-gradient-accent">
                          {item.num}
                        </div>
                        <div className="mt-2 text-xs sm:text-sm text-slateText leading-relaxed">
                          {item.sub}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {scene === 2 && (
                <motion.div
                  key="scene-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 max-w-3xl"
                >
                  <div className="relative h-32 w-32 sm:h-44 sm:w-44 shrink-0 overflow-hidden rounded-3xl border border-skyGlow/40 shadow-cloud">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/du-fengyun-portrait.jpg"
                      alt="杜亮宽（研究Agent的云）"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="font-mono text-xs tracking-[0.28em] text-mint uppercase">
                      FROM IDEA TO SHIPPED AGENT
                    </div>
                    <h2 className="mt-3 font-hans text-2xl sm:text-4xl font-bold leading-snug text-pearl">
                      不止聊趋势，
                      <br />
                      亲手把 AI 做成能跑、能交付的系统。
                    </h2>
                    <p className="mt-3 text-xs sm:text-sm text-slateText">
                      OpenClaw · Vibe Coding · 多平台 VOC · 开源社区 · 企业实训
                    </p>
                  </div>
                </motion.div>
              )}

              {scene === 3 && (
                <motion.div
                  key="scene-3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-skyGlow/35 bg-skyGlow/10 px-4 py-1.5 font-mono text-xs tracking-[0.25em] text-skyGlow">
                    <span className="h-2 w-2 rounded-full bg-skyGlow animate-pulse" />
                    ENTER WORKSPACE
                  </div>
                  <div className="mt-5 font-hans text-4xl sm:text-6xl font-bold tracking-tight text-gradient-cloud">
                    研究Agent的云
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom letterbox progress bar */}
          <div className="relative z-10 border-t border-white/10 bg-black/50 px-5 py-3.5 backdrop-blur-md sm:px-8">
            <div className="flex items-center justify-between text-[11px] font-mono text-slateText mb-2">
              <span>SCENE 0{scene + 1} / 04</span>
              <span>点击右上角或按 ESC 可随时跳过</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-skyGlow via-iris to-mint transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
