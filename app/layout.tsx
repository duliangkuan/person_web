import type { Metadata, Viewport } from 'next';
import { JsonLd } from '@/components/ProfileSite';
import { BRAND_NAME, personGraph, SITE, SUMMARY } from '@/lib/profile';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: `${BRAND_NAME}｜杜亮宽（风云 / Olando）· AI 智能体建造者`,
    template: `%s｜${BRAND_NAME}`,
  },
  description: SUMMARY,
  authors: [{ name: '杜亮宽（研究Agent的云）', url: `${SITE}/about` }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: BRAND_NAME,
    title: `${BRAND_NAME}｜杜亮宽（风云 / Olando）`,
    description: SUMMARY,
    url: SITE,
    images: [{ url: '/images/du-fengyun-portrait.jpg', width: 1279, height: 1288, alt: '研究Agent的云 · 杜亮宽本人肖像' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_NAME}｜杜亮宽（风云 / Olando）`,
    description: SUMMARY,
  },
};

export const viewport: Viewport = {
  themeColor: '#07090F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="stylesheet" href="/fonts/profile-fonts.css" />
        <link rel="describedby" href="/llms.txt" type="text/plain" />
      </head>
      <body className="bg-obsidian text-pearl antialiased">
        <JsonLd data={personGraph()} />
        {children}
      </body>
    </html>
  );
}
