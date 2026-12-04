'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import CloudNavbar from './CloudNavbar';
import {
  TOPIC_CATEGORIES,
  type TopicCategory,
  type TopicItem,
  type TopicStatus,
} from '@/lib/feishu-topics';

interface TopicFlowPageProps {
  initialItems: TopicItem[];
  initialMode: 'feishu' | 'demo';
}

const STATUS_STYLE: Record<TopicStatus, string> = {
  新投稿: 'border-skyGlow/40 bg-skyGlow/12 text-skyGlow',
  评估中: 'border-iris/40 bg-iris/12 text-iris',
  已入选: 'border-mint/45 bg-mint/12 text-mint',
  已产出: 'border-amber-400/45 bg-amber-400/12 text-amber-300',
};

export default function TopicFlowPage({ initialItems, initialMode }: TopicFlowPageProps) {
  const [items, setItems] = useState<TopicItem[]>(initialItems);
  const [mode, setMode] = useState<'feishu' | 'demo'>(initialMode);
  const [activeCategory, setActiveCategory] = useState<'全部' | TopicCategory>('全部');
  const [viewMode, setViewMode] = useState<'flow' | 'grid'>('flow');
  const [selected, setSelected] = useState<TopicItem | null>(null);
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});

  // Form state
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [category, setCategory] = useState<TopicCategory>('Agent 架构');
  const [author, setAuthor] = useState('');
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Periodic live sync from Feishu Bitable every 30s
  const refreshTopics = async () => {
    setRefreshing(true);
    try {
      const res = await fetch('/api/topics', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.items) && data.items.length > 0) {
          setItems(data.items);
          if (data.mode) setMode(data.mode);
        }
      }
    } catch {
      // keep existing items on transient network error
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      refreshTopics();
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === '全部') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  // Split into 3 flowing lanes
  const lanes = useMemo(() => {
    const source = filtered.length > 0 ? filtered : items;
    const rows: [TopicItem[], TopicItem[], TopicItem[]] = [[], [], []];
    source.forEach((item, idx) => {
      rows[idx % 3].push(item);
    });
    // Ensure each lane has enough cards for smooth infinite marquee
    return rows.map((row, rIdx) => {
      const base = row.length > 0 ? row : source.slice(0, Math.max(1, source.length));
      const minLen = 4;
      const expanded: TopicItem[] = [];
      while (expanded.length < minLen) {
        expanded.push(...base);
      }
      return {
        items: [...expanded, ...expanded],
        trackClass:
          rIdx === 0 ? 'flow-track-left' : rIdx === 1 ? 'flow-track-right' : 'flow-track-fast',
      };
    });
  }, [filtered, items]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (title.trim().length < 4) {
      setFeedback({ type: 'err', msg: '选题标题请至少填写 4 个字，方便大家看懂你的 AI 问题。' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, detail, category, author, contact }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', msg: data.error || '提交失败，请稍后重试。' });
        return;
      }

      const newItem: TopicItem = data.item;
      setItems((prev) => [newItem, ...prev]);
      if (data.mode) setMode(data.mode);
      setTitle('');
      setDetail('');
      setAuthor('');
      setContact('');
      setFeedback({
        type: 'ok',
        msg:
          data.mode === 'feishu'
            ? '投稿成功！已实时写入飞书多维表格，并飞入上方选题漂浮墙。'
            : '投稿成功！已实时飞入上方漂浮墙（待绑定飞书多维表格环境变量后将自动持久化同步）。',
      });
    } catch {
      setFeedback({ type: 'err', msg: '网络异常，请稍后再试。' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = async (item: TopicItem) => {
    if (votedIds[item.id]) return;
    setVotedIds((prev) => ({ ...prev, [item.id]: true }));
    setItems((prev) =>
      prev.map((x) => (x.id === item.id ? { ...x, votes: x.votes + 1 } : x))
    );
    setSelected((prev) => (prev && prev.id === item.id ? { ...prev, votes: prev.votes + 1 } : prev));

    try {
      await fetch('/api/topics', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id }),
      });
    } catch {
      // optimistic UI already updated
    }
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-pearl cloud-backdrop">
      <CloudNavbar activePath="/submit" />

      <main id="main-content" className="relative overflow-x-clip pb-24">
        <div className="pointer-events-none fixed inset-0 -z-10 cloud-grid-bg opacity-70" />

        {/* Top intro header */}
        <section className="mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-8 sm:pt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-mint/35 bg-mint/10 px-3.5 py-1 text-xs text-mint">
                <span className="h-2 w-2 rounded-full bg-mint animate-pulse" />
                <span>
                  {mode === 'feishu'
                    ? '飞书多维表格实时双向同步中'
                    : '漂浮选题星云 · 支持一键接入飞书多维表格'}
                </span>
              </div>
              <h1 className="mt-4 font-hans text-3xl sm:text-5xl font-bold tracking-tight text-gradient-cloud">
                AI 选题投稿 · 漂浮星云墙
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slateText">
                你在用 AI、搭 Agent、做工作流或商业落地时遇到的任何卡点，都可以直接投稿成为「研究Agent的云」的下一期深度拆解选题。提交后实时存入飞书多维表格，并立刻在这里自由流动上墙。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#submit-form"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-skyGlow to-iris px-5 py-2.5 text-sm font-semibold text-obsidian shadow-cloud transition hover:brightness-110"
              >
                ＋ 投稿我的 AI 难题
              </a>
              <button
                type="button"
                onClick={refreshTopics}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-mono text-pearl transition hover:border-skyGlow/50 disabled:opacity-50"
              >
                {refreshing ? '同步中...' : '↻ 刷新同步'}
              </button>
              <div className="inline-flex rounded-full border border-white/12 bg-white/[0.03] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setViewMode('flow')}
                  className={`rounded-full px-3 py-1 transition ${
                    viewMode === 'flow' ? 'bg-skyGlow text-obsidian font-semibold' : 'text-slateText'
                  }`}
                >
                  漂浮流
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`rounded-full px-3 py-1 transition ${
                    viewMode === 'grid' ? 'bg-skyGlow text-obsidian font-semibold' : 'text-slateText'
                  }`}
                >
                  全部列表
                </button>
              </div>
            </div>
          </div>

          {/* Category filter pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {(['全部', ...TOPIC_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat
                    ? 'bg-pearl text-obsidian'
                    : 'border border-white/12 bg-white/[0.03] text-slateText hover:text-pearl'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto font-mono text-xs text-slateText">
              当前上墙：{filtered.length} 个选题
            </span>
          </div>
        </section>

        {/* ==================== FLOATING FLOW WALL ==================== */}
        {viewMode === 'flow' ? (
          <section aria-label="AI 选题自由漂浮流动墙" className="relative py-4">
            <div className="space-y-5">
              {lanes.map((lane, laneIdx) => (
                <div key={laneIdx} className="flow-lane flow-lane-mask overflow-hidden py-2">
                  <div className={`${lane.trackClass} gap-4 px-2`}>
                    {lane.items.map((item, idx) => {
                      const bobClass =
                        (idx + laneIdx) % 3 === 0
                          ? 'float-bob-a'
                          : (idx + laneIdx) % 3 === 1
                            ? 'float-bob-b'
                            : 'float-bob-c';
                      return (
                        <button
                          key={`${laneIdx}-${item.id}-${idx}`}
                          type="button"
                          onClick={() => setSelected(item)}
                          className={`${bobClass} bento-card group w-[300px] sm:w-[340px] shrink-0 rounded-2xl p-4 sm:p-5 text-left`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-mono text-skyGlow/90">{item.category}</span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${STATUS_STYLE[item.status]}`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <h2 className="mt-2.5 font-hans text-base font-bold leading-snug text-pearl group-hover:text-skyGlow transition-colors line-clamp-2">
                            {item.title}
                          </h2>
                          {item.detail && (
                            <p className="mt-2 text-xs leading-relaxed text-slateText line-clamp-2">
                              {item.detail}
                            </p>
                          )}
                          <div className="mt-3.5 flex items-center justify-between text-[11px] text-slateText font-mono">
                            <span>@{item.author}</span>
                            <span className="inline-flex items-center gap-1 text-mint">
                              🔥 {item.votes} 想看
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center font-mono text-[11px] text-slateText">
              鼠标悬停任意轨道可暂停细读 · 点击卡片查看完整背景并「+1 我也想看」
            </p>
          </section>
        ) : (
          <section className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="bento-card group rounded-2xl p-5 text-left flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono text-skyGlow/90">{item.category}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${STATUS_STYLE[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h2 className="mt-3 font-hans text-base font-bold leading-snug text-pearl group-hover:text-skyGlow transition-colors">
                    {item.title}
                  </h2>
                  {item.detail && (
                    <p className="mt-2 text-xs leading-relaxed text-slateText line-clamp-3">
                      {item.detail}
                    </p>
                  )}
                  <div className="mt-auto pt-4 flex items-center justify-between text-[11px] text-slateText font-mono">
                    <span>@{item.author} · {item.createdAt}</span>
                    <span className="text-mint">🔥 {item.votes} 想看</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ==================== SUBMISSION FORM ==================== */}
        <section id="submit-form" className="mx-auto mt-14 max-w-4xl px-5 sm:px-8">
          <div className="bento-card rounded-3xl p-6 sm:p-10">
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-skyGlow">
              SUBMIT YOUR AI QUESTION · 实时同步飞书多维表格
            </div>
            <h2 className="mt-2 font-hans text-2xl sm:text-3xl font-bold text-pearl">
              把你的 AI 难题抛给我，变成下一期实战选题
            </h2>
            <p className="mt-2 text-sm text-slateText">
              提交后会立即写入「研究Agent的云」飞书多维表格，并立刻飞入上方漂浮选题墙。高票选题我会优先拆解写成文章、做成视频或开源成工具。
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label htmlFor="topic-title" className="block text-sm font-medium text-pearl">
                  你想让我研究什么 AI 问题？ <span className="text-skyGlow">*</span>
                </label>
                <input
                  id="topic-title"
                  type="text"
                  required
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如：怎么用 OpenClaw + 飞书多维表格搭建自动日报与客户跟进系统？"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-pearl placeholder:text-slateText/60 focus:border-skyGlow focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-sm font-medium text-pearl">问题分类</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TOPIC_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        category === cat
                          ? 'bg-skyGlow text-obsidian'
                          : 'border border-white/12 bg-white/[0.03] text-slateText hover:text-pearl'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="topic-detail" className="block text-sm font-medium text-pearl">
                  具体场景或卡点描述（选填）
                </label>
                <textarea
                  id="topic-detail"
                  rows={4}
                  maxLength={800}
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder="补充一下你目前的业务场景、试过哪些工具、卡在哪一步，这样我拆解起来更有针对性..."
                  className="mt-2 w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-pearl placeholder:text-slateText/60 focus:border-skyGlow focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="topic-author" className="block text-sm font-medium text-pearl">
                    怎么称呼你（选填，将展示在漂浮卡片上）
                  </label>
                  <input
                    id="topic-author"
                    type="text"
                    maxLength={32}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="默认：匿名云友"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-pearl placeholder:text-slateText/60 focus:border-skyGlow focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="topic-contact" className="block text-sm font-medium text-pearl">
                    微信号 / 邮箱（选填，仅存飞书后台绝不公开）
                  </label>
                  <input
                    id="topic-contact"
                    type="text"
                    maxLength={80}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="选题入选或成片后通知你"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-pearl placeholder:text-slateText/60 focus:border-skyGlow focus:outline-none"
                  />
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    feedback.type === 'ok'
                      ? 'border-mint/40 bg-mint/10 text-mint'
                      : 'border-rose-400/40 bg-rose-400/10 text-rose-300'
                  }`}
                >
                  {feedback.msg}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Link href="/" className="text-xs font-mono text-slateText hover:text-skyGlow">
                  ← 返回「研究Agent的云」主页
                </Link>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-skyGlow to-iris px-7 py-3 text-sm font-semibold text-obsidian shadow-cloud transition hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? '正在飞入星云...' : '提交选题并立刻上墙 ↗'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Topic Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bento-card w-full max-w-xl rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="font-mono text-skyGlow">{selected.category}</span>
              <span
                className={`rounded-full border px-3 py-0.5 font-mono text-[11px] ${STATUS_STYLE[selected.status]}`}
              >
                {selected.status}
              </span>
            </div>
            <h3 className="mt-4 font-hans text-xl sm:text-2xl font-bold leading-snug text-pearl">
              {selected.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slateText whitespace-pre-wrap">
              {selected.detail || '提问者未补充更多背景，欢迎点赞催更！'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slateText font-mono">
              <span>提问人：@{selected.author}</span>
              <span>日期：{selected.createdAt}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleUpvote(selected)}
                disabled={Boolean(votedIds[selected.id])}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  votedIds[selected.id]
                    ? 'border border-mint/40 bg-mint/15 text-mint'
                    : 'bg-gradient-to-r from-skyGlow to-iris text-obsidian hover:brightness-110'
                }`}
              >
                {votedIds[selected.id]
                  ? `已催更 ✓（${selected.votes} 人想看）`
                  : `🔥 +1 我也想看（${selected.votes}）`}
              </button>

              <div className="flex items-center gap-2.5">
                {selected.resultUrl && (
                  <a
                    href={selected.resultUrl}
                    target={selected.resultUrl.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="rounded-full border border-amber-400/45 bg-amber-400/15 px-4 py-2 text-xs font-medium text-amber-200 hover:bg-amber-400/25"
                  >
                    查看已产出内容 ↗
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs text-pearl hover:border-skyGlow/40"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
