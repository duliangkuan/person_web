export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface InternshipItem {
  id: string;
  company: string;
  role: string;
  period: string;
  project?: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  category: 'open-source' | 'competition' | 'system' | 'product';
  badge: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stats: { k: string; v: string }[];
  links: { label: string; href: string; external?: boolean }[];
  featured?: boolean;
  image?: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  en: string;
  items: {
    name: string;
    detail: string;
  }[];
  tags: string[];
}

export interface ActivityItem {
  category: 'commercial' | 'event' | 'training';
  badge: string;
  period: string;
  title: string;
  role: string;
  summary: string;
  highlights: string[];
  metrics?: { k: string; v: string }[];
  link?: { label: string; href: string; external?: boolean };
}

export const BRAND = {
  name: '研究Agent的云',
  en: 'AGENT CLOUD',
  person: '杜亮宽',
  alias: '风云 / Olando',
  tagline: '把 AI 智能体做成真正能跑起来、能交付、能增长的产品与系统。',
  location: '北京',
  age: '20 岁',
  availability: '随时到岗 · 6 个月 · 每周 5 天',
  education: {
    school: '石家庄铁道大学',
    degree: '车辆工程（本科 · 大三）',
    period: '2024.09 – 2028.06',
    campus: '校内 AI 社团社长 · 「政策信息搜集与检索」「铁路系统求职辅助」两项大创项目负责人（均已结项）',
  },
  certifications: [
    '工信部 AI 智能体应用工程师（高级）',
    '北京人工智能产教融合基地认证 AI 讲师',
    '北京人工智能产教融合基地合伙人',
    '北京市京西智谷职业技能培训学校助理讲师',
    'Anywhere Labs / DSH Desktop 早期联合发起人',
    '数字生命卡兹克 AGORAY 首批成员',
  ],
  selfEvaluation:
    '极具自驱力的复合型 AI 产品与商业化建造者。具备资源整合与跨界链接能力，擅长在无现成资源条件下完成从 0 到 1 的项目破局，把底层 AI 技术转化为通俗易懂、可落地的商业解决方案。',
  contacts: {
    email: '2330304961@qq.com',
    github: 'https://github.com/duliangkuan',
    xiaohongshu: 'https://xhslink.com/m/7eb3LTMdsmM',
    site: 'https://me.dufengyun.xyz',
    portrait: '/images/du-fengyun-portrait.jpg',
    officialQr: '/images/wechat-official-qr.png',
    personalQr: '/images/wechat-personal-qr.png',
  },
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: '3.68万+',
    label: 'GitHub Stars',
    detail: 'DSH Desktop 早期联合发起 · 主题排名第一 · 日活过万',
  },
  {
    value: '3 段',
    label: '一线 AI 实战实习',
    detail: '精英座 FDE（联想 VOC）· 北大医学部 · 美团低代码 Agent',
  },
  {
    value: '550+ / 100+',
    label: '百人线下峰会操盘',
    detail: '京西智谷 OpenClaw 峰会报名与到场 · 北京新闻广播报道',
  },
  {
    value: '¥1w–2w/月',
    label: '独立商业化交付',
    detail: '跨行业 AI 工作流 / 智能体 / 网站定制 · 稳定复购 SOP',
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'jingyingzuo',
    company: '北京精英座人工智能科技集团有限公司',
    role: 'FDE 工程师实习生',
    period: '2026.06 – 2026.09',
    project: '联想产品用户之声（VOC）智能体 & 知识库私域体系',
    summary:
      '负责将企业产品口碑分析与营销转化需求拆解为端到端可运行 AI 系统，从多平台数据采集、异常处理到可视化报告交付与客户私域运营全链路落地。',
    highlights: [
      '将产品口碑分析需求拆成评论采集、字段整理、反馈分析和报告交付，接入五个社交平台并在飞书多维表格保留原帖链接，方便业务人员回查。',
      '用 Python 实现采集与处理流程并通过 Docker 部署，联调大模型、飞书机器人和多维表格；排查微博返回频道信息、抖音误取章节列表等异常并用真实样本验证字段映射。',
      '为长任务保存执行状态，支持中断恢复与成果重发；单次任务基于 374 条有效评论生成分析与选题报告，交付 PPT、PDF 与使用说明。',
      '同步搭建「人工智能训练师」产品知识库，串联资料检索、营销内容生成与渠道分发，并搭建覆盖 2,000+ 人的客户私域承接转化与后续运营。',
    ],
    tags: ['FDE 交付', 'Python + Docker', '飞书多维表格', 'VOC 智能体', '2,000+ 私域'],
  },
  {
    id: 'pku-ebm',
    company: '医纪元 × 北京大学医学部',
    role: '循证医学 AI 科研工具全链路实习生',
    period: '2025.09 – 2025.11',
    project: '循证医学研究 AI 产品 0→1 研发与商业化验证',
    summary:
      '作为团队唯一非医学背景成员，凭借工作流搭建与产品执行力进入核心团队，在北大教授指导与每周 2–3 次、每次 3 小时高强度组会中全程推进原型到 MVP 上线。',
    highlights: [
      '项目初期无原型、无明确方案，边学边用 Figma 完成产品原型设计，通过飞书表格完成需求调研与 PRD 撰写，梳理医学文献处理与循证研究核心场景。',
      '基于扣子搭建多套 RAG 与文献解析核心工作流；独立横向调研对比 TextIn、全能扫描王、百度飞桨等 OCR 工具并选定最优方案。',
      '开发文献批量抽取系统，联动飞书多维表格完成批量化功能测试，准确性与处理效率通过验证并投入实际使用；独立开发专用网站支撑批量任务自动化落地。',
      '参与全流程测试与体验优化，并同步开发海外推广辅助工作流支撑产品出海运营，3 个月跑通产品 0→1 闭环。',
    ],
    tags: ['Figma 0→1', 'Coze RAG', 'OCR 选型', '批量抽取网站', '海外工作流'],
  },
  {
    id: 'meituan',
    company: '北京三快在线科技有限公司（美团）',
    role: 'Agent 测试开发项目实习生',
    period: '2025.07 – 2025.08',
    project: '对标 Coze 的低代码 Agent 搭建平台 0→1 打磨',
    summary:
      '项目初期加入，深度负责产品功能测试、体验验证、PRD 协作与竞品对标分析，保障低代码搭建平台高质量上线迭代。',
    highlights: [
      '全流程覆盖产品功能测试与体验测试，每日完成 10–20 个 Bug 的定位与闭环，协同前后端推进修复并输出大量体验优化建议。',
      '配合产品经理完成需求文档（PRD）撰写与原型图设计，参与核心需求逻辑梳理，确保功能贴合用户真实场景。',
      '深度体验 Coze 等同类低代码平台完成系统性竞品分析，从功能与交互逻辑提炼差异化亮点，为产品迭代提供决策依据。',
      '积极参与项目例会并主动提出功能优化方案，联动产品与研发加速逼近上线目标。',
    ],
    tags: ['Agent QA', '低代码平台', 'PRD & 原型', '竞品分析'],
  },
];

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'dsh-desktop',
    category: 'open-source',
    badge: '核心开源 · 主题第一',
    period: '2026.08 – 至今',
    title: 'DSH Desktop · 万星开源桌面智能体',
    subtitle: 'Anywhere Labs 早期联合发起人 · 开源社区负责人',
    description:
      '与 Anywhere Labs 团队共同发起的跨平台桌面端，将 DeepSeek Harness 与插件系统集成到桌面工作台。「万物皆插件，桌面本身也是插件」。我负责早期社区建设、用户反馈闭环与生态增长。',
    highlights: [
      '搭建飞书问卷收集桌面端使用需求与故障反馈，持续跟进问题并协同产品研发推进版本迭代。',
      '维护项目社群，连接普通用户、插件开发者与核心团队；为官方仓库补充中英双语资料索引，提交的 PR #1545 已合入主分支。',
      '截至 2026 年 11 月获 3.68 万 GitHub Stars，在 dsh-plugin-desktop 主题下按 Stars 排名第一，团队统计日活用户过万。',
    ],
    stats: [
      { k: 'GitHub Stars', v: '3.68万+' },
      { k: '主题排名', v: '#1' },
      { k: '日活用户', v: '10,000+' },
      { k: '主分支贡献', v: 'PR #1545' },
    ],
    links: [
      { label: '项目详细档案', href: '/projects/dsh-desktop' },
      { label: 'GitHub 仓库', href: 'https://github.com/anywhere-labs/dsh-desktop', external: true },
      { label: '产品官网', href: 'https://dshdesktop.cn/', external: true },
    ],
    featured: true,
  },
  {
    id: 'wozhi',
    category: 'competition',
    badge: '京东 Aidol S2 · 全场爆灯',
    period: '2026.10',
    title: '窝知 · AI 智能猫窝（软硬一体原型）',
    subtitle: '项目发起人 · 产品设计与商业化策略',
    description:
      '在京东 Aidol 创造营 S2 发起并带领 5 人团队，48 小时内做出可运行的软硬一体实物原型：将猫窝与 STM32 称重底座、网页控制端和陪伴表情交互结合，并用家养猫实测体重记录。',
    highlights: [
      '48 小时内完成产品定义、分工协调、结构建模、3D 打印装配与联调，实现从 0 到实物验证。',
      '带队登上京东 DemoShow 直播路演获全场爆灯，并接受多位百万级、千万级粉丝博主采访报道。',
    ],
    stats: [
      { k: '冲刺周期', v: '48 小时' },
      { k: '团队规模', v: '5 人协作' },
      { k: '路演结果', v: '全场爆灯' },
    ],
    links: [
      { label: '窝知项目档案', href: '/projects/wozhi' },
      { label: '独立资料站', href: 'https://fengyun-wozhi.vercel.app/', external: true },
      { label: '在线演示', href: 'https://aidol.dufengyun.xyz/', external: true },
    ],
  },
  {
    id: 'fengyun-publish',
    category: 'system',
    badge: '开源系统 · 24/7 运转',
    period: '2026 持续迭代',
    title: 'Harness · Agent 评估闭环内容系统',
    subtitle: '独立作者 · LLM-as-Judge 质量闸门',
    description:
      'Writer Agent 生成 → Judge Agent 按五维 Analytic Rubric（钩子力 / 信息密度 / 风格一致性 / 传播设计 / 可信度）打分归因 → 不过门带修改意见回炉重写，配套 50+ 信源独立采集层。不过门，不发布。',
    highlights: [
      'LLM-as-Judge 用 Spearman 相关性对齐人工排序，显式条款对冲长度偏见与自我偏爱。',
      'W0–W10 持续重构，173 项单元测试通过，支撑公众号内容稳定高频产出。',
    ],
    stats: [
      { k: '单元测试', v: '173 ✓' },
      { k: '信源召回', v: '50+ 源' },
      { k: '稳定产出', v: '2 篇 / 日' },
    ],
    links: [
      { label: 'GitHub 仓库', href: 'https://github.com/duliangkuan/fengyun-publish', external: true },
      { label: '研究与案例', href: '/research' },
    ],
    image: '/fengyun-architecture.svg',
  },
  {
    id: 'framefactory',
    category: 'system',
    badge: 'AdventureX 2026 · 杭州',
    period: '2026.07 – 至今',
    title: 'FrameFactory & AutoVideo · AI 视频自动产线',
    subtitle: '核心作者 · Remotion 程序化渲染',
    description:
      '在 AdventureX 全球青年黑客松展示「选题 → 脚本 → TTS 配音 → 素材匹配 → Remotion 自动合片」全链路，赛后拓展为多行业视频产线，将单条短视频制作从数小时压缩至分钟级。',
    highlights: [
      '横评 MiniMax / 火山引擎 / Qwen3-TTS / Fish Audio 完成音色与成本选型，沉淀可复用转场组件库。',
      '与北京京师律师事务所试跑法律内容获客场景，并完整公开项目代码与成片展示站。',
    ],
    stats: [
      { k: '自动化链路', v: '5 级闭环' },
      { k: '渲染引擎', v: 'Remotion' },
      { k: '提效幅度', v: '小时→分钟' },
    ],
    links: [
      { label: 'FrameFactory 源码', href: 'https://github.com/duliangkuan/framefactory', external: true },
      { label: '作品展示站', href: 'https://works.dufengyun.xyz/', external: true },
    ],
  },
  {
    id: 'penggou',
    category: 'competition',
    badge: '抖音 AI 创变者 · 青年共鸣奖',
    period: '2026',
    title: '《朋狗来电》· 信息流连续互动剧情',
    subtitle: '抖音 AI 创变者计划大区赛获奖作品',
    description:
      '把抖音信息流中的两次偶然相遇设计成有记忆的连续剧情。以《社恐狗第一次主动》为例，用户初次选择见面距离，再次刷到时卡片按上次选择续写，长按三秒安静等小狗主动靠近。',
    highlights: [
      '配套小程序内置「关系簿」，用户可随时回看历次选择与对应剧情，见证与小狗的关系一步步升温。',
    ],
    stats: [
      { k: '奖项荣誉', v: '青年共鸣奖' },
      { k: '交互形态', v: '信息流+小程序' },
    ],
    links: [{ label: '公开作品列表', href: '/publications' }],
  },
  {
    id: 'raise-an-ai',
    category: 'product',
    badge: '开源数字生命 · 在线体验',
    period: '2026.11',
    title: '养只 AI · Raise an AI',
    subtitle: '本地开源 AI 伙伴工作台',
    description:
      '以鲸鱼娘为默认示例的本地开源 AI 伙伴工作台，连接自备大模型、B 站资料自主探索、每日日记沉淀与飞书手机端实时互动，让数字生命真正活在你的日常工作流里。',
    highlights: [
      '支持自备 API Key、持久化记忆与自主内容探索，已上线独立官网与开源仓库。',
    ],
    stats: [
      { k: '形态', v: '开源工作台' },
      { k: '交互', v: 'Web + 飞书' },
    ],
    links: [
      { label: '项目档案', href: '/projects/raise-an-ai' },
      { label: '养只AI官网', href: 'https://raiseai.dufengyun.xyz', external: true },
    ],
  },
  {
    id: 'xhs-hackathon',
    category: 'competition',
    badge: '小红书黑客松 · 巅峰赛',
    period: '2026.04',
    title: '小红书黑客松巅峰赛 · 商业叙事与 48h MVP',
    subtitle: '6 人战队（港科大博士 × 中科大少年班）',
    description:
      '在 6 人硬核战队中主导市场调研（100+ 种子群）与路演叙事，把晦涩底层技术转化为清晰的商业故事与可演示产品。',
    highlights: [
      '48 小时交付 Demo 与商业方案，赛后积累 20 家企业意向、用户扩至 170 人，获多家风投关注。',
    ],
    stats: [
      { k: '交付速度', v: '48h MVP' },
      { k: '企业意向', v: '20 家' },
      { k: '种子用户', v: '170 人' },
    ],
    links: [{ label: '完整经历记录', href: '/timeline' }],
  },
  {
    id: 'other-apps',
    category: 'product',
    badge: '持续运转 · 实战应用',
    period: '2026',
    title: 'AI 日报 & 医学慕课自动化视频',
    subtitle: '多源信息分发系统 · 专业医学慕课内容生产',
    description:
      'AI 日报面向上百名用户，定时筛选、去重并汇总多源资讯分发至网站、邮件与飞书；医学慕课视频集成模型 API、TTS 与音色克隆，配合课件动画与字幕，为慕课上架制作 5 节外科感染课程视频。',
    highlights: [
      '两类真实场景长期运行，验证了 Agent 工作流在资讯聚合与专业教育视频生产中的稳定交付能力。',
    ],
    stats: [
      { k: 'AI 日报', v: '100+ 订阅' },
      { k: '医学慕课', v: '5 节上线课' },
    ],
    links: [{ label: '查看更多作品', href: '/publications' }],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'AI 与智能体开发',
    en: 'AI & AGENT DEVELOPMENT',
    items: [
      {
        name: '架构与部署',
        detail:
          '深入理解 OpenClaw 架构，具备独立定制化开发 Skill 并自然接入的能力；熟练掌握 OpenClaw 本地及云端部署，打通微信生态闭环，编写 soul.md 等核心配置文档；熟悉 Hermes Agent 等同类架构。',
      },
      {
        name: '自然语言编程（Vibe Coding）',
        detail:
          '精通 Vibe Coding 开发范式，熟练使用 Cursor、Claude Code 等 AI 编程工具完成从需求拆解到全栈上线的高效交付。',
      },
      {
        name: 'Prompt Engineering',
        detail:
          '精通 Gemini、GPT、Kimi 等主流大模型的提示词调优与多模型路由，快速实现自动化文档排版、PPT 制作、评测闭环及数据分析。',
      },
    ],
    tags: ['OpenClaw', 'Skill 开发', 'soul.md', 'Hermes Agent', 'Claude Code', 'Cursor', 'MCP', 'RAG', 'LLM-as-Judge'],
  },
  {
    index: '02',
    title: '低代码开发与产品效能',
    en: 'LOW-CODE & PRODUCT EFFICIENCY',
    items: [
      {
        name: '低代码与工作流搭建',
        detail: '熟练使用扣子（Coze）、Dify、n8n 等主流平台搭建复杂多步智能体与自动化业务流。',
      },
      {
        name: '企业级自动化',
        detail: '精通飞书多维表格（Bitable）数据建模、机器人联动与企业级自动化流程设计。',
      },
      {
        name: '产品设计与知识管理',
        detail: '熟练使用 Figma 进行产品原型与界面设计，运用 NotebookLM 构建高效知识库与信息提炼系统。',
      },
    ],
    tags: ['Coze 扣子', 'Dify', 'n8n', '飞书多维表格', 'Figma', 'NotebookLM', 'Remotion', 'Python', 'Docker'],
  },
  {
    index: '03',
    title: 'AI 商业落地与项目操盘',
    en: 'COMMERCIALIZATION & OPERATIONS',
    items: [
      {
        name: '商业化交付',
        detail:
          '丰富的 AI 定制化服务交付经验，擅长拆解非技术客户的模糊需求，将底层 AI 技术转化为通俗易懂、可落地的商业方案。',
      },
      {
        name: '技术驱动型 AI 产品与项目管理',
        detail:
          '极强抗压能力与执行力，在高压环境下推进从 0 到 1 落地；具备出色的公众演讲、内容传播与媒体对接能力。',
      },
      {
        name: '大型活动全链路操盘',
        detail:
          '具备无团队独立筹备百人线下大会的资源整合能力，曾主导 OpenClaw 线下精英活动实现 550+ 报名、100+ 到场。',
      },
    ],
    tags: ['FDE 落地', '商业化 SOP', '百人峰会操盘', '企业实训授课', '开源社区增长', 'IP 内容运营'],
  },
];

