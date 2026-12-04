'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BRAND } from '@/lib/site-data';

interface CloudNavbarProps {
  onReplayIntro?: () => void;
  activePath?: '/' | '/submit';
}

const NAV_ITEMS = [
  { label: '概览', href: '/#hero' },
  { label: '一线实战', href: '/#internships' },
  { label: '代表作品', href: '/#projects' },
  { label: '技术栈', href: '/#skills' },
  { label: '商业与活动', href: '/#influence' },
  { label: '联系合作', href: '/#contact' },
];

export default function CloudNavbar({ onReplayIntro, activePath = '/' }: CloudNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
          </span>
          <span className="font-hans text-base sm:text-lg font-bold tracking-tight text-pearl group-hover:text-skyGlow transition-colors">
            {BRAND.name}
          </span>
          <span className="hidden xl:inline-block rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-slateText">
            {BRAND.en}
          </span>
        </Link>

        <nav aria-label="主导航" className="hidden lg:flex items-center gap-6 text-sm text-slateText">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-pearl"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/submit"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
              activePath === '/submit'
                ? 'bg-skyGlow text-obsidian'
                : 'border border-mint/40 bg-mint/10 text-mint hover:bg-mint/20'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            AI 选题投稿
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 rounded-full border border-skyGlow/35 bg-skyGlow/10 px-3 py-1.5 text-xs font-medium text-skyGlow transition hover:bg-skyGlow/20"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M4.5 3.25a.75.75 0 0 1 1.14-.64l7.25 4.5a.75.75 0 0 1 0 1.28l-7.25 4.5A.75.75 0 0 1 4.5 12.25v-9Z" />
              </svg>
              <span>有声介绍</span>
            </button>
          )}

          <Link
            href="/submit"
            className="inline-flex lg:hidden items-center rounded-full border border-mint/40 bg-mint/10 px-3 py-1.5 text-xs font-medium text-mint"
          >
            投稿选题
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="切换导航菜单"
            aria-expanded={menuOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-pearl"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-obsidian/95 px-5 py-4 backdrop-blur-xl">
          <div className="grid grid-cols-2 gap-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-pearl/90 hover:border-skyGlow/40"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/submit"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-mint/35 bg-mint/10 px-3.5 py-2.5 text-mint"
            >
              AI 选题投稿墙 ↗
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-skyGlow/25 bg-skyGlow/10 px-3.5 py-2.5 text-skyGlow"
            >
              完整人物档案 ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
