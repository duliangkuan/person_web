export type TopicCategory =
  | 'Agent 架构'
  | '工作流实战'
  | 'AI 产品商业化'
  | 'Vibe Coding'
  | '提示词与评测'
  | '其他 AI 难题';

export type TopicStatus = '新投稿' | '评估中' | '已入选' | '已产出';

export interface TopicItem {
  id: string;
  title: string;
  detail: string;
  category: TopicCategory;
  author: string;
  status: TopicStatus;
  votes: number;
  createdAt: string;
  resultUrl?: string;
}

export const TOPIC_CATEGORIES: TopicCategory[] = [
  'Agent 架构',
  '工作流实战',
  'AI 产品商业化',
  'Vibe Coding',
  '提示词与评测',
  '其他 AI 难题',
];

const DEMO_TOPICS: TopicItem[] = [
  {
    id: 'demo-1',
    title: 'OpenClaw 如何稳定打通飞书多维表格与自动汇报闭环？',
    detail: '想做一个每天自动收集行业动态、写入飞书多维表格并推群消息的 Agent，怎么避免长任务中断丢状态？',
    category: 'Agent 架构',
    author: '产品经理阿凯',
    status: '已入选',
    votes: 28,
    createdAt: '2026-12-04',
  },
  {
    id: 'demo-2',
    title: 'Vibe Coding 做企业定制项目，怎么给非技术客户做需求拆解和报价？',
    detail: '客户总是只说“想要一个 AI 助手”，需求非常模糊，怎么在前期定清楚边界、防止无限返工？',
    category: 'AI 产品商业化',
    author: '独立开发者小周',
    status: '评估中',
    votes: 21,
    createdAt: '2026-12-04',
  },
  {
    id: 'demo-3',
    title: '多平台评论采集做 VOC 分析时，怎么解决字段错乱和去重？',
    detail: '微博、抖音、小红书的数据结构差异很大，用大模型做情感和痛点归因怎么保证准确率？',
    category: '工作流实战',
    author: '运营负责人 Lin',
    status: '已产出',
    votes: 34,
    createdAt: '2026-12-03',
    resultUrl: '/about',
  },
  {
    id: 'demo-4',
    title: 'LLM-as-Judge 做内容质量打分，怎么防止模型偏爱长文或自我偏爱？',
    detail: '自己搭了 Writer + Judge 双 Agent 写公众号，但感觉打分越来越水，怎么设计可对齐人工排名的 Rubric？',
    category: '提示词与评测',
    author: '内容团队主理人',
    status: '已入选',
    votes: 19,
    createdAt: '2026-12-03',
  },
  {
    id: 'demo-5',
    title: '个人 IP 如何用 Remotion + TTS 搭建自动化科普短视频产线？',
    detail: '想把每周写的长文自动转成 60 秒横屏或竖屏解说视频，音色选型和渲染成本怎么控？',
    category: '工作流实战',
    author: '技术博主 Mia',
    status: '新投稿',
    votes: 16,
    createdAt: '2026-12-02',
  },
  {
    id: 'demo-6',
    title: 'Cursor 和 Claude Code 协同开发复杂全栈项目有哪些实战纪律？',
    detail: '项目超过 30 个文件后 AI 容易改坏已有逻辑，怎么用上下文文档和自动化验收守住质量？',
    category: 'Vibe Coding',
    author: '全栈工程师 Chen',
    status: '评估中',
    votes: 25,
    createdAt: '2026-12-02',
  },
  {
    id: 'demo-7',
    title: '开源项目从 0 到万星，早期社区冷启动和用户反馈闭环怎么做？',
    detail: '代码写完发到 GitHub 没人用，怎么把早期种子用户聚起来、沉淀文档和插件生态？',
    category: 'AI 产品商业化',
    author: '开源作者 K',
    status: '已入选',
    votes: 31,
    createdAt: '2026-12-01',
  },
  {
    id: 'demo-8',
    title: '传统行业（如民宿、律所、医疗）落地 AI 实训，第一步该切哪个高频痛点？',
    detail: '学员大多零基础，怎么设计半天内就能直接上手并带回业务用的实训工具和知识库？',
    category: 'AI 产品商业化',
    author: '企业内训顾问',
    status: '新投稿',
    votes: 14,
    createdAt: '2026-12-01',
  },
];

