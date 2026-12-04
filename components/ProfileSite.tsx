import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';
import { BRAND_NAME, PERSON_ID, SITE, UPDATED, sources, type Dossier } from '@/lib/profile';

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function SourceLinks({ ids }: { ids?: string[] }) {
  if (!ids?.length) return null;
  return (
    <ul className="source-links" aria-label="本节来源">
      {ids.map((id) => {
        const s = sources.find((item) => item.id === id);
        if (!s) return null;
        return (
          <li key={id}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.title} ↗
            </a>
            <small>{s.kind}</small>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="cloud-backdrop min-h-screen">
      <div className="profile-site">
        <a className="skip-link" href="#main-content">
          跳转到正文
        </a>
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="研究Agent的云首页">
            <span className="status-dot" />
            {BRAND_NAME}
            <span className="wordmark-sub">DU LIANGKUAN</span>
          </Link>
          <nav aria-label="主导航">
            <Link href="/">首页</Link>
            <Link href="/about">关于我</Link>
            <Link href="/projects">项目</Link>
            <Link href="/community/ai-lab">AI Lab</Link>
            <Link href="/sources">来源</Link>
            <Link href="/faq">问答</Link>
            <a href="/#contact">联系</a>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <div>
            <Link href="/">{BRAND_NAME} · 杜亮宽（风云 / Olando）</Link>
            <p>AI 智能体开发 / 产品落地 / 开源社区建设</p>
          </div>
          <nav aria-label="更多资料">
            <Link href="/speaking">分享与活动</Link>
            <Link href="/research">研究与案例</Link>
            <Link href="/publications">公开作品</Link>
            <Link href="/timeline">经历记录</Link>
            <a href="/llms-full.txt">纯文本资料</a>
            <a href="https://github.com/duliangkuan" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </nav>
          <small>资料更新于 {UPDATED}</small>
        </footer>
      </div>
    </div>
  );
}

export function PageHeading({
  eyebrow,
  title,
  summary,
  path,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  path?: string;
}) {
  return (
    <>
      {path && <Breadcrumbs path={path} label={title} />}
      <div className="page-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-lead">{summary}</p>
      </div>
    </>
  );
}

export function DossierView({ page }: { page: Dossier }) {
  const url = SITE + page.path;
  const graph =
    page.kind === 'ProfilePage'
      ? {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url,
          mainEntity: { '@id': PERSON_ID },
          dateModified: UPDATED,
        }
      : {
          '@context': 'https://schema.org',
          '@type': page.kind || 'WebPage',
          url,
          name: page.title,
          description: page.summary,
          ...(page.kind === 'Article'
            ? { author: { '@id': PERSON_ID }, dateModified: UPDATED }
            : { about: { '@id': PERSON_ID } }),
        };

  return (
    <>
      <JsonLd data={graph} />
      <main id="main-content" className="dossier overflow-x-clip">
        <PageHeading {...page} />
        <div className="dossier-body">
          {page.blocks.map((b, i) => (
            <section className="record-block" id={`record-${i + 1}`} key={b.title}>
              <span className="record-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>{b.title}</h2>
                {b.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <SourceLinks ids={b.sourceIds} />
                {b.links && (
                  <div className="text-links">
                    {b.links.map((l) =>
                      l.href.startsWith('/') ? (
                        <Link href={l.href} key={l.href}>
                          {l.label} →
                        </Link>
                      ) : (
                        <a href={l.href} key={l.href} target="_blank" rel="noreferrer">
                          {l.label} ↗
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
        <aside className="reading-next">
          <span>继续了解</span>
          <Link href="/">返回主站 →</Link>
          <Link href="/sources">原始资料 →</Link>
          <Link href="/faq">常见问题 →</Link>
        </aside>
      </main>
    </>
  );
}
