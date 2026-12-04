import type { Metadata } from 'next';
import CloudHome from '@/components/cloud/CloudHome';
import { BRAND_NAME, SUMMARY } from '@/lib/profile';

export const metadata: Metadata = {
  title: { absolute: `${BRAND_NAME}｜杜亮宽（风云 / Olando）· AI 智能体建造者` },
  description: SUMMARY,
  alternates: { canonical: '/' },
};

export default function Home() {
  return <CloudHome />;
}