let cachedToken: { value: string; expiresAt: number } | null = null;

function getFeishuConfig() {
  const appId = process.env.FEISHU_APP_ID?.trim();
  const appSecret = process.env.FEISHU_APP_SECRET?.trim();
  const appToken = process.env.FEISHU_BITABLE_APP_TOKEN?.trim();
  const tableId = process.env.FEISHU_BITABLE_TABLE_ID?.trim();
  if (!appId || !appSecret || !appToken || !tableId) return null;
  return { appId, appSecret, appToken, tableId };
}

export function isFeishuConfigured(): boolean {
  return getFeishuConfig() !== null;
}

async function getTenantAccessToken(appId: string, appSecret: string): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.value;
  }
  const res = await fetch(
    'https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ app_id: appId, app_secret: appSecret }),
      cache: 'no-store',
    }
  );
  const data = await res.json();
  if (!res.ok || data.code !== 0 || !data.tenant_access_token) {
    throw new Error(`Feishu auth failed: ${data.msg || res.status}`);
  }
  const ttl = Math.max(300, (Number(data.expire) || 7200) - 300);
  cachedToken = {
    value: data.tenant_access_token,
    expiresAt: Date.now() + ttl * 1000,
  };
  return cachedToken.value;
}

function readTextField(val: unknown): string {
  if (typeof val === 'string') return val.trim();
  if (Array.isArray(val)) {
    return val
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object' && 'text' in item) {
          return String((item as { text?: unknown }).text || '');
        }
        return '';
      })
      .join('')
      .trim();
  }
  if (val && typeof val === 'object' && 'link' in val) {
    return String((val as { link?: unknown }).link || '').trim();
  }
  return '';
}

function mapRecord(rec: { record_id: string; fields?: Record<string, unknown> }): TopicItem | null {
  const f = rec.fields || {};
  const visible = f['是否上墙'];
  if (visible === false) return null;

  const title = readTextField(f['选题标题']);
  if (!title) return null;

  const rawCat = readTextField(f['问题分类']) as TopicCategory;
  const category: TopicCategory = TOPIC_CATEGORIES.includes(rawCat) ? rawCat : '其他 AI 难题';

  const rawStatus = readTextField(f['选题状态']) as TopicStatus;
  const validStatuses: TopicStatus[] = ['新投稿', '评估中', '已入选', '已产出'];
  const status: TopicStatus = validStatuses.includes(rawStatus) ? rawStatus : '新投稿';

  const votesNum = Number(f['想看人数']);
  const votes = Number.isFinite(votesNum) && votesNum >= 0 ? Math.floor(votesNum) : 1;

  const createdRaw = f['提交时间'];
  let createdAt = new Date().toISOString().slice(0, 10);
  if (typeof createdRaw === 'number' && createdRaw > 0) {
    createdAt = new Date(createdRaw).toISOString().slice(0, 10);
  } else if (typeof createdRaw === 'string' && createdRaw.trim()) {
    createdAt = createdRaw.trim().slice(0, 10);
  }

  const resultUrl = readTextField(f['关联成片链接']) || undefined;

  return {
    id: rec.record_id,
    title,
    detail: readTextField(f['问题描述']),
    category,
    author: readTextField(f['提问人']) || '匿名云友',
    status,
    votes,
    createdAt,
    resultUrl,
  };
}

