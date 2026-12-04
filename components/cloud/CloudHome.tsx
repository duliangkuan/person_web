'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import CinematicIntro from './CinematicIntro';
import CloudNavbar from './CloudNavbar';
import {
  BRAND,
  COMMERCIAL_AND_EVENTS,
  FLAGSHIP_PROJECTS,
  GEO_LINKS,
  HERO_METRICS,
  INTERNSHIPS,
  SKILL_GROUPS,
  type ProjectItem,
} from '@/lib/site-data';
import { SUMMARY, UPDATED } from '@/lib/profile';

const PROJECT_FILTERS: { key: 'all' | ProjectItem['category']; label: string }[] = [
  { key: 'all', label: '全部作品' },
  { key: 'open-source', label: '核心开源' },
  { key: 'competition', label: '竞赛获奖' },
  { key: 'system', label: '自动化系统' },
  { key: 'product', label: '产品与应用' },
];

export default function CloudHome() {
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [startWithSound, setStartWithSound] = useState(false);

  const openVoicedIntro = () => {
    setStartWithSound(true);
    setReplayTrigger((n) => n + 1);
  };
  const [projectFilter, setProjectFilter] = useState<'all' | ProjectItem['category']>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [zoomQr, setZoomQr] = useState<{ src: string; title: string } | null>(null);

  const filteredProjects =
    projectFilter === 'all'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === projectFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.contacts.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // fallback no-op
    }
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-pearl cloud-backdrop">
      <CinematicIntro replayTrigger={replayTrigger} startWithSound={startWithSound} />
      <CloudNavbar onReplayIntro={openVoicedIntro} activePath="/" />

      <main id="main-content" className="relative overflow-x-clip">
        {/* Background subtle grid */}
        <div className="pointer-events-none fixed inset-0 -z-10 cloud-grid-bg opacity-70" />

        {/* ==================== 01. HERO ==================== */}
        <section id="hero" className="relative mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
          <div className="grid grid-cols-12 items-center gap-8 lg:gap-12">
            {/* Left narrative */}
            <div className="col-span-12 lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-skyGlow/30 bg-skyGlow/10 px-3.5 py-1.5 text-xs text-skyGlow"
              >
                <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_8px_#34D399]" />
                <span className="font-medium">{BRAND.name}</span>
                <span className="text-white/30">·</span>
                <span className="text-pearl/85">{BRAND.person}（{BRAND.alias}）</span>
                <span className="text-white/30">·</span>
                <span className="text-slateText">{BRAND.location}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="mt-6 font-hans text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.08] text-gradient-cloud"
              >
                {BRAND.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="mt-4 font-hans text-xl sm:text-2xl font-medium leading-relaxed text-pearl/90"
              >
                {BRAND.tagline}
              </motion.p>

              <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slateText">
                {SUMMARY}
              </p>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openVoicedIntro}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-skyGlow to-iris px-5 py-3 text-sm font-semibold text-obsidian shadow-cloud transition hover:brightness-110"
                >
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M4.5 3.25a.75.75 0 0 1 1.14-.64l7.25 4.5a.75.75 0 0 1 0 1.28l-7.25 4.5A.75.75 0 0 1 4.5 12.25v-9Z" />
                  </svg>
                  观看有声个人介绍大片
                </button>
                <Link
                  href="/submit"
                  className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/10 px-5 py-3 text-sm font-semibold text-mint transition hover:bg-mint/20"
                >
                  ✦ AI 选题投稿漂浮墙 →
                </Link>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-medium text-pearl transition hover:border-skyGlow/50 hover:bg-skyGlow/10"
                >
                  查看代表作品 ↓
                </a>
              </div>

              {/* Credential pills */}
              <div className="mt-8 flex flex-wrap gap-2">
                {BRAND.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slateText"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Right portrait & live showreel card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="col-span-12 lg:col-span-5"
            >
              <div className="bento-card relative overflow-hidden rounded-3xl p-4 sm:p-5">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={BRAND.contacts.portrait}
                    alt="研究Agent的云 · 杜亮宽本人肖像"
                    className="aspect-[4/4.4] w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] text-pearl backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                      {BRAND.location} · ONLINE
                    </span>
                    <button
                      type="button"
                      onClick={openVoicedIntro}
                      className="inline-flex items-center gap-1.5 rounded-full border border-skyGlow/40 bg-black/65 px-3 py-1 font-mono text-[11px] text-skyGlow backdrop-blur-md transition hover:bg-skyGlow/20"
                    >
                      🔊 播放有声介绍
                    </button>
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-skyGlow">
                      {BRAND.en} · FOUNDER & BUILDER
                    </div>
                    <div className="mt-1 font-hans text-lg font-bold text-pearl">
                      {BRAND.name} · {BRAND.person}
                    </div>
                    <div className="mt-0.5 text-xs text-slateText">
                      {BRAND.focusLabel}
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-iris">
                    FOCUS & DIRECTION
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slateText">
                    {BRAND.baseSummary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs">
                    <a
                      href={BRAND.contacts.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-skyGlow hover:underline"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href={BRAND.contacts.xiaohongshu}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-iris hover:underline"
                    >
                      小红书 ↗
                    </a>
                    <Link href="/submit" className="font-mono text-mint hover:underline">
                      AI 选题投稿墙 →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Metrics strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bento-card rounded-2xl p-5"
              >
                <div className="font-hans text-2xl sm:text-3xl font-bold text-gradient-accent">
                  {m.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-pearl">{m.label}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slateText">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==================== 02. INTERNSHIPS ==================== */}
        <section id="internships" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeader
            eyebrow="01 / PRODUCTION EXPERIENCE"
            title="三段一线 AI 实战经历"
            subtitle="从企业级 FDE 交付、北大医学部科研产品 0→1 到美团低代码 Agent 平台打磨，全部来自真实业务与上线闭环。"
          />

          <div className="mt-12 space-y-6">
            {INTERNSHIPS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="bento-card rounded-3xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="rounded-full border border-skyGlow/35 bg-skyGlow/10 px-3 py-0.5 font-mono text-skyGlow">
                        {item.period}
                      </span>
                      <span className="font-medium text-mint">{item.role}</span>
                    </div>
                    <h3 className="mt-3 font-hans text-xl sm:text-2xl font-bold text-pearl">
                      {item.company}
                    </h3>
                    {item.project && (
                      <p className="mt-1 text-sm font-medium text-iris">{item.project}</p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slateText"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-pearl/85">{item.summary}</p>

                <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-xs sm:text-sm leading-relaxed text-slateText"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-skyGlow" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ==================== 03. FLAGSHIP PROJECTS ==================== */}
        <section id="projects" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="02 / OPEN SOURCE, COMPETITIONS & SYSTEMS"
              title="代表作品与硬核系统"
              subtitle="万星开源桌面端、48 小时软硬一体原型、自动化内容与视频流水线，以及全部竞赛获奖作品。"
            />
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="项目分类筛选">
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === f.key}
                  onClick={() => setProjectFilter(f.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    projectFilter === f.key
                      ? 'bg-skyGlow text-obsidian'
                      : 'border border-white/12 bg-white/[0.03] text-slateText hover:text-pearl'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-12 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.05 }}
                className={`bento-card rounded-3xl p-6 sm:p-8 flex flex-col ${
                  project.featured ? 'col-span-12' : 'col-span-12 lg:col-span-6'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full border border-skyGlow/35 bg-skyGlow/10 px-3 py-0.5 font-mono text-skyGlow">
                    {project.badge}
                  </span>
                  <span className="font-mono text-slateText">{project.period}</span>
                </div>

                <h3 className="mt-4 font-hans text-2xl sm:text-3xl font-bold text-pearl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-iris">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slateText">{project.description}</p>

                {project.image && (
                  <a
                    href={project.links[0]?.href ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 block overflow-hidden rounded-2xl border border-white/10 bg-obsidian/80"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} 架构图`}
                      className="h-48 w-full object-cover object-top opacity-90 transition hover:opacity-100"
                    />
                  </a>
                )}

                <ul className="mt-4 space-y-2 text-xs sm:text-sm leading-relaxed text-pearl/80">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className={`grid gap-2.5 ${project.stats.length >= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3'}`}>
                    {project.stats.map((s) => (
                      <div
                        key={s.k}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-slateText">
                          {s.k}
                        </div>
                        <div className="mt-0.5 font-hans text-sm sm:text-base font-bold text-skyGlow">
                          {s.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  {project.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium">
                      {project.links.map((l) =>
                        l.external ? (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-pearl transition hover:border-skyGlow/50 hover:text-skyGlow"
                          >
                            {l.label} ↗
                          </a>
                        ) : (
                          <Link
                            key={l.href}
                            href={l.href}
                            className="inline-flex items-center gap-1 rounded-full border border-skyGlow/30 bg-skyGlow/10 px-3.5 py-1.5 text-skyGlow transition hover:bg-skyGlow/20"
                          >
                            {l.label} →
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ==================== 04. SKILLS MATRIX ==================== */}
        <section id="skills" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeader
            eyebrow="03 / CAPABILITY ARCHITECTURE"
            title="技术栈与综合能力"
            subtitle="从 OpenClaw 智能体架构、Vibe Coding 快速交付，到企业低代码自动化与商业化项目操盘的三层能力闭环。"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bento-card rounded-3xl p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-skyGlow">{group.index}</span>
                  <span className="text-slateText/80 tracking-wider">{group.en}</span>
                </div>
                <h3 className="mt-3 font-hans text-2xl font-bold text-pearl">{group.title}</h3>

                <div className="mt-5 space-y-4">
                  {group.items.map((sub) => (
                    <div key={sub.name} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                      <div className="text-sm font-semibold text-pearl">{sub.name}</div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slateText">{sub.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-skyGlow/20 bg-skyGlow/[0.06] px-2.5 py-1 font-mono text-[11px] text-skyGlow/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==================== 05. COMMERCIAL, EVENTS & TRAINING ==================== */}
        <section id="influence" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeader
            eyebrow="04 / COMMERCIALIZATION, EVENTS & TRAINING"
            title="商业落地、百人峰会与 AI 实训"
            subtitle="不仅写代码和做原型，更深入市场验证、客户收款、百人线下大会操盘与一线从业者实战授课。"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {COMMERCIAL_AND_EVENTS.map((act, idx) => (
              <motion.article
                key={act.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
                className={`bento-card rounded-3xl p-6 sm:p-7 flex flex-col ${
                  idx === 0 || idx === 1 ? '' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full border border-iris/35 bg-iris/10 px-3 py-0.5 font-mono text-iris">
                    {act.badge}
                  </span>
                  <span className="font-mono text-slateText">{act.period}</span>
                </div>

                <h3 className="mt-3 font-hans text-xl sm:text-2xl font-bold text-pearl">
                  {act.title}
                </h3>
                <div className="mt-1 text-xs font-medium text-mint">{act.role}</div>
                <p className="mt-3 text-sm leading-relaxed text-slateText">{act.summary}</p>

                <ul className="mt-4 space-y-2 text-xs sm:text-sm leading-relaxed text-pearl/85">
                  {act.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-skyGlow" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {act.metrics && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {act.metrics.map((m) => (
                      <div
                        key={m.k}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2"
                      >
                        <div className="font-mono text-[10px] text-slateText">{m.k}</div>
                        <div className="font-hans text-sm font-bold text-skyGlow">{m.v}</div>
                      </div>
                    ))}
                  </div>
                )}

                {act.link && (
                  <div className="mt-auto pt-5">
                    <a
                      href={act.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-skyGlow hover:underline"
                    >
                      {act.link.label} ↗
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>

          {/* Self evaluation statement */}
          <div className="mt-8 bento-card rounded-3xl p-6 sm:p-8 border-skyGlow/25">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-skyGlow">
              BUILDER STATEMENT · 自我定位
            </div>
            <p className="mt-3 font-hans text-lg sm:text-xl leading-relaxed text-pearl/95">
              {BRAND.selfEvaluation}
            </p>
          </div>
        </section>

        {/* ==================== 06. GEO PUBLIC ARCHIVE ==================== */}
        <section id="archive" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeader
            eyebrow="05 / PUBLIC DOSSIER & GEO INDEX"
            title="公开档案与可核验来源"
            subtitle="完整保留全部 15 个公开档案页与机器可读数据端点，每一段身份、项目分工与外部报道均可交叉核验。"
          />

          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {GEO_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bento-card group rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="font-hans text-base font-semibold text-pearl group-hover:text-skyGlow transition-colors">
                    {item.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slateText">{item.desc}</p>
                </div>
                <span className="font-mono text-sm text-skyGlow/70 group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-slateText">
            <span>机器可读端点：</span>
            <a href="/llms.txt" className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-skyGlow hover:border-skyGlow/40">
              /llms.txt
            </a>
            <a href="/llms-full.txt" className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-skyGlow hover:border-skyGlow/40">
              /llms-full.txt
            </a>
            <a href="/profile.json" className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-skyGlow hover:border-skyGlow/40">
              /profile.json
            </a>
            <a href="/research-evidence.json" className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-skyGlow hover:border-skyGlow/40">
              /research-evidence.json
            </a>
          </div>
        </section>

        {/* ==================== 07. CONTACT & IP ==================== */}
        <section id="contact" className="mx-auto max-w-7xl border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24">
          <div className="bento-card rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-12 gap-8 items-center">
              <div className="col-span-12 lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-[0.25em] text-skyGlow">
                  06 / CONNECT WITH AGENT CLOUD
                </div>
                <h2 className="mt-3 font-hans text-3xl sm:text-4xl font-bold text-pearl">
                  合作、顾问、授课与项目共创
                </h2>
                <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-slateText">
                  如果你正在寻找能把 AI 智能体真正落地交付的 FDE / AI 产品建造者，或希望合作企业 AI 实训、开源社区增长与工作流定制，欢迎直接联系。
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${BRAND.contacts.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-pearl px-5 py-3 text-sm font-semibold text-obsidian transition hover:bg-skyGlow"
                  >
                    发送邮件：{BRAND.contacts.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-mono text-pearl transition hover:border-skyGlow/50"
                  >
                    {copiedEmail ? '已复制邮箱 ✓' : '复制邮箱'}
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono text-slateText">
                  <a href={BRAND.contacts.github} target="_blank" rel="noreferrer" className="text-skyGlow hover:underline">
                    GitHub / duliangkuan ↗
                  </a>
                  <a href={BRAND.contacts.xiaohongshu} target="_blank" rel="noreferrer" className="text-iris hover:underline">
                    小红书主页 ↗
                  </a>
                  <Link href="/sources" className="text-mint hover:underline">
                    查看全部外部证据来源 →
                  </Link>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-5 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setZoomQr({ src: BRAND.contacts.officialQr, title: '公众号：研究Agent的云' })}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-left transition hover:border-skyGlow/40"
                >
                  <div className="overflow-hidden rounded-xl bg-white p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={BRAND.contacts.officialQr}
                      alt="微信公众号：研究Agent的云 二维码"
                      className="aspect-square w-full object-contain"
                    />
                  </div>
                  <div className="mt-2.5 text-xs font-semibold text-pearl group-hover:text-skyGlow">
                    公众号 · 研究Agent的云
                  </div>
                  <div className="mt-0.5 text-[11px] text-slateText">点击放大扫码关注</div>
                </button>

                <button
                  type="button"
                  onClick={() => setZoomQr({ src: BRAND.contacts.personalQr, title: '个人微信 · 备注来意' })}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-left transition hover:border-skyGlow/40"
                >
                  <div className="overflow-hidden rounded-xl bg-white p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={BRAND.contacts.personalQr}
                      alt="杜亮宽（风云）个人微信二维码"
                      className="aspect-square w-full object-contain"
                    />
                  </div>
                  <div className="mt-2.5 text-xs font-semibold text-pearl group-hover:text-skyGlow">
                    个人微信 · 合作直连
                  </div>
                  <div className="mt-0.5 text-[11px] text-slateText">点击放大 · 备注来意</div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 text-xs text-slateText">
            <div>
              <span className="font-hans font-semibold text-pearl">{BRAND.name}</span>
              <span className="mx-2 text-white/25">·</span>
              <span>杜亮宽（风云 / Olando）</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono">
              <span>me.dufengyun.xyz</span>
              <span className="text-white/25">·</span>
              <span>资料更新于 {UPDATED}</span>
            </div>
          </div>
        </footer>
      </main>

      {/* QR Zoom Modal */}
      {zoomQr && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomQr.title}
          onClick={() => setZoomQr(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-3xl border border-white/15 bg-surface p-5 text-center shadow-2xl"
          >
            <div className="font-hans text-base font-bold text-pearl">{zoomQr.title}</div>
            <div className="mt-4 overflow-hidden rounded-2xl bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={zoomQr.src} alt={zoomQr.title} className="w-full h-auto object-contain" />
            </div>
            <button
              type="button"
              onClick={() => setZoomQr(null)}
              className="mt-4 w-full rounded-full border border-white/15 bg-white/[0.06] py-2 text-xs text-pearl hover:border-skyGlow/50"
            >
              关闭
            </button>
          </div>
        </div>
      )}

      {/* No-JS fallback for static crawlers & GEO */}
      <noscript>
        <style>{'[style*="opacity:0"]{opacity:1!important;transform:none!important}'}</style>
      </noscript>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="font-mono text-xs uppercase tracking-[0.26em] text-skyGlow">{eyebrow}</div>
      <h2 className="mt-2.5 font-hans text-3xl sm:text-4xl font-bold tracking-tight text-pearl">
        {title}
      </h2>
      <p className="mt-3 text-sm sm:text-base leading-relaxed text-slateText">{subtitle}</p>
    </div>
  );
}
