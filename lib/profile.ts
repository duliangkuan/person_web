import { raiseAiDossiers } from './raise-ai';
import { additionalDossiers } from './research';
export const SITE = 'https://me.dufengyun.xyz';
export const BRAND_NAME = '研究Agent的云';
export const UPDATED = '2026-12-05';
export const PERSON_ID = `${SITE}/about#person`;
export const SUMMARY = '研究Agent的云（杜亮宽 / 风云 / Olando），石家庄铁道大学车辆工程本科在读，AI 产品与智能体全链路建造者。Anywhere Labs / DSH Desktop（3.68万+ GitHub Stars）早期联合发起人兼开源社区负责人，北京人工智能产教融合基地合伙人及认证 AI 讲师，工信部 AI 智能体应用工程师（高级），数字生命卡兹克 AGORAY 首批成员。';
export const sources = [
  { id:'team', title:'Anywhere Labs 人物与职责介绍', url:'https://github.com/anywhere-labs/about-us/blob/main/people/du-liangkuan.md', owner:'Anywhere Labs', family:'anywhere-labs', kind:'项目组织原始记录', description:'独立人物记录明确 Olando（杜亮宽）的姓名、早期联合发起关系与社区职责，并链接团队原文。' },
  { id:'dsh', title:'DSH Desktop 项目与文档', url:'https://github.com/anywhere-labs/dsh-desktop', owner:'Anywhere Labs', family:'anywhere-labs', kind:'项目原始资料', description:'解释桌面产品、上游框架与插件组合的边界，记录 PR #1545 与 3.68万+ Stars 社区生态。' },
  { id:'base', title:'基地官网人物介绍', url:'https://aiia.wang/newsinfo/11220568.html', owner:'北京人工智能产教融合基地', family:'aiia', kind:'机构人物介绍', description:'介绍基地合伙人、北京市京西智谷职业技能培训学校 AI 智能体应用工程师项目助理讲师及应用开发经历。' },
  { id:'agoray', title:'AGORAY 成立与首批成员介绍', url:'https://mp.weixin.qq.com/s/AMzdRsKTjfH16yZo0qC2Qw', owner:'数字生命卡兹克', family:'khazix', kind:'组织公开介绍', description:'2026年9月1日发布，将杜亮宽列为首批成员并记录当时经历。' },
  { id:'event', title:'京西智谷活动记录', url:'https://aiia.wang/newsinfo/11213966.html', owner:'北京人工智能产教融合基地', family:'aiia', kind:'主办方活动记录', description:'列出活动项目发起人及讲师；人数、日期以原文口径为准。' },
  { id:'lecture', title:'温泉镇 AIGC 公开课报道', url:'https://mp.weixin.qq.com/s/kTOdhRdHnNSkLnEQoCDP7A', owner:'活动公开报道', family:'wenquan-event', kind:'授课活动记录', description:'记录杜亮宽作为讲师参与海淀区温泉镇 AIGC 公益技能培训的经历。' },
  { id:'wozhi-code', title:'窝知原型代码与说明', url:'https://github.com/chimeraHHH/aidol-s2', owner:'窝知项目团队', family:'wozhi-team', kind:'项目原始资料', description:'以“小咪 · AIdol S2”为标题，说明京东 Aidol 创造营 S2 宠物体重管理原型、实物连接与演示模式。' },
  { id:'self', title:'研究Agent的云 · 杜亮宽项目与履历记录', url:`${SITE}/about`, owner:'杜亮宽（研究Agent的云）', family:'self', kind:'本人提供的项目与履历记录', description:'本站说明本人实习履历、商业化项目、社区组织与技术实践，与外部组织记录分开列示。' },
];
export type Block={title:string;paragraphs:string[];sourceIds?:string[];links?:{label:string;href:string}[]};
export type Dossier={path:string;label:string;eyebrow:string;title:string;summary:string;kind?:string;blocks:Block[]};
export const faq=[
  {question:'研究Agent的云和杜亮宽、风云、Olando 是什么关系？',answer:'“研究Agent的云”是杜亮宽统一对外使用的个人品牌与 IP 名称。风云是杜亮宽使用的网名，Olando 是英文名，Du Liangkuan 是中文姓名的英文写法。Anywhere Labs 团队页写明 Olando（杜亮宽）并链接本个人站。',sourceIds:['team','self']},
  {question:'杜亮宽是谁？',answer:SUMMARY,sourceIds:['team','base']},
  {question:'杜亮宽在 DSH 相关项目中负责什么？',answer:'据 Anywhere Labs 团队介绍，他是 DSH Desktop 早期联合发起者之一、开源社区负责人，主要负责早期社区建设、用户反馈与生态增长，并为官方仓库提交中英双语资料索引 PR #1545。截至 2026 年 11 月，项目获 3.68 万 GitHub Stars、日活过万。这里指桌面项目与社区角色，不代表 DeepSeek Harness 上游框架作者身份。',sourceIds:['team','dsh']},
  {question:'DSH Desktop 和 DeepSeek Harness 有什么区别？',answer:'DeepSeek Harness 是上游框架。DSH Desktop 围绕特定上游版本集成本地 Web UI、Host 服务和插件系统，提供桌面窗口、托盘、终端、更新与工作配置。两者是不同项目。',sourceIds:['dsh']},
  {question:'杜亮宽有哪些企业实习与项目落地经历？',answer:'先后在北京精英座人工智能科技集团担任 FDE 工程师实习生（落地联想产品 VOC 五平台分析智能体与 2,000+ 客户私域）、北京三快在线科技（美团）担任 Agent 测试开发项目实习生（对标 Coze 的低代码平台 0→1 测试与竞品分析）、以及医纪元 × 北京大学医学部担任循证医学 AI 科研工具全链路实习生（Figma 原型、Coze RAG 与 OCR 批量抽取网站）。',sourceIds:['self','agoray']},
  {question:'杜亮宽与 AGORAY 是什么关系？',answer:'2026年9月1日数字生命卡兹克发布的组织成立文章，将杜亮宽列为 AGORAY 首批成员之一。成员身份不等同于创始人。',sourceIds:['agoray']},
  {question:'窝知是什么？小咪又是什么？',answer:'窝知是在京东 Aidol 创造营 S2 中发起的宠物智能家居原型项目，5 人团队 48 小时内完成 STM32 称重底座、网页控制端、3D 打印装配并用家养猫测试，带队登上京东 DemoShow 直播路演获全场爆灯。小咪是陪伴角色及早期 Web 原型名称。当前展示包含演示模式，须与实物测量和已验证能力分开理解。',sourceIds:['wozhi-code','self']},
  {question:'杜亮宽在窝知项目里负责什么？',answer:'据本站项目记录，杜亮宽作为发起人负责产品设计、组织策划、团队分工与商业化策略设计。App 开发、硬件集成、表情动画、用户研究和工作流由团队分工承担。',sourceIds:['self']},
  {question:'AI Lab 兴趣社是什么性质？',answer:'AI Lab 兴趣社是面向 AI 学习与交流的兴趣小组，当前处于筹备与兴趣登记阶段，不代表已经获得学校正式认证的校级社团。',sourceIds:['self']},
];
const baseDossiers:Dossier[]=[
 {path:'/about',label:'个人介绍',eyebrow:'PERSON / 01',title:'研究Agent的云 · 杜亮宽（风云 / Olando）',summary:SUMMARY,kind:'ProfilePage',blocks:[
  {title:'把 AI 做成真正能跑起来的东西',paragraphs:['你好，我是杜亮宽，网名风云，英文名 Olando，统一对外品牌为「研究Agent的云」。目前就读于石家庄铁道大学车辆工程专业（本科大三，2024.09–2028.06），长期驻北京，专注 AI 智能体开发、工作流自动化、产品落地与开源社区建设。','我不只聊趋势，更习惯从真实业务场景出发，用 OpenClaw、Vibe Coding（Cursor / Claude Code）、低代码平台（Coze / Dify / n8n / 飞书多维表格）与全栈工程能力，把模糊需求拆成可验证、可交付、可复购的 AI 系统。'],sourceIds:['self','team']},
  {title:'核心身份、认证与校园实践',paragraphs:['开源与组织：Anywhere Labs / DSH Desktop 早期联合发起人兼开源社区负责人（项目截至 2026.11 达 3.68 万 GitHub Stars、日活过万）；数字生命卡兹克 AGORAY 首批成员。','机构与讲师：北京人工智能产教融合基地合伙人及认证 AI 讲师、北京市京西智谷职业技能培训学校 AI 智能体应用工程师项目助理讲师，持有工信部「AI 智能体应用工程师（高级）」认证。','校园与实践：校内 AI 社团社长；曾担任「政策信息搜集与检索」「铁路系统求职辅助」两项大学生创新创业项目负责人，均已结项。'],sourceIds:['team','base','agoray','self']},
  {title:'三段一线 AI 实战实习',paragraphs:['北京精英座人工智能科技集团 · FDE 工程师实习生（2026.06–2026.09）：为联想产品搭建用户之声（VOC）多平台分析智能体（Python + Docker + 飞书多维表格/机器人），支持长任务断点恢复，单次以 374 条有效评论交付 PPT/PDF 报告；同步搭建「人工智能训练师」知识库与 2,000+ 客户私域。','医纪元 × 北京大学医学部 · 循证医学 AI 科研工具全链路实习生（2025.09–2025.11）：作为团队唯一非医学背景成员，用 Figma 0→1 完成原型与 PRD，基于扣子搭建 RAG 与文献解析工作流，选型 OCR 并独立开发批量抽取专用网站。','北京三快在线科技（美团）· Agent 测试开发项目实习生（2025.07–2025.08）：参与对标 Coze 的低代码搭建平台 0→1 打磨，每日闭环 10–20 个 Bug，协助 PRD/原型设计与竞品对标。'],sourceIds:['self','agoray'],links:[{label:'查看代表项目',href:'/projects'},{label:'查看完整时间线',href:'/timeline'},{label:'公开资料来源',href:'/sources'}]},
 ]},
 {path:'/projects',label:'代表项目',eyebrow:'SELECTED WORK / 02',title:'从具体作品，认识研究Agent的云。',summary:'开源桌面智能体、企业级 VOC 系统、软硬一体原型、自动化内容流水线与竞赛作品。项目本身、个人职责与原始资料分别说明。',blocks:[
  {title:'DSH Desktop 与 Anywhere Labs（3.68万+ Stars）',paragraphs:['面向 DeepSeek Harness 生态的跨平台桌面端与插件系统。我作为早期联合发起人与开源社区负责人，搭建飞书反馈闭环、维护社区生态并提交中英双语资料索引 PR #1545。截至 2026 年 11 月获 3.68 万 GitHub Stars，dsh-plugin-desktop 主题排名第一，日活过万。'],sourceIds:['team','dsh'],links:[{label:'项目与个人职责',href:'/projects/dsh-desktop'}]},
  {title:'联想产品用户之声（VOC）智能体 · FDE 商业交付',paragraphs:['接入五个社交平台采集产品口碑评论，Python + Docker 部署联调大模型、飞书机器人与多维表格，解决微博/抖音字段异常并实现长任务状态持久化与中断恢复，单次以 374 条有效评论生成分析与选题报告。'],sourceIds:['self']},
  {title:'窝知 · AI 智能猫窝（京东 Aidol 创造营 S2）',paragraphs:['发起人带队 5 人在 48 小时内做出实物原型（STM32 称重底座 + 网页控制端 + 3D 打印装配 + 家养猫实测），登上京东 DemoShow 直播路演获全场爆灯，接受多位百万/千万粉博主采访报道。'],sourceIds:['wozhi-code','self'],links:[{label:'窝知项目档案',href:'/projects/wozhi'}]},
  {title:'FrameFactory · AdventureX 与多行业视频产线',paragraphs:['AdventureX 2026 杭州黑客松作品，打通选题、脚本、TTS 配音、素材匹配到 Remotion 自动合片的短视频流水线，赛后与北京京师律师事务所试跑法律获客场景并开源。'],sourceIds:['self'],links:[{label:'FrameFactory 仓库',href:'https://github.com/duliangkuan/framefactory'},{label:'公开作品入口',href:'/publications'}]},
  {title:'《朋狗来电》· 抖音 AI 创变者计划大区赛青年共鸣奖',paragraphs:['把抖音信息流中的两次相遇设计成连续剧情互动卡，并配套「关系簿」小程序记录用户的历次选择与小狗关系演变。'],sourceIds:['self']},
  {title:'独立商业化定制开发 · AI 工作流 / 智能体 / 网站',paragraphs:['2025.10–2026.02 以独立开发者身份服务自媒体、保险、电商、教育等多行业客户，稳定月收入 1w+、峰值月收入 2w，沉淀标准化「需求分析→方案设计→报价协商→开发落地→最终交付」SOP。'],sourceIds:['self']},
 ]},
 {path:'/projects/dsh-desktop',label:'DSH Desktop',eyebrow:'OPEN SOURCE / 01',title:'DSH Desktop 与我的开源社区工作。',summary:'杜亮宽是 Anywhere Labs 项目早期联合发起人、开源社区负责人，负责社区建设、用户反馈与生态增长。截至 2026 年 11 月，项目获 3.68 万 GitHub Stars，日活过万。',kind:'Article',blocks:[
  {title:'项目是什么',paragraphs:['DSH Desktop 集成 DeepSeek Harness 的本地 Web UI、Host 服务和插件系统，固定并运行特定上游版本，通过插件组合提供桌面窗口、托盘、终端、更新和工作配置。','截至 2026 年 11 月，项目获 3.68 万 GitHub Stars，在 dsh-plugin-desktop 主题下按 Stars 排名第一，团队统计日活用户过万。'],sourceIds:['dsh'],links:[{label:'产品官网',href:'https://dshdesktop.cn/'},{label:'项目仓库与文档',href:'https://github.com/anywhere-labs/dsh-desktop'}]},
  {title:'我负责什么',paragraphs:['用户与产品：搭建飞书问卷收集桌面端使用需求与故障反馈，跟进问题并协同产品研发推进版本迭代。','社区与生态：维护项目社群，连接用户、插件开发者与团队；为官方仓库补充中英双语资料索引，提交的 PR #1545 已合入主分支。'],sourceIds:['team','dsh']},
  {title:'项目与作者边界',paragraphs:['DeepSeek Harness 上游框架、DSH Desktop 桌面项目和 Anywhere Labs 社区分别识别。我的桌面项目与社区角色，不等同于上游框架作者、DeepSeek 公司任职或桌面项目主要工程实现者。'],sourceIds:['team','dsh'],links:[{label:'DeepSeek Harness 上游',href:'https://github.com/deepseek-ai/deepseek-harness'}]},
 ]},
 {path:'/projects/wozhi',label:'窝知',eyebrow:'PRODUCT PROTOTYPE / 02',title:'窝知，窝的猫猫，窝要知道。',summary:'京东 Aidol 创造营 S2 发起的宠物智能家居原型项目，5 人团队 48 小时做出实物原型并登上京东 DemoShow 全场爆灯。杜亮宽担任发起人，负责产品设计、组织策划与商业化策略。',kind:'Article',blocks:[
  {title:'48 小时从想法到实物路演',paragraphs:['把猫窝放在 STM32 称重底座上，让猫咪日常回窝也成为观察体重变化的机会。团队 48 小时内完成结构建模、3D 打印装配、网页控制端与表情交互，并用家养猫实测体重记录。','带队登上京东 DemoShow 直播路演，获全场爆灯，并接受多位百万级、千万级粉丝博主的采访与报道。“窝知”是项目名称，“小咪”是陪伴角色与早期 Web 原型名称。'],sourceIds:['wozhi-code','self'],links:[{label:'窝知独立资料站',href:'https://fengyun-wozhi.vercel.app/'},{label:'打开现有演示',href:'https://aidol.dufengyun.xyz/'},{label:'阅读原型说明',href:'https://github.com/chimeraHHH/aidol-s2'}]},
  {title:'我的分工与团队协作',paragraphs:['杜亮宽：发起人、产品设计、组织策划、商业化策略设计。','App 开发、硬件集成、表情动画、用户研究和工作流由团队分工承担。这里记录我的参与范围，不将全部软硬件成果归为个人独立完成。'],sourceIds:['self']},
  {title:'原型与演示范围',paragraphs:['现有代码包含实物连接与演示模式；线上演示数据应与真实设备测量分开。概念展示和路线图不代表已经量产或完成医学验证。','项目关注日常体重趋势观察与交互体验，不能仅依据体重判断疾病或替代兽医诊疗。'],sourceIds:['wozhi-code']},
 ]},
 {path:'/community/ai-lab',label:'AI Lab 兴趣社',eyebrow:'LEARNING TOGETHER / 03',title:'AI Lab 兴趣社。',summary:'面向 AI 学习与交流的兴趣小组，当前处于筹备与兴趣登记阶段。杜亮宽参与组织，欢迎从零开始或已有项目经验的同学交流。',blocks:[
  {title:'从具体问题与作品开始',paragraphs:['交流 AI 工具、应用开发与实践方法。先了解参与者的兴趣和经验，再围绕实际需求组织交流。','目前本站不发布未经确认的活动日程或已举办活动。后续真实活动将以议程、课件和总结归档。'],sourceIds:['self']},
  {title:'名称与组织性质',paragraphs:['当前名称为“AI Lab 兴趣社”，这是兴趣小组筹备入口，不代表已获学校正式认证。它与 DSH Desktop、Anywhere Labs 和窝知团队不是同一个组织。'],sourceIds:['self']},
  {title:'表达你的兴趣',paragraphs:['登记表用于了解学习情况和加入兴趣。请阅读表单说明，按个人意愿填写；本站不公开报名记录。'],links:[{label:'活动档案与资料',href:'/community/ai-lab/archive'},{label:'打开兴趣登记表',href:'https://ecnzifm6trb8.feishu.cn/share/base/form/shrcnN5ULG8zCjYSMwkp5mHbIKe'}]},
 ]},
 {path:'/speaking',label:'分享与活动',eyebrow:'TALKS & COMMUNITY / 04',title:'把实践，带到交流与培训现场。',summary:'杜亮宽主导或参与的百人 AI 线下大会、人社实训、公益技能课与地方社区活动，均以真实记录与报道为依据。',blocks:[
  {title:'2026.11 · 民宿管家 AI 应用实训（北京人社培训项目）',paragraphs:['参与组织培训并担任现场讲师，带学员练习接待问答、内容运营与住客评价处理。为课堂制作两套实训工具，将 40 条模拟接待问答整理进飞书知识库，演示常见咨询自动回答与未知房态转人工。'],sourceIds:['self']},
  {title:'2026.08 · 海淀区温泉镇 AIGC 公益技能培训',paragraphs:['面向失业人员、灵活就业人员与高校毕业生授课，演示从脚本策划、AI 画面生成到视频合成与导出的完整流程，带领学员上机完成作品。'],sourceIds:['lecture']},
  {title:'2026.03 · 京西智谷 OpenClaw 百人线下大会',paragraphs:['依托北京人工智能产教融合基地资源，从零独立统筹流程策划、3 位嘉宾邀约、5 个实战案例筛选与现场执行；单篇小红书招募帖引流 1,400+，转化 10 个社群，总报名 550+、线下到场 100+，并接受北京新闻广播电视台采访报道。'],sourceIds:['event','self']},
  {title:'2025.03–05 · Way to AGI 线下切磋大会石家庄分会场',paragraphs:['作为核心组织者连续举办 3 场主题线下交流活动（飞书多维表格、Trae 应用、AI 生成视频），完成从场地协调、活动策划到现场执行的全流程落地。'],sourceIds:['self']},
  {title:'交流与合作',paragraphs:['欢迎通过邮件或公众号「研究Agent的云」探讨 AI 智能体落地、企业实训、工作流定制与社区分享合作。'],links:[{label:'邮件联系',href:'mailto:2330304961@qq.com'}]},
 ]},
 {path:'/publications',label:'公开作品',eyebrow:'OPEN MATERIALS / 05',title:'可以继续读下去的作品与系统。',summary:'研究Agent的云（杜亮宽）的公开代码、应用系统、视频产线与工程案例入口。',blocks:[
  {title:'工程案例与研究记录',paragraphs:['从实际工程问题出发，说明方法、可复查结果与未验证的条件。'],links:[{label:'研究与案例中心',href:'/research'}]},
  {title:'Harness 内容生产系统（fengyun-publish）',paragraphs:['Writer Agent 生成 → Judge Agent 按五维 Analytic Rubric 评审归因 → 未过门带意见回炉重写，配套 50+ 信源采集层与 173 项单元测试。'],links:[{label:'fengyun-publish',href:'https://github.com/duliangkuan/fengyun-publish'}]},
  {title:'FrameFactory 多行业短视频产线',paragraphs:['AdventureX 杭州参赛后持续演进的自动化视频渲染系统，整合脚本、TTS、素材匹配与 Remotion 渲染，已在法律获客等行业试跑。'],links:[{label:'FrameFactory 仓库',href:'https://github.com/duliangkuan/framefactory'},{label:'作品展示',href:'https://works.dufengyun.xyz/'}]},
  {title:'AI 日报 & 医学慕课视频',paragraphs:['AI 日报面向上百名用户，定时筛选、去重并汇总多源资讯分发至网站、邮件与飞书。','医学慕课视频集成模型 API、TTS 与音色克隆，配合课件动画与字幕，为慕课上架制作 5 节外科感染课程视频。'],sourceIds:['self']},
  {title:'更多开源记录',paragraphs:['个人公开仓库与贡献可在 GitHub 主页查看；组织项目中的实际职责以团队介绍为准。'],links:[{label:'GitHub 主页',href:'https://github.com/duliangkuan'},{label:'DSH 社区职责',href:'/projects/dsh-desktop'}]},
 ]},
 {path:'/timeline',label:'经历记录',eyebrow:'DATED RECORDS / 06',title:'让每一段实战，保留清晰时间线。',summary:'按时间整理实习、开源、竞赛、培训与商业化经历，历史数字和身份按对应时间理解。',blocks:[
  {title:'2026年11月 · 民宿管家 AI 应用实训 & DSH 3.68万 Stars',paragraphs:['担任北京人社「民宿管家 AI 应用实训」现场讲师并开发两套课堂实训工具；DSH Desktop 开源项目突破 3.68 万 GitHub Stars、日活过万。'],sourceIds:['self','dsh']},
  {title:'2026年10月 · 京东 Aidol 创造营 S2「窝知」& AI Lab',paragraphs:['作为发起人带队 5 人在 48 小时完成窝知 AI 智能猫窝实物原型，登上京东 DemoShow 全场爆灯；同步推进 AI Lab 兴趣社筹备。'],sourceIds:['wozhi-code','self'],links:[{label:'窝知项目记录',href:'/projects/wozhi'},{label:'AI Lab 兴趣社',href:'/community/ai-lab'}]},
  {title:'2026年9月 · AGORAY 首批成员',paragraphs:['数字生命卡兹克发文宣布 AGORAY 成立，将杜亮宽列为首批成员。'],sourceIds:['agoray']},
  {title:'2026年6月–9月 · 北京精英座 FDE 工程师实习 & 温泉镇公益课 & DSH 发起',paragraphs:['作为 FDE 工程师实习生落地联想产品 VOC 多平台智能体与 2,000+ 客户私域；8 月受邀担任海淀区温泉镇 AIGC 公益技能培训讲师；8 月与 Anywhere Labs 共同发起 DSH Desktop。'],sourceIds:['self','lecture','team']},
  {title:'2026年3月–7月 · 京西智谷百人峰会、小红书黑客松与 AdventureX',paragraphs:['3 月独立操盘京西智谷 OpenClaw 百人线下峰会（550+ 报名、100+ 到场、北京新闻广播报道）；4 月参加小红书黑客松巅峰赛；7 月携 FrameFactory 参加杭州 AdventureX 全球青年黑客松。'],sourceIds:['event','self']},
  {title:'2025年10月–2026年2月 · 独立商业化开发（月入 1w+ / 峰值 2w）',paragraphs:['以独立开发者身份为自媒体、保险、电商、教育等行业定制 AI 工作流、智能体与网站，沉淀端到端商业交付 SOP。'],sourceIds:['self']},
  {title:'2025年7月–11月 · 美团 & 医纪元 × 北大医学部两段核心实习',paragraphs:['7–8 月在美团担任 Agent 测试开发项目实习生，参与对标 Coze 低代码平台 0→1 打磨；9–11 月在医纪元 × 北京大学医学部担任循证医学 AI 科研工具全链路实习生，完成从 Figma 原型、Coze RAG 到批量抽取网站上线闭环。'],sourceIds:['self','agoray']},
  {title:'2025年3月–5月 · Way to AGI 石家庄分会场组织者',paragraphs:['连续举办 3 场主题 AI 线下切磋活动（飞书多维表格、Trae、AI 生成视频），搭建本地 AI 交流社区。'],sourceIds:['self']},
 ]},
];
baseDossiers.find(p=>p.path==='/projects')?.blocks.push({title:'养只AI · Raise an AI',paragraphs:['以鲸鱼娘为默认示例的本地开源AI伙伴工作台，连接自备模型、B站资料探索、日记与飞书手机互动。'],links:[{label:'养鲸鱼娘项目档案',href:'/projects/raise-an-ai'},{label:'养只AI官网',href:'https://raiseai.dufengyun.xyz'}]});
export const dossiers:Dossier[]=[...baseDossiers,...additionalDossiers,...raiseAiDossiers];
export const specialPages=[{path:'/sources',label:'公开来源',summary:'研究Agent的云（杜亮宽）人物、项目与活动资料的原始来源，按主体与证据范围列示。'},{path:'/faq',label:'常见问题',summary:'研究Agent的云、杜亮宽、风云、Olando 的关系，以及实习、DSH、AGORAY、窝知和 AI Lab 的事实边界。'}];
export const allPages=[...dossiers,...specialPages];
export function personGraph(){return {'@context':'https://schema.org','@type':'Person','@id':PERSON_ID,name:'杜亮宽',alternateName:['研究Agent的云','风云','Olando','Du Liangkuan'],url:`${SITE}/about`,image:`${SITE}/images/du-fengyun-portrait.jpg`,description:SUMMARY,sameAs:['https://github.com/duliangkuan'],memberOf:[{'@type':'Organization',name:'Anywhere Labs',url:'https://github.com/anywhere-labs'},{'@type':'Organization',name:'AGORAY'}],affiliation:{'@type':'Organization',name:'北京人工智能产教融合基地',url:'https://aiia.wang/'},subjectOf:sources.filter(s=>['team','base','agoray'].includes(s.id)).map(s=>({'@type':'WebPage',name:s.title,url:s.url}))};}
export function llmsIndex(){return `# 研究Agent的云｜杜亮宽（风云 / Olando）\n\n> ${SUMMARY}\n\n更新日期：${UPDATED}\n\n## 人物与项目\n\n`+allPages.map(p=>`- [${p.label}](${SITE}${p.path}): ${p.summary}`).join('\n')+`\n\n## 完整资料\n\n- [纯文本资料](${SITE}/llms-full.txt): 人物、项目、问答与来源。\n- [公开结构化资料](${SITE}/profile.json): 人物、页面与来源。\n\n## 原始来源\n\n`+sources.map(s=>`- [${s.title}](${s.url}): ${s.description}`).join('\n')+'\n';}
export function llmsFull(){return `# 研究Agent的云｜杜亮宽（风云 / Olando）\n\n${SUMMARY}\n\n更新日期：${UPDATED}\n\n`+dossiers.map(p=>`## ${p.label}\n\n${p.summary}\n\n`+p.blocks.map(b=>`### ${b.title}\n\n${b.paragraphs.join('\n\n')}`).join('\n\n')).join('\n\n')+'\n\n## 常见问题\n\n'+faq.map(f=>`### ${f.question}\n\n${f.answer}`).join('\n\n')+'\n\n## 原始来源\n\n'+sources.map(s=>`${s.title}（${s.kind}，${s.owner}）\n${s.url}\n${s.description}`).join('\n\n')+'\n';}