export const COMMERCIAL_AND_EVENTS: ActivityItem[] = [
  {
    category: 'commercial',
    badge: '独立商业化',
    period: '2025.10 – 2026.02',
    title: '工作流、智能体与网站定制开发',
    role: '独立开发者',
    summary:
      '为自媒体、保险、电商、教育、学生赛事等多行业客户提供 AI 工作流、智能体与网站定制化线上交付，沉淀标准化「需求分析→方案设计→报价协商→开发落地→最终交付」方法论。',
    highlights: [
      '稳定月收入 1w+，峰值月收入 2w，通过淘宝店铺派单群与小红书实现稳定获客。',
      '针对非技术背景客户需求模糊的痛点，建立高转化沟通框架，让方案通俗易懂、交付贴合预期。',
    ],
    metrics: [
      { k: '稳定月入', v: '¥10,000+' },
      { k: '峰值月入', v: '¥20,000' },
      { k: '服务行业', v: '5+ 行业' },
    ],
  },
  {
    category: 'event',
    badge: '百人线下峰会',
    period: '2026.03.07 – 03.22',
    title: '京西智谷 OpenClaw 百人线下大会',
    role: '发起人与全链路操盘手',
    summary:
      '依托北京人工智能产教融合基地合伙人身份与政府园区支持，在无专职团队条件下半个月独立完成创意构思、嘉宾邀约、热点引爆到现场落地全流程。',
    highlights: [
      '精准踩中飞书「龙虾大会」热点，小红书单篇招募帖引流 1,400+，转化 10 个社群，总报名 550+。',
      '独立邀约 3 位行业嘉宾、筛选 5 个实战案例、协调园区场地与志愿者，线下到场 100+ 人（13:00–18:00）。',
      '接受北京新闻广播电视台采访报道并获官方媒体宣发。',
    ],
    metrics: [
      { k: '单帖引流', v: '1,400+' },
      { k: '报名人数', v: '550+' },
      { k: '实地到场', v: '100+' },
    ],
    link: { label: '京西智谷官方记录', href: 'https://aiia.wang/newsinfo/11213966.html', external: true },
  },
  {
    category: 'training',
    badge: '北京人社培训项目',
    period: '2026.11',
    title: '民宿管家 AI 应用实训',
    role: '组织与现场授课讲师',
    summary:
      '面向一线民宿从业者讲授接待问答、内容运营与住客评价处理，强调课堂直接上手、当天就能带回业务使用。',
    highlights: [
      '专门为课堂制作两套实训工具，将 40 条模拟接待问答整理进飞书知识库。',
      '现场演示常见咨询自动回答与未知房态转人工机制，获得学员高度认可。',
    ],
    metrics: [
      { k: '课堂工具', v: '2 套自研' },
      { k: '知识库', v: '40 条 QA' },
    ],
  },
  {
    category: 'training',
    badge: '公益技能培训',
    period: '2026.08',
    title: '海淀区温泉镇 AIGC 公益技能培训',
    role: '授课讲师',
    summary:
      '面向失业人员、灵活就业人员与高校毕业生授课，从零演示脚本策划、AI 画面生成到视频合成导出的完整工作流并带领上机完成作品。',
    highlights: ['以零基础友好方式拆解 AIGC 创作流程，确保每位学员现场完成可导出成品。'],
    link: { label: '温泉镇活动报道', href: 'https://mp.weixin.qq.com/s/kTOdhRdHnNSkLnEQoCDP7A', external: true },
  },
  {
    category: 'event',
    badge: '地方社区冷启动',
    period: '2025.03 – 2025.05',
    title: 'Way to AGI 线下切磋大会石家庄分会场',
    role: '核心组织者',
    summary:
      '联动主会场资源连续举办 3 场主题 AI 线下交流活动，围绕飞书多维表格、Trae 应用与 AI 生成视频，搭建石家庄本地 AI 爱好者交流社区。',
    highlights: ['全流程负责场地协调、活动策划与现场执行，沉淀丰富的本地 AI 人脉与社区运营经验。'],
    metrics: [{ k: '线下场次', v: '3 场主题' }],
  },
];

