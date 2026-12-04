import type { Metadata } from 'next';
import TopicFlowPage from '@/components/cloud/TopicFlowPage';
import { listTopics } from '@/lib/feishu-topics';
import { BRAND_NAME } from '@/lib/profile';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `AI 选题投稿 · 漂浮星云墙｜${BRAND_NAME}`,
  description:
    '向研究Agent的云投稿你的 AI 难题与实战选题，实时同步至飞书多维表格并以自由流动漂浮卡片墙展示。',
  alternates: { canonical: '/submit' },
};

export default async function SubmitPage() {
  let initialItems = [] as Awaited<ReturnType<typeof listTopics>>['items'];
  let initialMode: 'feishu' | 'demo' = 'demo';

  try {
    const res = await listTopics();
    initialItems = res.items;
    initialMode = res.mode;
  } catch {
    initialItems = [];
    initialMode = 'demo';
  }

  return <TopicFlowPage initialItems={initialItems} initialMode={initialMode} />;
}
