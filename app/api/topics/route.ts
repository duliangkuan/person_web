import { NextResponse } from 'next/server';
import {
  createTopic,
  listTopics,
  TOPIC_CATEGORIES,
  upvoteTopic,
  type TopicCategory,
} from '@/lib/feishu-topics';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const result = await listTopics();
    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=12, stale-while-revalidate=30',
      },
    });
  } catch (err) {
    console.error('[GET /api/topics]', err);
    return NextResponse.json(
      { error: '同步飞书多维表格数据失败，请稍后重试。' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    const detail = typeof body?.detail === 'string' ? body.detail.trim() : '';
    const author = typeof body?.author === 'string' ? body.author.trim() : '';
    const contact = typeof body?.contact === 'string' ? body.contact.trim() : '';
    const rawCat = typeof body?.category === 'string' ? body.category.trim() : '';

    if (title.length < 4) {
      return NextResponse.json(
        { error: '请至少输入 4 个字的选题标题，方便大家一眼看懂你的问题。' },
        { status: 400 }
      );
    }

    const category: TopicCategory = TOPIC_CATEGORIES.includes(rawCat as TopicCategory)
      ? (rawCat as TopicCategory)
      : '其他 AI 难题';

    const result = await createTopic({ title, detail, category, author, contact });
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error('[POST /api/topics]', err);
    return NextResponse.json(
      { error: '投稿写入失败，请稍后重试。' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const recordId = typeof body?.id === 'string' ? body.id.trim() : '';
    if (!recordId) {
      return NextResponse.json({ error: '缺少记录 ID。' }, { status: 400 });
    }
    const result = await upvoteTopic(recordId);
    return NextResponse.json(result);
  } catch (err) {
    console.error('[PATCH /api/topics]', err);
    return NextResponse.json({ error: '点赞同步失败，请稍后重试。' }, { status: 500 });
  }
}
