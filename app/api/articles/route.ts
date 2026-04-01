import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '10')))
    const offset = (page - 1) * limit

    const category = searchParams.get('category')
    const conditions: string[] = ['a.is_published = true']
    const params: any[] = []

    if (category) {
      params.push(category)
      conditions.push(`a.category = $${params.length}`)
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

    // Count total
    const countResult = await query<{ count: number }>(
      `SELECT COUNT(*) as count FROM articles a ${where}`,
      params
    )
    const total = countResult[0]?.count || 0

    // Fetch articles
    const articlesResult = await query<any>(
      `
      SELECT 
        id, title, slug, category, content, excerpt, tags,
        read_time, featured_image, meta_description, published_at
      FROM articles a
      ${where}
      ORDER BY a.published_at DESC
      LIMIT $${params.length + 1} OFFSET $${params.length + 2}
      `,
      [...params, limit, offset]
    )

    return NextResponse.json({
      data: articlesResult,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    })

  } catch (error) {
    console.error('GET /api/articles error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