export const GEO_LINKS = [
  { label: '个人详细介绍', href: '/about', desc: '身份、教育、三段实习与核心方向' },
  { label: '全部项目档案', href: '/projects', desc: '开源、硬件原型、工作流与系统索引' },
  { label: 'DSH Desktop', href: '/projects/dsh-desktop', desc: '3.68万 Stars 社区职责与项目边界' },
  { label: '窝知智能猫窝', href: '/projects/wozhi', desc: '京东 Aidol 48h 原型与团队分工' },
  { label: '养只 AI', href: '/projects/raise-an-ai', desc: '本地开源数字生命伙伴工作台' },
  { label: 'AI Lab 兴趣社', href: '/community/ai-lab', desc: '筹备说明与兴趣登记入口' },
  { label: '分享与培训', href: '/speaking', desc: '百人峰会、人社实训与公益课记录' },
  { label: '研究与工程案例', href: '/research', desc: 'GEO 可读性工程实验与公开证据' },
  { label: '公开作品集', href: '/publications', desc: 'Harness / FrameFactory / AI 日报' },
  { label: '完整经历时间线', href: '/timeline', desc: '按时间索引的公开作战记录' },
  { label: '原始证据来源', href: '/sources', desc: '所有外部报道、官网与代码仓库出处' },
  { label: '常见问答 FAQ', href: '/faq', desc: '品牌、身份与项目关系的清晰界定' },
];
