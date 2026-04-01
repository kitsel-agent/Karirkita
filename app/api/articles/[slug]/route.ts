import { NextResponse } from 'next/server'
import { queryOne } from '@/lib/db'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    const result = await queryOne<any>(
      `
      SELECT 
        id, title, slug, category, content, excerpt, tags,
        read_time, featured_image, meta_description, published_at
      FROM articles
      WHERE slug = $1 AND is_published = true
      `,
      [slug]
    )

    if (!result) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 })
    }

    return NextResponse.json(result)

  } catch (error) {
    console.error(`GET /api/articles/${slug} error:`, error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
