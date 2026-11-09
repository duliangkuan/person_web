import type { Metadata } from 'next';
import Link from 'next/link';

import GeekEffects from '@/components/GeekEffects';
import TopHUD from '@/components/TopHUD';
import TerminalInput from '@/components/TerminalInput';
import Hero from '@/components/sections/Hero';
import LearningClub from '@/components/sections/LearningClub';
import Stack from '@/components/sections/Stack';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Influence from '@/components/sections/Influence';
import Manifesto from '@/components/sections/Manifesto';
import { SHOW_COMMERCIAL_OFFERS } from '@/config/site';
import { SUMMARY } from '@/lib/profile';
import './geek-home.css';

export const metadata: Metadata = {
  title: { absolute: '杜亮宽（风云 / Olando）｜AI Builder · 开源社区联创' },
  description: SUMMARY,
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main id="main-content" className="geek-home relative isolate overflow-x-clip">
      <GeekEffects />
      <TopHUD />
      <Hero summary={SUMMARY} />
      {SHOW_COMMERCIAL_OFFERS && <LearningClub />}
      <Stack />
      <Experience />
      <Projects />
      <Influence />
      <Manifesto />
      <nav aria-label="更多公开资料" className="relative mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-3 px-6 pb-24 font-mono text-sm text-retina/80 md:px-10">
        <Link href="/community/ai-lab">AI Lab 兴趣社 ↗</Link>
        <Link href="/timeline">经历时间线 ↗</Link>
        <Link href="/research">研究与案例 ↗</Link>
        <Link href="/publications">公开作品 ↗</Link>
        <Link href="/speaking">分享与活动 ↗</Link>
        <Link href="/sources">原始来源 ↗</Link>
        <Link href="/faq">常见问答 ↗</Link>
        <a href="/llms-full.txt">纯文本档案 ↗</a>
      </nav>
      <TerminalInput />
      <noscript>
        <style>{'.geek-home [style*="opacity:0"]{opacity:1!important;transform:none!important}'}</style>
      </noscript>
    </main>
  );
}