export async function listTopics(): Promise<{ mode: 'feishu' | 'demo'; items: TopicItem[] }> {
  const cfg = getFeishuConfig();
  if (!cfg) {
    return { mode: 'demo', items: DEMO_TOPICS };
  }

  const token = await getTenantAccessToken(cfg.appId, cfg.appSecret);
  const url = `https://open.feishu.cn/open-apis/bitable/v1/apps/${cfg.appToken}/tables/${cfg.tableId}/records?page_size=100`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok || data.code !== 0) {
    throw new Error(`Feishu list failed: ${data.msg || res.status}`);
  }

  const rawItems: { record_id: string; fields?: Record<string, unknown> }[] = data.data?.items || [];
  const mapped = rawItems
    .map(mapRecord)
    .filter((x): x is TopicItem => x !== null)
    .reverse();

  return { mode: 'feishu', items: mapped };
}

export async function createTopic(input: {
  title: string;
  detail: string;
  category: TopicCategory;
  author: string;
  contact?: string;
}): Promise<{ mode: 'feishu' | 'demo'; item: TopicItem }> {
  const cfg = getFeishuConfig();
  const cleanTitle = input.title.trim().slice(0, 120);
  const cleanDetail = input.detail.trim().slice(0, 800);
  const cleanAuthor = (input.author || '匿名云友').trim().slice(0, 32) || '匿名云友';
  const cleanContact = (input.contact || '').trim().slice(0, 80);
  const today = new Date().toISOString().slice(0, 10);

  if (!cfg) {
    return {
      mode: 'demo',
      item: {
        id: `local-${Date.now()}`,
        title: cleanTitle,
        detail: cleanDetail,
        category: input.category,
        author: cleanAuthor,
        status: '新投稿',
        votes: 1,
        createdAt: today,
      },
    };
  }

  const token = await getTenantAccessToken(cfg.appId, cfg.appSecret);
  const url = `https://open.feishu.cn/open-apis/bitable/v1/apps/${cfg.appToken}/tables/${cfg.tableId}/records`;
  const fields: Record<string, unknown> = {
    选题标题: cleanTitle,
    问题描述: cleanDetail,
    问题分类: input.category,
    提问人: cleanAuthor,
    选题状态: '新投稿',
    是否上墙: true,
    想看人数: 1,
  };
  if (cleanContact) {
    fields['联系方式'] = cleanContact;
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify({ fields }),
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok || data.code !== 0 || !data.data?.record?.record_id) {
    throw new Error(`Feishu create failed: ${data.msg || res.status}`);
  }

  return {
    mode: 'feishu',
    item: {
      id: data.data.record.record_id,
      title: cleanTitle,
      detail: cleanDetail,
      category: input.category,
      author: cleanAuthor,
      status: '新投稿',
      votes: 1,
      createdAt: today,
    },
  };
}

export async function upvoteTopic(recordId: string): Promise<{ mode: 'feishu' | 'demo'; votes: number }> {
  const cfg = getFeishuConfig();
  if (!cfg || recordId.startsWith('demo-') || recordId.startsWith('local-')) {
    return { mode: 'demo', votes: 0 };
  }

  const token = await getTenantAccessToken(cfg.appId, cfg.appSecret);
  const getUrl = `https://open.feishu.cn/open-apis/bitable/v1/apps/${cfg.appToken}/tables/${cfg.tableId}/records/${recordId}`;
  const getRes = await fetch(getUrl, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  const getData = await getRes.json();
  if (!getRes.ok || getData.code !== 0) {
    throw new Error(`Feishu get failed: ${getData.msg || getRes.status}`);
  }
  const currentVotes = Number(getData.data?.record?.fields?.['想看人数']) || 1;
  const nextVotes = currentVotes + 1;

  const putRes = await fetch(getUrl, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify({ fields: { 想看人数: nextVotes } }),
    cache: 'no-store',
  });
  const putData = await putRes.json();
  if (!putRes.ok || putData.code !== 0) {
    throw new Error(`Feishu upvote failed: ${putData.msg || putRes.status}`);
  }
  return { mode: 'feishu', votes: nextVotes };
}
